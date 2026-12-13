'use strict';
const emailStatus = document.querySelector('.email-status');
if (navigator.clipboard && window.isSecureContext) {
  for (const button of document.querySelectorAll('[data-email]')) {
    button.hidden = false;
    button.addEventListener('click', async () => {
      emailStatus.textContent = '';
      try {
        await navigator.clipboard.writeText(button.dataset.email);
        emailStatus.textContent = 'Copied: ' + button.dataset.email;
      } catch {
        emailStatus.textContent = 'Could not copy automatically. You can select and copy the address above.';
      }
    });
  }
}

const palette = document.querySelector('.palette');
const themeColors = {aurora: '#131022', sunset: '#23111c', ocean: '#081a2b'};
function applyPalette(name) {
  if (!Object.hasOwn(themeColors, name)) return;
  document.documentElement.dataset.palette = name;
  document.querySelector('meta[name="theme-color"]').setAttribute('content', themeColors[name]);
  palette.querySelectorAll('button').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.palette === name));
  });
}
let savedPalette = 'aurora';
try { savedPalette = localStorage.getItem('mostakim-ui-palette') || savedPalette; } catch {}
applyPalette(savedPalette);
palette.hidden = false;
palette.addEventListener('click', (event) => {
  const name = event.target.closest('button[data-palette]')?.dataset.palette;
  if (!Object.hasOwn(themeColors, name)) return;
  applyPalette(name);
  try { localStorage.setItem('mostakim-ui-palette', name); } catch {}
});
