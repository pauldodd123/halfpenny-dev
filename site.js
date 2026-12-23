// Keep every link available when scripting is off.
const header = document.querySelector('header');
const toggle = header.querySelector('button');
const navigation = document.getElementById('navigation');
const narrow = window.matchMedia('(max-width:860px)');
const expanded = () => toggle.getAttribute('aria-expanded') === 'true';

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.querySelector('span').textContent = open ? 'Close' : 'Menu';
  toggle.querySelector('path').setAttribute('d', open ? 'M4 4l14 14M18 4L4 18' : 'M2 7h18M2 15h18');
}

toggle.addEventListener('click', () => setMenu(!expanded()));
navigation.addEventListener('click', e => {
  if (e.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && expanded()) {
    setMenu(false);
    toggle.focus();
  }
});
function dismissOutside(e) {
  if (expanded() && !toggle.contains(e.target) && !navigation.contains(e.target)) setMenu(false);
}
document.addEventListener('click', dismissOutside);
document.addEventListener('focusin', dismissOutside);
narrow.addEventListener('change', () => setMenu(false));
toggle.hidden = false;
header.classList.add('ready');

const copy = document.querySelector('.copy');
if (navigator.clipboard?.writeText) {
  copy.hidden = false;
  const label = copy.querySelector('span');
  const address = document.querySelector('.email a');
  let timer;
  copy.addEventListener('click', async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(address.textContent.trim());
      label.textContent = 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      label.textContent = 'Select and copy';
    }
    timer = setTimeout(() => { label.textContent = 'Copy email'; }, 3000);
  });
}
