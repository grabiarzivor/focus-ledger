import { makeTask, remainingSeconds, formatTime, taskSummary } from './core.mjs';

const $ = id => document.getElementById(id);
const storageKey = 'focus-ledger.tasks.v1';
let tasks = [];
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (Array.isArray(saved)) tasks = saved.filter(t =>
    t && typeof t.id === 'string' && typeof t.title === 'string' &&
    t.title.length > 0 && t.title.length <= 120 && typeof t.done === 'boolean');
} catch { /* Start with an empty list if storage is unavailable or invalid. */ }

function saveTasks() {
  try { localStorage.setItem(storageKey, JSON.stringify(tasks)); }
  catch { $('status').textContent = 'Browser storage is unavailable. Tasks will last until this page closes.'; }
}

function renderTasks() {
  $('tasks').replaceChildren();
  for (const task of tasks) {
    const row = document.createElement('li');
    row.className = task.done ? 'completed' : '';
    const check = document.createElement('input');
    check.type = 'checkbox';
    check.id = 'task-' + task.id;
    check.checked = task.done;
    const label = document.createElement('label');
    label.htmlFor = check.id;
    label.textContent = task.title;
    check.addEventListener('change', () => {
      task.done = check.checked;
      saveTasks();
      renderTasks();
      document.getElementById(check.id)?.focus();
    });
    const remove = document.createElement('button');
    remove.className = 'secondary';
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label', 'Remove ' + task.title);
    remove.addEventListener('click', () => {
      tasks = tasks.filter(t => t.id !== task.id);
      saveTasks();
      renderTasks();
      $('task').focus();
    });
    row.append(check, label, remove);
    $('tasks').append(row);
  }
  const { done, total } = taskSummary(tasks);
  $('summary').textContent = `${done} of ${total} completed`;
}

$('task-form').addEventListener('submit', event => {
  event.preventDefault();
  try {
    tasks.push(makeTask($('task').value, crypto.randomUUID()));
    $('task').value = '';
    saveTasks();
    renderTasks();
    $('task').focus();
  } catch (error) {
    $('status').textContent = error.message;
  }
});

let seconds = 25 * 60;
let deadline = null;
let interval = null;
function renderClock() {
  $('clock').textContent = formatTime(seconds);
  $('start').textContent = deadline === null ? (seconds === Number($('duration').value) * 60 ? 'Start' : 'Resume') : 'Pause';
  $('duration').disabled = deadline !== null;
}
function stopInterval() {
  clearInterval(interval);
  interval = null;
}
function tick() {
  if (deadline === null) return;
  seconds = remainingSeconds(deadline, Date.now());
  if (seconds === 0) {
    deadline = null;
    stopInterval();
    $('status').textContent = 'Session complete. Take a break!';
  }
  renderClock();
}
$('start').addEventListener('click', () => {
  if (deadline !== null) {
    seconds = remainingSeconds(deadline, Date.now());
    deadline = null;
    stopInterval();
    $('status').textContent = 'Paused.';
  } else {
    if (seconds === 0) seconds = Number($('duration').value) * 60;
    deadline = Date.now() + seconds * 1000;
    interval = setInterval(tick, 200);
    $('status').textContent = 'Focus session running.';
  }
  renderClock();
});
function reset() {
  stopInterval();
  deadline = null;
  seconds = Number($('duration').value) * 60;
  $('status').textContent = 'Timer reset.';
  renderClock();
}
$('reset').addEventListener('click', reset);
$('duration').addEventListener('change', reset);
renderTasks();
renderClock();
