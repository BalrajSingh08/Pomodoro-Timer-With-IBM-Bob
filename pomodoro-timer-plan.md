# Pomodoro Timer — Build Plan

## Top-Level Overview

Build a single-folder Pomodoro Timer website using only three files: `index.html`, `style.css`, and `script.js`. The app lets the user run a 25-minute Work timer or a 5-minute Break timer, control it with Start / Pause / Reset buttons, and see a running count of completed Work sessions. When a timer reaches zero, a browser alert fires and the timer stops — the user manually switches modes and starts the next session.

No frameworks, no build tools, no external dependencies.

---

## Sub-Tasks

---

### Sub-Task 1 — Create `index.html` (Structure)

**Status:** `[x] done`

**Intent**
Provide all the visible UI elements as plain HTML. This file is the single entry point; it imports the CSS and JS and contains every element the script will read or write.

**Expected Outcomes**
- Opening `index.html` in a browser shows a page with a title, a timer display, two mode buttons (Work / Break), three control buttons (Start / Pause / Reset), and a session counter — all unstyled but functional.

**Todo List**
1. Create `index.html` with standard `<!DOCTYPE html>` boilerplate.
2. Add a `<link>` tag pointing to `style.css` in `<head>`.
3. Add a `<script src="script.js" defer>` tag at the bottom of `<head>` (or end of `<body>`).
4. Inside `<body>`, add a main container `<div>` wrapping all UI.
5. Add an `<h1>` title: "Pomodoro Timer".
6. Add a mode-selector row with two `<button>` elements: **Work** and **Break**, each with a unique `id` (`btn-work`, `btn-break`).
7. Add a timer display `<div id="timer-display">` showing the starting time (e.g. `25:00`).
8. Add a controls row with three `<button>` elements: **Start** (`id="btn-start"`), **Pause** (`id="btn-pause"`), **Reset** (`id="btn-reset"`).
9. Add a session counter `<p>` element: `Sessions completed: <span id="session-count">0</span>`.

**Relevant Context**
- All `id` values set here are the hooks `script.js` uses via `document.getElementById`.

---

### Sub-Task 2 — Create `style.css` (Appearance)

**Status:** `[x] done`

**Intent**
Give the page a clean, readable look without any external library. Keep styles minimal — layout, typography, colors, and button states only.

**Expected Outcomes**
- The page is centered and comfortable to read.
- The timer display is large and prominent.
- Buttons have clear hover/active states.
- Work mode and Break mode have a subtly different background or accent color so the user always knows which mode is active (driven by a CSS class toggled by JS, e.g. `.mode-work` and `.mode-break` on the `<body>` or main container).

**Todo List**
1. Create `style.css`.
2. Set a base font, background color, and center the main container with flexbox.
3. Style `#timer-display` with a large font size (e.g. `4rem`).
4. Style the mode buttons and control buttons with padding, border-radius, and cursor pointer.
5. Add `.active` class style for the currently selected mode button (e.g. bold border or distinct background) — JS will toggle this class.
6. Add `.mode-work` and `.mode-break` classes for the container to tint the background slightly for each mode.
7. Style the session counter paragraph at a readable but secondary size.

**Relevant Context**
- CSS class names `.active`, `.mode-work`, `.mode-break` must match exactly what `script.js` will add/remove.

---

### Sub-Task 3 — Create `script.js` (Logic)

**Status:** `[x] done`

**Intent**
Implement all timer logic and DOM interaction. This file is the only place where state lives and changes happen.

**Expected Outcomes**
- Clicking **Work** loads 25:00; clicking **Break** loads 5:00. The active button gains the `.active` class.
- **Start** begins a countdown that updates `#timer-display` every second.
- **Pause** freezes the countdown without resetting it.
- **Reset** stops the countdown and restores the current mode's starting time.
- When the countdown hits `0:00`, `setInterval` is cleared, a `window.alert()` fires with a message like "Work session done! Take a break.", and if the finished mode was Work, `#session-count` increments by 1.
- The `.mode-work` / `.mode-break` class on the container switches when the user changes mode.

**Todo List**
1. Create `script.js`.
2. Declare state variables: `currentMode` (`'work'` or `'break'`), `timeLeft` (seconds, starts at 1500), `timerInterval` (null), `sessions` (0).
3. Define constants: `WORK_TIME = 1500` (25 × 60) and `BREAK_TIME = 300` (5 × 60).
4. Write a `formatTime(seconds)` helper that returns a `"MM:SS"` string.
5. Write an `updateDisplay()` function that writes `formatTime(timeLeft)` to `#timer-display`.
6. Wire the **Work** button: set `currentMode = 'work'`, `timeLeft = WORK_TIME`, clear any running interval, call `updateDisplay()`, swap `.active` class on mode buttons, swap `.mode-work` / `.mode-break` on container.
7. Wire the **Break** button: same as above but for break values.
8. Wire the **Start** button: if no interval is running, start `setInterval` (1-second tick). Each tick: decrement `timeLeft`, call `updateDisplay()`, check if `timeLeft === 0` — if so clear interval, alert the user, and if `currentMode === 'work'` increment `sessions` and update `#session-count`.
9. Wire the **Pause** button: clear the interval and set `timerInterval = null`.
10. Wire the **Reset** button: clear the interval, restore `timeLeft` to the current mode's starting value, call `updateDisplay()`.
11. Call `updateDisplay()` once on page load so the display shows `25:00` immediately.

**Relevant Context**
- `setInterval` returns an ID; store it in `timerInterval` so Pause and Reset can call `clearInterval(timerInterval)`.
- Guard the Start handler so clicking Start multiple times does not stack intervals (check `if (timerInterval !== null) return`).

---

## File Connections Summary

| File | Role | Depends On |
|---|---|---|
| `index.html` | Structure & entry point | `style.css`, `script.js` |
| `style.css` | Visual appearance | Nothing |
| `script.js` | All timer logic & DOM updates | `id` values in `index.html`, class names in `style.css` |

---

## Key Contracts Between Files

- `script.js` reads elements by these exact `id`s: `timer-display`, `session-count`, `btn-work`, `btn-break`, `btn-start`, `btn-pause`, `btn-reset`.
- `script.js` toggles these exact CSS classes: `.active` (on mode buttons), `.mode-work` and `.mode-break` (on the main container).
- `style.css` must define visual rules for `.active`, `.mode-work`, and `.mode-break` — otherwise mode switching will have no visible effect.
