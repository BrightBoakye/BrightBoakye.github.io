// Command palette. Text is always added as text, never as HTML.
import { moving, on, setMotion, toggleTheme } from './env.js';
import { celebrate } from './easteregg.js';

const box = document.getElementById('palette');
const out = box?.querySelector('.palette-out');
const input = box?.querySelector('input');
const data = box ? JSON.parse(document.getElementById('palette-data').textContent) : null;
const past = [];
let at = 0;
let docs;

const line = (text, kind) => {
  const p = document.createElement('p');
  if (kind) p.className = kind;
  p.textContent = text;
  out.append(p);
  return p;
};
const link = (text, url, note) => {
  const p = line('');
  p.append(Object.assign(document.createElement('a'), { href: url, textContent: text }));
  if (note) p.append(Object.assign(document.createElement('span'), { textContent: `  ${note}` }));
};
export const showContact = () => data.contact.forEach((c) => link(c.t, c.u));

const search = async (term) => {
  if (!term) { line('Add a word to look for, for example: search fintech'); return; }
  try {
    docs ??= await fetch(data.index).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });
  } catch (e) {
    line('Search could not load. Check your connection and try again.');
    return;
  }
  const words = term.toLowerCase().split(/\s+/);
  const hits = docs.filter((d) => {
    const text = [d.title, d.summary, d.content, ...(d.tags || []), ...(d.categories || [])].join(' ').toLowerCase();
    return words.every((w) => text.includes(w));
  }).slice(0, 8);
  if (hits.length) hits.forEach((d) => link(d.title, d.permalink));
  else line(`Nothing found for "${term}".`);
};

const builtIn = {
  help: ['Show this list', () => {
    all().forEach(([name, help]) => {
      const p = line('', 'row');
      p.append(Object.assign(document.createElement('b'), { textContent: name }), ' ', Object.assign(document.createElement('span'), { textContent: help }));
    });
  }],
  contact: ['How to reach me', showContact],
  search: ['Search the site: search <word>', search],
  theme: ['Switch between dark and light', () => line(toggleTheme())],
  motion: ['Turn moving effects on or off', () => line(setMotion(!moving()))],
  clear: ['Clear the screen', () => out.replaceChildren()],
  exit: ['Close this window', () => box.close()],
};
const all = () => [
  ...data.commands.map((c) => [c.name, c.help]),
  ...Object.entries(builtIn).map(([name, [help]]) => [name, help]),
];

const run = async (raw) => {
  const text = raw.trim();
  if (!text) return;
  past.push(text);
  at = past.length;
  const echo = line(`> ${text}`, 'echo');
  const [first, ...rest] = text.split(/\s+/);
  const name = first.toLowerCase();
  const custom = data.commands.find((c) => c.name === name);
  if (/^sudo\s+hire\s+bright$/i.test(text) && on('easteregg')) celebrate();
  else if (name === 'sudo') line('Permission denied. Try: sudo hire bright');
  else if (custom?.url) { line(`Opening ${name}...`); window.location.href = custom.url; }
  else if (custom) line(custom.text);
  else if (Object.hasOwn(builtIn, name)) await builtIn[name][1](rest.join(' '));
  else line(`Unknown command: ${name}. Type help to see the list.`);
  if (echo.isConnected) out.scrollTop = echo.offsetTop - out.offsetTop - 8; // start of the answer
};

export const open = () => {
  if (!box || box.open) return;
  if (!out.childElementCount) line('Type a command or pick one below.');
  box.showModal();
  input.focus();
};

export default () => {
  if (!box) return;
  document.getElementById('palette-open')?.addEventListener('click', open);
  document.getElementById('palette-close').addEventListener('click', () => box.close());
  box.addEventListener('click', (e) => { if (e.target === box) box.close(); }); // outside the window
  box.querySelectorAll('[data-cmd]').forEach((b) => b.addEventListener('click', () => run(b.dataset.cmd)));
  box.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    run(input.value);
    input.value = '';
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      at = Math.min(past.length, Math.max(0, at + (e.key === 'ArrowUp' ? -1 : 1)));
      input.value = past[at] ?? '';
    } else if (e.key === 'Tab' && !e.shiftKey && input.value && !input.value.includes(' ')) {
      // Completes a command. With nothing left to complete, Tab moves on as usual.
      const typed = input.value.toLowerCase();
      const hits = all().map(([name]) => name).filter((name) => name.startsWith(typed));
      if (hits.length === 1 && hits[0] !== typed) { e.preventDefault(); input.value = hits[0]; }
      else if (hits.length > 1) {
        let common = hits[0];
        while (!hits.every((h) => h.startsWith(common))) common = common.slice(0, -1);
        if (common !== typed) { e.preventDefault(); input.value = common; }
        else if (input.dataset.asked !== typed) { e.preventDefault(); input.dataset.asked = typed; line(hits.join('  '), 'echo'); out.scrollTop = out.scrollHeight; }
      }
    }
  });

  document.addEventListener('keydown', (e) => {
    const palette = (e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'k';
    const typing = e.target.closest?.('input, textarea, select, [contenteditable]');
    const slash = e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !typing;
    if (!palette && !slash) return;
    e.preventDefault();
    if (palette && box.open) box.close(); else open();
  });
};
