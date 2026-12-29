export function makeTask(title, id) {
  const clean = String(title ?? '').trim().replace(/\s+/g, ' ');
  if (!clean || clean.length > 120) throw new RangeError('Task must contain 1–120 characters.');
  return { id, title: clean, done: false };
}

export function remainingSeconds(deadline, now) {
  if (!Number.isFinite(deadline) || !Number.isFinite(now)) throw new TypeError('Invalid time.');
  return Math.max(0, Math.ceil((deadline - now) / 1000));
}

export function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) throw new RangeError('Invalid duration.');
  const whole = Math.floor(seconds);
  return `${String(Math.floor(whole / 60)).padStart(2, '0')}:${String(whole % 60).padStart(2, '0')}`;
}

export function taskSummary(tasks) {
  const done = tasks.filter(task => task.done).length;
  return { done, total: tasks.length };
}
