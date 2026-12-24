// Home page terminal. Text is always added as text, never as HTML.
const box = document.getElementById('terminal');
if (box) {
  const data = JSON.parse(document.getElementById('term-data').textContent);
  const out = box.querySelector('.term-out');
  const form = box.querySelector('form');
  const input = box.querySelector('input');
  const past = [];
  let at = 0;

  const line = (text, kind) => {
    const p = document.createElement('p');
    if (kind) p.className = kind;
    p.textContent = text;
    out.append(p);
    return p;
  };
  const links = (items, empty) => {
    if (!items.length) line(empty);
    items.forEach((item) => {
      const p = line('');
      const a = document.createElement('a');
      a.href = item.u;
      a.textContent = item.t;
      p.append(a);
      if (item.d) p.append(`  ${item.d}`);
    });
  };
  const commands = {
    help: () => line('Commands: whoami, projects, posts, ventures, contact, theme, clear'),
    whoami: () => data.intro.forEach((t) => line(t)),
    projects: () => links(data.projects, 'No projects listed yet.'),
    posts: () => links(data.posts, 'No posts published yet.'),
    ventures: () => links(data.ventures, 'No ventures listed yet.'),
    contact: () => links(data.contact, 'No contact links yet.'),
    theme: () => {
      document.getElementById('theme-toggle').click();
      line(`Switched to ${document.documentElement.dataset.theme} mode.`);
    },
    clear: () => out.replaceChildren(),
    sudo: () => line('Nice try. You are not in the sudoers file.'),
  };
  const run = (raw) => {
    const text = raw.trim();
    if (!text) return;
    past.push(text);
    at = past.length;
    const name = text.toLowerCase().split(/\s+/)[0];
    const echo = line(`> ${text}`, 'term-echo');
    if (Object.hasOwn(commands, name)) commands[name]();
    else line(`Unknown command: ${name}. Type help to see the list.`);
    // Show the start of the answer, not its end.
    out.scrollTop = echo.isConnected ? echo.offsetTop - out.offsetTop - 8 : 0;
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    run(input.value);
    input.value = '';
  });
  input.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    e.preventDefault();
    at = Math.min(past.length, Math.max(0, at + (e.key === 'ArrowUp' ? -1 : 1)));
    input.value = past[at] ?? '';
  });
  box.querySelectorAll('[data-cmd]').forEach((b) => b.addEventListener('click', () => run(b.dataset.cmd)));
  box.hidden = false;
  line('Welcome. Type a command or tap one below.');
}
