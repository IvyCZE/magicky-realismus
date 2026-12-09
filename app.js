const map = document.getElementById('map');
const svg = document.getElementById('lines');

function center(el, box) {
  const r = el.getBoundingClientRect();
  return [r.left - box.left + r.width / 2, r.top - box.top + r.height / 2];
}

function drawLines() {
  const box = map.getBoundingClientRect();
  svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
  svg.innerHTML = '';
  map.querySelectorAll('[data-parent]').forEach((el, i) => {
    const parent = document.getElementById(el.dataset.parent);
    const [x1, y1] = center(parent, box);
    const [x2, y2] = center(el, box);
    const wobble = (i % 2 ? 1 : -1) * 6;
    const cx = (x1 + x2) / 2 - ((y2 - y1) / 40) * wobble / 6;
    const cy = (y1 + y2) / 2 + ((x2 - x1) / 40) * wobble / 6;
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', `M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`);
    svg.appendChild(path);
  });
}

addEventListener('resize', drawLines);
addEventListener('load', drawLines);
document.fonts && document.fonts.ready.then(drawLines);
drawLines();
