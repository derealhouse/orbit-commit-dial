# ORBIT · GitHub Commit Dial

**What time does your code wake up?** Turn a public GitHub repository into a 24-hour constellation, replay its last 100 commits and take home a vector poster.

**[Launch the interactive demo](https://derealhouse.github.io/orbit-commit-dial/)** · [Download ZIP](https://github.com/derealhouse/orbit-commit-dial/archive/refs/heads/main.zip)

![A 24-hour commit dial generated from 100 public vitejs/vite commit timestamps](preview.svg)

## Try it

Download the repository ZIP, extract it and open **index.html** in a browser. The built-in Vite sample works offline. Enter a public repository like `facebook/react`, then select **Map repo** for fresh data. Tap a star, drag the timeline or press **Replay**. **Save SVG** creates a self-contained poster.

## Read the sky

- **Angle** shows UTC time of day, clockwise from midnight.
- **Distance** shows the passage of time across the sample. Newest commits sit at the edge.
- **Size** counts commits in a rolling 60-minute window. Amber highlights the busiest window.
- **Curves** connect consecutive commits by timestamp. Use the slider to inspect overlapping stars.

The sample uses public commit IDs and dates from [vitejs/vite](https://github.com/vitejs/vite) recorded December 11–25, 2026. No affiliation. Fresh requests use the first page of the [GitHub commits API](https://docs.github.com/en/rest/commits/commits) on the default branch. Public API rate limits apply. Commit times can reflect merges or automation. They do not measure hours worked or individual productivity.

## Build on it

Plain JavaScript and SVG. No dependencies, API keys, analytics or account required. Run `node test.cjs` to check the renderer. To serve locally, run `python3 -m http.server 8000 --bind 127.0.0.1` and open http://127.0.0.1:8000.

Repository names go directly to GitHub only when requested. Exports include the public repo name, timestamps and abbreviated commit IDs. The app never asks for a token.

**DERËAL** · [@derealhouse](https://github.com/derealhouse)
