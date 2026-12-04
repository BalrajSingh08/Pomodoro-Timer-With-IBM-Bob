# 🍅 Pomodoro Timer

A simple, clean Pomodoro Timer that runs entirely in your browser — no installs, no frameworks, no internet required. Just open the file and start focusing.

---

## What It Does

The [Pomodoro Technique](https://en.wikipedia.org/wiki/Pomodoro_Technique) breaks work into focused intervals (traditionally 25 minutes) separated by short breaks (5 minutes). This app lets you:

- Run a **25-minute Work** timer or a **5-minute Break** timer
- **Start**, **Pause**, and **Reset** the timer at any time
- Get a **browser alert** when the timer finishes
- Track how many **Work sessions** you've completed

---

## Features

| Feature | Details |
|---|---|
| Work timer | 25 minutes |
| Break timer | 5 minutes |
| Controls | Start, Pause, Reset |
| Session counter | Counts every completed Work session |
| Mode indicator | Card color changes — red tint for Work, green tint for Break |
| No dependencies | Pure HTML, CSS, and JavaScript — works offline |

---

## Project Structure

```
Pomodoro-Timer/
├── index.html   — page structure and all UI elements
├── style.css    — layout, colors, and button styles
└── script.js    — all timer logic and interactivity
```

---

## How to Run

### Option 1 — Open directly (simplest)

1. Download or clone this repository to your computer.
2. Open the `Pomodoro-Timer` folder.
3. Double-click **`index.html`**.
4. It opens in your default browser and is ready to use.

### Option 2 — Clone with Git

```bash
git clone https://github.com/BalrajSingh08/Pomodoro-Timer.git
cd Pomodoro-Timer
```

Then open `index.html` in your browser (double-click it, or drag it into an open browser window).

### Option 3 — Use a local dev server (optional)

If you prefer a live-reload workflow, you can use any static file server. Example with the VS Code **Live Server** extension:

1. Open the `Pomodoro-Timer` folder in VS Code.
2. Right-click `index.html` → **Open with Live Server**.
3. The page opens at `http://127.0.0.1:5500` and auto-refreshes on file changes.

> No server is required for normal use — the double-click method works perfectly.

---

## How to Use

1. **Choose a mode** — click **Work (25 min)** or **Break (5 min)**.
2. **Start** — click **Start** to begin the countdown.
3. **Pause** — click **Pause** to freeze the timer (click **Start** again to resume).
4. **Reset** — click **Reset** to return to the beginning of the current mode.
5. When the timer reaches **0:00**, a browser alert notifies you. If it was a Work session, your session count goes up by 1.
6. Switch modes and repeat.

---

## Browser Compatibility

Works in any modern browser — Chrome, Firefox, Edge, Safari. No browser extensions or plugins needed.

---

## License

This project is open source and free to use.
