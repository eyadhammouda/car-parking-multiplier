# Car Parking Multiplier

Screens for a parking gate: a welcome screen with an "Open Gate" button, an
entrance view that shows the assigned section and plate, and an exit page
(`/exit`).

Plain HTML, CSS and JavaScript in `site/`, with no dependencies and no build
step. Netlify serves the folder as it is (see `netlify.toml`).

## Run it

Open `site/index.html` in a browser, or serve the folder:

```
python3 -m http.server 3000 -d site
```

## Test

```
npm test
```

Uses Node's built-in test runner, so there is nothing to install.
