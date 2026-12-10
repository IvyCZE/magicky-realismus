const map = document.getElementById('map');
const svg = document.getElementById('lines');
const bubbles = [...map.querySelectorAll('.bubble')];

// Layout-space center relative to #map (unaffected by .active transform)
function center(el) {
  return [el.offsetLeft + el.offsetWidth / 2, el.offsetTop + el.offsetHeight / 2];
}

function drawLines() {
  const box = map.getBoundingClientRect();
  svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
  svg.innerHTML = '';
  map.querySelectorAll('[data-parent]').forEach((el, i) => {
    const parent = document.getElementById(el.dataset.parent);
    const [x1, y1] = center(parent);
    const [x2, y2] = center(el);
    const wobble = (i % 2 ? 1 : -1) * 6;
    const cx = (x1 + x2) / 2 - ((y2 - y1) / 40) * wobble / 6;
    const cy = (y1 + y2) / 2 + ((x2 - x1) / 40) * wobble / 6;
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', `M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`);
    svg.appendChild(path);
  });
}

let active = null;

function measure(b) {
  const w = b.offsetWidth;
  const h = b.offsetHeight;
  const s = Math.min(map.clientWidth * 0.92 / w, map.clientHeight * 0.92 / h, 3);
  b.style.setProperty('--dx', `${map.clientWidth / 2 - (b.offsetLeft + w / 2)}px`);
  b.style.setProperty('--dy', `${map.clientHeight / 2 - (b.offsetTop + h / 2)}px`);
  b.style.setProperty('--s', s);
}

function activate(b) {
  if (active === b) return;
  if (active) active.classList.remove('active');
  measure(b);
  b.classList.add('active');
  map.classList.add('has-active');
  active = b;
}

function deactivate() {
  if (!active) return;
  active.classList.remove('active');
  active = null;
  map.classList.remove('has-active');
}

function toggle(b) {
  if (active) deactivate();
  else activate(b);
}

bubbles.forEach(b => {
  b.setAttribute('tabindex', '0');
  b.setAttribute('role', 'button');
  b.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle(b);
    }
  });
});

map.addEventListener('click', e => {
  const b = e.target.closest('.bubble');
  if (b) toggle(b);
  else deactivate();
});

addEventListener('keydown', e => {
  if (e.key === 'Escape') deactivate();
});

addEventListener('resize', () => {
  drawLines();
  if (active) measure(active);
});
addEventListener('load', drawLines);
document.fonts && document.fonts.ready.then(drawLines);
drawLines();
