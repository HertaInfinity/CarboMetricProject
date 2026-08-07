let container = null;

export function initToast(host) {
  container = host;
}

export function showToast(message, type = 'success') {
  if (!container) return;
  const el = document.createElement('div');
  el.className = `toast toast--${type}`;
  el.setAttribute('role', 'status');
  el.textContent = message;
  container.appendChild(el);
  requestAnimationFrame(() => el.classList.add('toast--visible'));
  setTimeout(() => {
    el.classList.remove('toast--visible');
    setTimeout(() => el.remove(), 300);
  }, 3000);
}

/** Global helper for future page scripts (mirrors react-hot-toast usage). */
window.toast = showToast;
