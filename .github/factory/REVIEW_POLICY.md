# Review policy

This file lives under `.github/` so GitHub Pages does not serve it.

## What blocks a merge

Only a **reproducible bug** blocks merge:

- a failing factory check, or
- written repro steps that another reviewer can follow and observe.

## What does not block a merge

Style nits do not block merge. That includes wording preference, spacing preference, and other comments that do not show a failing check or a reproducible defect.

## Separate review

Every pull request into `gh-pages` needs a review from someone other than the author of the latest push before merge. The `review` job posts a checklist comment; it does not replace human approval.

## After merge

The land workflow re-runs the full check suite on the exact `gh-pages` commit. If that suite fails, the workflow restores the last green SHA.
