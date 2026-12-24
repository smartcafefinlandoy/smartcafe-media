/*!
 * Smart Café — Liquid Glass Design System · shaders.js
 * Lightweight WebGL1 animated backgrounds: Sakura Pink #FF6FA5 + Nordic Turquoise #00C9D2.
 * Presets: "aurora" (Nordic Aurora) · "silk" (Liquid Silk) · "mist" (Sakura Mist)
 *
 * Usage:
 *   <div class="sc-shader-stage"><canvas class="sc-shader-canvas" data-sc-shader="aurora"></canvas> ...content... </div>
 *   <script src="shaders.js" defer></script>
 *   SCShader.setPreset(canvas, "silk");  SCShader.getStats(canvas) -> { fps, frameMs, mode, dpr, preset }
 *
 * iPhone Safari tuning:
 *   - devicePixelRatio capped at 1.5 (and backing store <= ~1.6 MP)
 *   - pauses when off-screen (IntersectionObserver), when document.hidden, and renders 1 static frame under prefers-reduced-motion
 *   - frame throttle to ~30 fps on coarse-pointer (touch) devices
 *   - graceful CSS animated gradient fallback (.sc-shader-fallback-layer) when WebGL is unavailable or context is lost
 * The canvas is positioned by CSS inside its stage (absolute, never fixed).
 */
(function (global) {
  "use strict";
  var PRESETS = { aurora: 0, silk: 1, mist: 2 };
  var DPR_CAP = 1.5, MAX_PIXELS = 1600000;
  var reduceMQ = global.matchMedia ? global.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var coarse = global.matchMedia ? global.matchMedia("(pointer: coarse)").matches : false;
  var instances = [];

  var VERT = "attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }";
  var FRAG = [
    "precision mediump float;",
    "uniform vec2 u_res; uniform float u_time; uniform float u_preset;",
    "float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }",
    "float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);",
    "  float a = hash(i), b = hash(i + vec2(1.0, 0.0)), c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));",
    "  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }",
    "float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++){ v += a * noise(p); p = p * 2.02 + vec2(1.7, 9.2); a *= 0.5; } return v; }",
    "void main(){",
    "  vec2 uv = gl_FragCoord.xy / u_res;",
    "  vec2 p = uv; p.x *= u_res.x / u_res.y;",
    "  float t = u_time;",
    "  vec3 base = vec3(0.027, 0.047, 0.106);",
    "  vec3 pink = vec3(1.0, 0.435, 0.647);",
    "  vec3 turq = vec3(0.0, 0.788, 0.824);",
    "  vec3 col = base;",
    "  if (u_preset < 0.5) {",            // Nordic Aurora
    "    vec2 q = vec2(fbm(p * 1.3 + vec2(t * 0.05, 0.0)), fbm(p * 1.3 + vec2(5.2, t * 0.04)));",
    "    float band = sin((p.x * 1.6 + q.x * 2.4) * 2.2 + t * 0.25) * 0.18 + 0.55;",
    "    float curtain = smoothstep(0.42, 0.0, abs(p.y - band + q.y * 0.25));",
    "    float rays = 0.6 + 0.4 * noise(vec2(p.x * 9.0 + t * 0.1, p.y * 1.5));",
    "    float m = smoothstep(0.35, 0.75, q.x + 0.2 * sin(t * 0.2));",
    "    col += mix(turq, pink, m) * curtain * rays * 0.85;",
    "    col += turq * smoothstep(0.5, 1.0, fbm(p * 2.0 - t * 0.03)) * 0.12;",
    "  } else if (u_preset < 1.5) {",      // Liquid Silk
    "    vec2 w = p + 0.35 * vec2(fbm(p * 1.8 + t * 0.08), fbm(p * 1.8 - t * 0.06 + 3.1));",
    "    float s = sin((w.x + w.y) * 5.0 + t * 0.4) * 0.5 + 0.5;",
    "    float sheen = pow(s, 3.0);",
    "    float g = smoothstep(0.2, 0.9, w.x * 0.6 + w.y * 0.4 + 0.2 * sin(t * 0.15));",
    "    col += mix(pink, turq, g) * (0.18 + 0.55 * sheen);",
    "    col += vec3(1.0) * pow(s, 14.0) * 0.25;",
    "  } else {",                          // Sakura Mist
    "    float n1 = fbm(p * 1.1 + vec2(t * 0.03, -t * 0.02));",
    "    float n2 = fbm(p * 1.6 + vec2(-t * 0.025, t * 0.03) + 7.0);",
    "    col += pink * smoothstep(0.3, 0.85, n1) * 0.6;",
    "    col += turq * smoothstep(0.45, 0.9, n2) * 0.35;",
    "    col += pink * (1.0 - uv.y) * 0.06;",
    "  }",
    "  float vig = smoothstep(1.25, 0.35, length(uv - 0.5) * 1.4);",
    "  col = mix(base, col, 0.35 + 0.65 * vig);",
    "  col += (hash(gl_FragCoord.xy + t) - 0.5) * 0.012;",  // subtle dither against banding
    "  gl_FragColor = vec4(col, 1.0);",
    "}"
  ].join("\n");

  function compile(gl, type, src) {
    var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { gl.deleteShader(s); return null; }
    return s;
  }

  function fallback(canvas, presetName, reason) {
    var stage = canvas.parentElement;
    var layer = stage && stage.querySelector(".sc-shader-fallback-layer");
    if (stage && !layer) {
      layer = document.createElement("div");
      layer.className = "sc-shader-fallback-layer";
      layer.setAttribute("aria-hidden", "true");
      stage.insertBefore(layer, canvas);
    }
    if (layer) { layer.dataset.preset = presetName; if (reduceMQ && reduceMQ.matches) layer.classList.add("is-static"); }
    canvas.style.display = "none";
    canvas.dataset.scShaderMode = "css-fallback";
    return { canvas: canvas, mode: "css-fallback", reason: reason, preset: presetName,
      setPreset: function (n) { if (PRESETS[n] == null) return; this.preset = n; if (layer) layer.dataset.preset = n; },
      getStats: function () { return { mode: "css-fallback", fps: null, frameMs: null, dpr: null, preset: this.preset, reason: reason }; },
      destroy: function () { if (layer && layer.parentNode) layer.parentNode.removeChild(layer); } };
  }

  function create(canvas, opts) {
    opts = opts || {};
    var presetName = opts.preset || canvas.dataset.scShader || "aurora";
    if (PRESETS[presetName] == null) presetName = "aurora";
    var gl = null;
    try { gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "low-power", preserveDrawingBuffer: false }) ||
               canvas.getContext("experimental-webgl"); } catch (e) { gl = null; }
    if (!gl) return fallback(canvas, presetName, "webgl-unavailable");
    var vs = compile(gl, gl.VERTEX_SHADER, VERT), fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return fallback(canvas, presetName, "shader-compile-failed");
    var prog = gl.createProgram(); gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return fallback(canvas, presetName, "shader-link-failed");
    gl.useProgram(prog);
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, "a"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var uRes = gl.getUniformLocation(prog, "u_res"), uTime = gl.getUniformLocation(prog, "u_time"), uPreset = gl.getUniformLocation(prog, "u_preset");

    var inst = { canvas: canvas, mode: "webgl", preset: presetName, dpr: 1, visible: true, raf: 0, last: 0, start: performance.now(),
                 fps: 0, frameMs: 0, frames: 0, acc: 0, rendered: 0, static: !!(reduceMQ && reduceMQ.matches) };
    canvas.dataset.scShaderMode = "webgl";

    function resize() {
      var r = canvas.getBoundingClientRect();
      var dpr = Math.min(global.devicePixelRatio || 1, DPR_CAP);
      var w = Math.max(1, r.width), h = Math.max(1, r.height);
      if (w * h * dpr * dpr > MAX_PIXELS) dpr = Math.max(0.5, Math.sqrt(MAX_PIXELS / (w * h)));
      var cw = Math.round(w * dpr), ch = Math.round(h * dpr);
      if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
      inst.dpr = +dpr.toFixed(2);
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
    function draw(now) {
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, inst.static ? 6.0 : (now - inst.start) / 1000);
      gl.uniform1f(uPreset, PRESETS[inst.preset]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      inst.rendered++;
    }
    function loop(now) {
      inst.raf = 0;
      if (!inst.visible || document.hidden || inst.static) return;
      var minDelta = coarse ? 1000 / 30 - 1 : 0;
      if (now - inst.last >= minDelta) {
        var dt = inst.last ? now - inst.last : 16.7; inst.last = now;
        var t0 = performance.now(); draw(now); var cost = performance.now() - t0;
        inst.frames++; inst.acc += dt; inst.costAcc = (inst.costAcc || 0) + cost;
        if (inst.acc >= 500) { inst.fps = +(1000 * inst.frames / inst.acc).toFixed(1); inst.frameMs = +(inst.costAcc / inst.frames).toFixed(2); inst.frames = 0; inst.acc = 0; inst.costAcc = 0;
          canvas.dataset.scShaderFps = String(inst.fps); }
      }
      inst.raf = requestAnimationFrame(loop);
    }
    function play() { if (!inst.raf && inst.visible && !document.hidden && !inst.static && !inst.lost) { inst.last = 0; inst.raf = requestAnimationFrame(loop); } }
    function pause() { if (inst.raf) { cancelAnimationFrame(inst.raf); inst.raf = 0; } }

    resize(); draw(performance.now());
    if ("IntersectionObserver" in global) {
      inst.io = new IntersectionObserver(function (entries) {
        inst.visible = entries[0].isIntersecting; if (inst.visible) { resize(); draw(performance.now()); play(); } else pause();
      }, { threshold: 0.01 });
      inst.io.observe(canvas);
    }
    if ("ResizeObserver" in global) { inst.ro = new ResizeObserver(function () { resize(); draw(performance.now()); }); inst.ro.observe(canvas); }
    else global.addEventListener("resize", function () { resize(); draw(performance.now()); });
    document.addEventListener("visibilitychange", function () { if (document.hidden) pause(); else play(); });
    if (reduceMQ) {
      var onReduce = function () { inst.static = reduceMQ.matches; if (inst.static) { pause(); draw(performance.now()); } else play(); };
      reduceMQ.addEventListener ? reduceMQ.addEventListener("change", onReduce) : reduceMQ.addListener(onReduce);
    }
    canvas.addEventListener("webglcontextlost", function (e) {
      e.preventDefault(); inst.lost = true; pause(); fallback(canvas, inst.preset, "context-lost");
    });

    inst.setPreset = function (n) { if (PRESETS[n] == null) return; inst.preset = n; canvas.dataset.scShader = n; draw(performance.now()); };
    inst.getStats = function () { return { mode: inst.mode, fps: inst.static ? 0 : inst.fps, frameMs: inst.frameMs, dpr: inst.dpr,
      preset: inst.preset, paused: !inst.raf, static: inst.static, renderedFrames: inst.rendered, backingStore: canvas.width + "x" + canvas.height }; };
    inst.play = play; inst.pause = pause;
    play();
    return inst;
  }

  function initAll(root) {
    (root || document).querySelectorAll("canvas.sc-shader-canvas, canvas[data-sc-shader]").forEach(function (c) {
      if (c.__scShader) return;
      c.__scShader = create(c); instances.push(c.__scShader);
    });
  }

  global.SCShader = {
    create: create, initAll: initAll, presets: Object.keys(PRESETS), dprCap: DPR_CAP,
    setPreset: function (c, n) { if (c && c.__scShader) c.__scShader.setPreset(n); },
    getStats: function (c) { return c && c.__scShader ? c.__scShader.getStats() : null; },
    instances: instances
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { initAll(); });
  else initAll();
})(window);
