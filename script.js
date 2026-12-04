// ── Constants ──────────────────────────────────────────────
const WORK_TIME  = 25 * 60; // 1500 seconds
const BREAK_TIME =  5 * 60; // 300 seconds

// ── State ──────────────────────────────────────────────────
let currentMode    = 'work';
let timeLeft       = WORK_TIME;
let timerInterval  = null;
let sessions       = 0;

// ── DOM refs ───────────────────────────────────────────────
const app          = document.getElementById('app');
const timerDisplay = document.getElementById('timer-display');
const sessionCount = document.getElementById('session-count');
const btnWork      = document.getElementById('btn-work');
const btnBreak     = document.getElementById('btn-break');
const btnStart     = document.getElementById('btn-start');
const btnPause     = document.getElementById('btn-pause');
const btnReset     = document.getElementById('btn-reset');

// ── Helpers ────────────────────────────────────────────────
function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

function updateDisplay() {
  timerDisplay.textContent = formatTime(timeLeft);
}

function setMode(mode) {
  // Clear any running timer when switching modes
  clearInterval(timerInterval);
  timerInterval = null;

  currentMode = mode;
  timeLeft    = mode === 'work' ? WORK_TIME : BREAK_TIME;

  // Swap container tint
  app.classList.toggle('mode-work',  mode === 'work');
  app.classList.toggle('mode-break', mode === 'break');

  // Swap active button highlight
  btnWork.classList.toggle('active',  mode === 'work');
  btnBreak.classList.toggle('active', mode === 'break');

  updateDisplay();
}

// ── Timer tick ─────────────────────────────────────────────
function tick() {
  timeLeft -= 1;
  updateDisplay();

  if (timeLeft === 0) {
    clearInterval(timerInterval);
    timerInterval = null;

    if (currentMode === 'work') {
      sessions += 1;
      sessionCount.textContent = sessions;
      window.alert('Work session done! Great job — time for a break. 🎉');
    } else {
      window.alert('Break is over! Ready for another work session?');
    }
  }
}

// ── Button handlers ────────────────────────────────────────
btnWork.addEventListener('click', () => setMode('work'));

btnBreak.addEventListener('click', () => setMode('break'));

btnStart.addEventListener('click', () => {
  // Guard: do not stack multiple intervals
  if (timerInterval !== null) return;
  // Guard: do not start if time is already at zero
  if (timeLeft === 0) return;

  timerInterval = setInterval(tick, 1000);
});

btnPause.addEventListener('click', () => {
  clearInterval(timerInterval);
  timerInterval = null;
});

btnReset.addEventListener('click', () => {
  clearInterval(timerInterval);
  timerInterval = null;
  timeLeft = currentMode === 'work' ? WORK_TIME : BREAK_TIME;
  updateDisplay();
});

// ── Init ───────────────────────────────────────────────────
updateDisplay();
