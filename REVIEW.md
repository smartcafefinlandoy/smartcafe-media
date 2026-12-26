# Smart Café Finland Oy — Canonical PR & Code Review Checklist

Every PR for `smartcafe.fi`, `/app/`, `/store/`, or Lumi must pass all 6 checks before merge:

1. **Security & Privacy Gate:** `python3 /workspace/smart-cafe-hq/developers/security_release_gate.py` returns `0 findings`. Zero personal names (Patrick Peter), zero IBANs, zero secrets/tokens, zero supplier names (`Hi-Dolphin`, `COFE+`), zero "Lumi AI" / "AI Barista", zero internal agent/budget mentions.
2. **Zero-Overlap & Viewport Gate:** Verified across iPhone, tablet, and desktop in both EN and FI. Floating Ask Lumi (`#scv9LumiCorner`) hidden on `≤768px`, visible only on `769px+`.
3. **100% Language & Theme Split:** Only 100% complete EN and FI live (zero English fallbacks). Turquoise = dark spatial Liquid Glass, 0 petals, male voice. Pink = Sakura Pink `#FF6FA5` with petals, female voice, 0 leftover turquoise, matching Pink Lumi 3D Foam Print drink.
4. **Grounded Brand Visuals:** Grounded paper hot cups and clear plastic iced cups only (zero anti-gravity/floating cups, zero ceramic mugs). Store shows back side of coffee bags + S/M/L matte-black shipping boxes.
5. **Strict €0 & Ecosystem Rules:** No paid third-party subscriptions, no AWS, no Poe API, no unapproved external repos.
6. **Pre-Publish Backup & Live Verification:** Backup saved before publish; live HTTP 200 + SHA-256 spot-check verified after merge.
