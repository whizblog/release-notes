import { read, save, download } from './device.js';
for (const [id, open] of [
  ['expand-releases', true],
  ['collapse-releases', false],
])
  document.getElementById(id).addEventListener('click', () => {
    for (const d of document.querySelectorAll(
      '[data-entry]:not([hidden]) details',
    ))
      d.open = open;
  });
