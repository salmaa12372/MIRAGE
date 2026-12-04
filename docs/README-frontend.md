# M.I.R.A.G.E. - Your companion in the unknown

Static website (no build step, no dependencies). IoT digital twin of a desert robotic companion.

## Run
Open `index.html` in a browser, or serve the folder:

    python3 -m http.server 8000   # then open http://localhost:8000

## Structure
- `index.html` - page shell, fonts, script loading order
- `css/style.css` - Mirage Oasis palette and layout
- `js/core.js` - helpers, dune and rover SVG art
- `js/pages.js` - Home, About, Technology, Dashboard markup
- `js/simulation.js` - simulation engine, alert rules, scenarios, controls ("Simuler un depassement")
- `js/render.js` - dashboard cards, charts, map, alerts center
- `js/assistant.js` - AI voice assistant (speech in/out, commands)
- `js/router.js` - hash routing and simulation loop

## AI voice assistant
Inside Claude's artifact hosting the assistant uses Claude (`claude.use('sample')`) and dictation.
Outside it (local or your own host) those APIs do not exist, so it automatically falls back to
speech recognition from the browser (if supported) and local status answers. To use a real LLM
yourself, replace the `SM(...)`/`SM.json(...)` calls in `js/assistant.js` with a `fetch` to your own
backend that holds the API key (never put an API key in front-end code).

## Notes
All readings, GPS positions and mirage detections are simulated. Alert thresholds are demo values,
not medical or safety standards.
