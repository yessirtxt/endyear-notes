/* ============================================================
   End-Year Notes — front-end
   Works with server.js (shared wall) or standalone (localStorage demo)
   ============================================================ */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
};

/* ---------------- Data: fonts, themes, emojis, stickers ---------------- */
const FONTS = [
  { id: 'Caveat', css: "'Caveat', cursive", label: 'Handwritten' },
  { id: 'Pacifico', css: "'Pacifico', cursive", label: 'Retro script' },
  { id: 'Dancing Script', css: "'Dancing Script', cursive", label: 'Elegant' },
  { id: 'Indie Flower', css: "'Indie Flower', cursive", label: 'Doodle' },
  { id: 'Permanent Marker', css: "'Permanent Marker', cursive", label: 'Marker' },
  { id: 'Shadows Into Light', css: "'Shadows Into Light', cursive", label: 'Pencil' },
  { id: 'Amatic SC', css: "'Amatic SC', cursive", label: 'Tall & skinny' },
  { id: 'Lobster', css: "'Lobster', cursive", label: 'Bold script' },
  { id: 'Playfair Display', css: "'Playfair Display', serif", label: 'Classy italic' },
  { id: 'Special Elite', css: "'Special Elite', monospace", label: 'Typewriter' },
  { id: 'Press Start 2P', css: "'Press Start 2P', monospace", label: 'Pixel', scale: .55 },
  { id: 'Fredoka', css: "'Fredoka', sans-serif", label: 'Bubbly' },
  { id: 'Quicksand', css: "'Quicksand', sans-serif", label: 'Clean' },
];

const THEMES = [
  { id: 'paper', name: 'Paper', ink: '#3b2f2f', bg: 'repeating-linear-gradient(180deg, #fff8e7 0 27px, #eadfc4 27px 28px)' },
  { id: 'champagne', name: 'Champagne', ink: '#5a3a00', bg: 'linear-gradient(160deg, #fffaf0 0%, #f6d365 100%)' },
  { id: 'midnight', name: 'Midnight', ink: '#fdf2c4', bg: 'radial-gradient(circle at 15% 20%, #fff 0 .4%, transparent .6%), radial-gradient(circle at 80% 12%, #fff 0 .3%, transparent .5%), radial-gradient(circle at 60% 70%, #fff 0 .35%, transparent .55%), radial-gradient(circle at 30% 85%, #fff 0 .3%, transparent .5%), radial-gradient(circle at 90% 55%, #fff 0 .4%, transparent .6%), linear-gradient(160deg, #1e1b4b, #4c1d95)' },
  { id: 'sunset', name: 'Sunset', ink: '#ffffff', bg: 'linear-gradient(160deg, #ff9a8b 0%, #ff6a88 55%, #ff99ac 100%)' },
  { id: 'confetti', name: 'Confetti', ink: '#4a1d3a', bg: 'radial-gradient(circle at 12% 18%, #ffd166 0 2%, transparent 2.4%), radial-gradient(circle at 82% 10%, #06d6a0 0 1.6%, transparent 2%), radial-gradient(circle at 70% 88%, #118ab2 0 1.8%, transparent 2.2%), radial-gradient(circle at 20% 80%, #ef476f 0 1.5%, transparent 1.9%), radial-gradient(circle at 92% 50%, #ffd166 0 1.2%, transparent 1.6%), radial-gradient(circle at 45% 6%, #ef476f 0 1.2%, transparent 1.6%), #fff0f6' },
  { id: 'mint', name: 'Mint', ink: '#14532d', bg: 'linear-gradient(160deg, #e8ffd6, #96e6a1)' },
  { id: 'ocean', name: 'Ocean', ink: '#ffffff', bg: 'linear-gradient(160deg, #89f7fe, #66a6ff)' },
  { id: 'lavender', name: 'Lavender', ink: '#3b0764', bg: 'linear-gradient(160deg, #f3e8ff, #c4b5fd)' },
  { id: 'kraft', name: 'Kraft', ink: '#3d2410', bg: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,.12), transparent 60%), #d4a373' },
  { id: 'xmas', name: 'Festive', ink: '#fff7e6', bg: 'repeating-linear-gradient(45deg, rgba(255,255,255,.06) 0 14px, transparent 14px 28px), linear-gradient(160deg, #14532d, #166534)' },
  { id: 'cherry', name: 'Cherry', ink: '#fff1f2', bg: 'linear-gradient(160deg, #be123c, #7f1d1d)' },
  { id: 'noir', name: 'Noir', ink: '#ffcf5c', bg: 'linear-gradient(160deg, #18181b, #3f3f46)' },
];

const INKS = ['#2d2a32', '#ffffff', '#7a1f3d', '#1e3a8a', '#065f46', '#b45309', '#6d28d9', '#e11d48', '#0f766e'];

const EMOJI = {
  '🎉': '🎉 🎊 🥳 🎆 🎇 ✨ 🌟 ⭐ 💫 🍾 🥂 🎁 🎈 🎀 🪅 🎄 ☃️ ❄️ 🕯️ 🔔 🎶 🎵 🪩 🎤 📸 🏆 🥇 👑 💎 🚀',
  '😊': '😀 😃 😄 😁 😆 😅 😂 🤣 🥲 😊 😇 🙂 😉 😌 😍 🥰 😘 😗 😙 😚 😋 😛 😜 🤪 😝 🤗 🤭 🫢 🤫 🤔 🫡 😎 🤓 🥸 🤩 🥹 😏 😴 🤤 😮‍💨 🥺 😭 😤 🤯 😳 🫠 🙃 🤠 🥶 😈 👻 💀 🤖 👽 🙈 🙉 🙊',
  '❤️': '❤️ 🧡 💛 💚 💙 💜 🖤 🤍 🤎 🩷 🩵 💖 💗 💓 💞 💕 💘 💝 💟 ❣️ 💌 💋 🫶 🥰 😻 💐 🌹',
  '👋': '👋 🤚 ✋ 🖐️ 👌 🤌 ✌️ 🤞 🫰 🤟 🤘 🤙 👈 👉 👆 👇 👍 👎 ✊ 👊 👏 🙌 👐 🤲 🤝 🙏 💪 🫂 💃 🕺 👯 🧑‍🤝‍🧑',
  '🐶': '🐶 🐱 🐭 🐹 🐰 🦊 🐻 🐼 🐨 🐯 🦁 🐮 🐷 🐸 🐵 🐔 🐧 🐦 🐤 🦄 🐝 🦋 🐢 🐙 🐬 🐳 🦖 🌸 🌻 🌷 🌼 🍀 🌈 ☀️ 🌙 ⭐ ☁️ 🔥 🌊',
  '🍕': '🍕 🍔 🍟 🌭 🍿 🧁 🍰 🎂 🍩 🍪 🍫 🍬 🍭 🍦 🍓 🍒 🍑 🥭 🍍 🍉 🍋 🥑 🍜 🍣 🥟 🧋 ☕ 🍵 🍷 🍺 🍻 🥂 🍾',
  '✈️': '✈️ 🚗 🚀 🛸 🏖️ 🏝️ 🏔️ 🗽 🗼 🎡 🎢 🏠 🌃 🌆 🎮 🎲 🧩 📚 ✏️ 💻 📱 🎧 🎨 🎬 ⚽ 🏀 🎾 🏓 🧘 🏃',
};

const STICKERS = '🎉 🎊 🥳 🎆 🎇 ✨ 🌟 💫 🍾 🥂 🎁 🎈 🎀 ❤️ 💖 💛 💜 🔥 🌈 ☃️ 🎄 ❄️ 🦄 🐱 🐶 🐻 🐼 🐧 🌸 🌻 🍀 🧁 🍰 🍕 ☕ 🏆 👑 💎 🚀 🌙 ☀️ 💌 📸 🎶 🫶 👏 🙌 😎 😂 🥹 🤗 😘 🤩 🥰 👻 🪩'.split(' ');

const BADGES = [
  { v: '2026', style: 'gold' }, { v: 'Happy New Year!', style: 'pink' }, { v: 'Thank you!', style: 'mint' },
  { v: 'BFF', style: 'purple' }, { v: 'Cheers 🥂', style: 'gold' }, { v: 'Legend', style: 'ink' },
  { v: 'Miss you', style: 'sky' }, { v: 'Best year ever', style: 'red' }, { v: 'Hello 2027', style: 'purple' },
  { v: 'You rock!', style: 'mint' }, { v: 'XOXO', style: 'pink' }, { v: 'Proud of you', style: 'sky' },
];

/* ---------------- Storage (server or local demo) ---------------- */
const api = {
  server: false,
  config: { owner: 'me', giphy: false },
  async init() {
    try {
      const r = await fetch('/api/config');
      if (!r.ok) throw 0;
      this.config = await r.json();
      this.server = true;
    } catch {
      this.server = false;
      this.config.owner = new URLSearchParams(location.search).get('owner') || 'me';
    }
  },
  async list() {
    if (this.server) return (await fetch('/api/notes')).json();
    return JSON.parse(localStorage.getItem('eyn-notes') || '[]');
  },
  async create(note) {
    if (this.server) {
      const r = await fetch('/api/notes', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(note),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || 'Could not save note');
      return j;
    }
    const saved = { ...note, id: crypto.randomUUID?.() || String(Date.now()), createdAt: new Date().toISOString(), name: note.name.trim() || 'Anonymous' };
    const all = await this.list();
    all.unshift(saved);
    try { localStorage.setItem('eyn-notes', JSON.stringify(all)); }
    catch { throw new Error('Browser storage is full — try a smaller GIF.'); }
    return saved;
  },
  async remove(id, key) {
    if (this.server) {
      const r = await fetch('/api/notes/' + id, { method: 'DELETE', headers: { 'x-admin-key': key } });
      if (!r.ok) throw new Error('Not allowed');
      return;
    }
    const all = (await this.list()).filter(n => n.id !== id);
    localStorage.setItem('eyn-notes', JSON.stringify(all));
  },
  async gifs(q) {
    if (!this.server || !this.config.giphy) return [];
    return (await fetch('/api/gifs?q=' + encodeURIComponent(q))).json();
  },
};

/* ---------------- Card rendering ---------------- */
const fontOf = id => FONTS.find(f => f.id === id) || FONTS[0];
const themeOf = id => THEMES.find(t => t.id === id) || THEMES[0];

function stickerEl(s) {
  const wrap = el('div', 'sticker');
  wrap.style.left = s.x + '%';
  wrap.style.top = s.y + '%';
  wrap.style.fontSize = s.s + 'cqw';
  wrap.style.setProperty('--r', s.r + 'deg');
  const inner = el('span', s.anim && s.anim !== 'none' ? 'anim-' + s.anim : '');
  if (s.type === 'badge') {
    const b = el('span', 'badge ' + (s.style || 'gold'), s.v);
    inner.appendChild(b);
  } else {
    inner.textContent = s.v;
  }
  wrap.appendChild(inner);
  return wrap;
}

function renderCard(n, { editable = false } = {}) {
  const theme = themeOf(n.theme);
  const font = fontOf(n.font);
  const card = el('div', 'card' + (editable ? ' editable' : ''));
  card.style.background = theme.bg;
  card.style.color = n.ink || theme.ink;

  const inner = el('div', 'card-inner');
  if (n.gif) {
    const img = el('img', 'card-gif');
    img.src = n.gif; img.alt = 'GIF'; img.loading = 'lazy'; img.draggable = false;
    inner.appendChild(img);
  }
  const msg = el('p', 'card-msg' + (n.message ? '' : ' placeholder'), n.message || 'Your message will appear here… ✨');
  msg.style.fontFamily = font.css;
  msg.style.fontSize = (n.size * (font.scale || 1)) + 'cqw';
  msg.style.textAlign = n.align || 'left';
  inner.appendChild(msg);
  const sig = el('div', 'card-sig', '— ' + (n.name?.trim() || 'Anonymous'));
  sig.style.fontFamily = font.css;
  inner.appendChild(sig);
  card.appendChild(inner);

  const layer = el('div', 'sticker-layer');
  (n.stickers || []).forEach((s, i) => {
    const se = stickerEl(s);
    se.dataset.index = i;
    layer.appendChild(se);
  });
  card.appendChild(layer);
  return card;
}

/* ---------------- Wall ---------------- */
const adminKey = new URLSearchParams(location.search).get('admin');

async function loadWall() {
  const notes = await api.list();
  const wall = $('#wall');
  wall.innerHTML = '';
  $('#empty').hidden = notes.length > 0;
  $('#noteCount').textContent = notes.length
    ? `💌 ${notes.length} note${notes.length > 1 ? 's' : ''} so far`
    : '';
  notes.forEach((n, i) => {
    const item = el('div', 'wall-item');
    item.style.setProperty('--tilt', ((i * 37) % 7 - 3) * 0.6 + 'deg');
    item.style.animationDelay = Math.min(i * 40, 600) + 'ms';
    item.appendChild(renderCard(n));
    const d = new Date(n.createdAt);
    item.appendChild(el('div', 'date', d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })));
    if (adminKey !== null) {
      const del = el('button', 'del', '🗑️ Delete');
      del.onclick = async e => {
        e.stopPropagation();
        if (!confirm('Delete this note?')) return;
        try { await api.remove(n.id, adminKey); loadWall(); } catch (err) { alert(err.message); }
      };
      item.appendChild(del);
    }
    item.onclick = () => openViewer(n);
    wall.appendChild(item);
  });
}

function openViewer(n) {
  const box = $('#viewerCard');
  box.innerHTML = '';
  box.appendChild(renderCard(n));
  $('#viewer').showModal();
}
$('#closeViewer').onclick = () => $('#viewer').close();
$('#viewer').addEventListener('click', e => { if (e.target.id === 'viewer') $('#viewer').close(); });

/* ---------------- Composer ---------------- */
const freshDraft = () => ({
  name: localStorage.getItem('eyn-name') || '', message: '', font: 'Caveat', size: 6.5,
  theme: 'paper', ink: null, align: 'left', gif: null, stickers: [],
});
let draft = freshDraft();
let selected = -1;

function renderPreview() {
  const wrap = $('#previewWrap');
  wrap.innerHTML = '';
  const card = renderCard(draft, { editable: true });
  wrap.appendChild(card);
  $$('.sticker', card).forEach(s => {
    const i = +s.dataset.index;
    if (i === selected) s.classList.add('selected');
    attachDrag(s, i, card);
  });
  card.addEventListener('pointerdown', e => {
    if (!e.target.closest('.sticker')) selectSticker(-1);
  });
  syncStickerTools();
}

function attachDrag(node, i, card) {
  node.addEventListener('pointerdown', e => {
    e.preventDefault();
    e.stopPropagation();
    if (selected !== i) {
      selected = i;
      $$('.sticker', card).forEach(s => s.classList.toggle('selected', +s.dataset.index === i));
      syncStickerTools();
    }
    node.setPointerCapture(e.pointerId);
    const rect = card.getBoundingClientRect();
    const move = ev => {
      const x = Math.min(100, Math.max(0, ((ev.clientX - rect.left) / rect.width) * 100));
      const y = Math.min(100, Math.max(0, ((ev.clientY - rect.top) / rect.height) * 100));
      draft.stickers[i].x = +x.toFixed(2);
      draft.stickers[i].y = +y.toFixed(2);
      node.style.left = x + '%';
      node.style.top = y + '%';
    };
    const up = () => {
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerup', up);
      node.removeEventListener('pointercancel', up);
    };
    node.addEventListener('pointermove', move);
    node.addEventListener('pointerup', up);
    node.addEventListener('pointercancel', up);
  });
}

function selectSticker(i) {
  selected = i;
  $$('#previewWrap .sticker').forEach(s => s.classList.toggle('selected', +s.dataset.index === i));
  syncStickerTools();
}

function syncStickerTools() {
  const s = draft.stickers[selected];
  $('#stickerTools').hidden = !s;
  if (!s) return;
  $('#stSize').value = s.s;
  $('#stRot').value = s.r;
  $('#stAnim').value = s.anim || 'none';
}

function updateSelected(patch) {
  const s = draft.stickers[selected];
  if (!s) return;
  Object.assign(s, patch);
  renderPreview();
}
$('#stSize').oninput = e => updateSelected({ s: +e.target.value });
$('#stRot').oninput = e => updateSelected({ r: +e.target.value });
$('#stAnim').onchange = e => updateSelected({ anim: e.target.value });
$('#stDelete').onclick = () => {
  draft.stickers.splice(selected, 1);
  selected = -1;
  renderPreview();
};
document.addEventListener('keydown', e => {
  if ((e.key === 'Delete' || e.key === 'Backspace') && selected >= 0 && $('#composer').open
      && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
    e.preventDefault();
    $('#stDelete').click();
  }
});

function addSticker(s) {
  if (draft.stickers.length >= 30) return showErr('That’s a lot of stickers! (max 30)');
  draft.stickers.push({
    x: 25 + Math.random() * 50, y: 20 + Math.random() * 60,
    r: Math.round(Math.random() * 30 - 15), anim: 'none', ...s,
  });
  selected = draft.stickers.length - 1;
  renderPreview();
}

/* tabs */
$$('.tab').forEach(t => t.onclick = () => {
  $$('.tab').forEach(x => x.classList.toggle('active', x === t));
  $$('.panel').forEach(p => p.classList.toggle('active', p.dataset.panel === t.dataset.tab));
  if (t.dataset.tab === 'gif' && api.config.giphy && !$('#gifGrid').childElementCount) searchGifs('happy new year');
});

/* write */
const fName = $('#fName'), fMsg = $('#fMessage');
fName.oninput = () => { draft.name = fName.value; renderPreview(); };
fMsg.oninput = () => {
  draft.message = fMsg.value;
  $('#charCount').textContent = `${fMsg.value.length} / 1000`;
  renderPreview();
};

/* style */
function buildStyleControls() {
  const fg = $('#fontGrid');
  FONTS.forEach(f => {
    const b = el('button', 'font-opt');
    b.type = 'button';
    b.dataset.font = f.id;
    const sample = el('span', null, 'Aa Hello');
    sample.style.fontFamily = f.css;
    if (f.scale) sample.style.fontSize = '.7em';
    b.append(sample, el('small', null, f.label));
    b.onclick = () => { draft.font = f.id; syncStyle(); renderPreview(); };
    fg.appendChild(b);
  });

  const tg = $('#themeGrid');
  THEMES.forEach(t => {
    const b = el('button', 'theme-opt', t.name);
    b.type = 'button';
    b.dataset.theme = t.id;
    b.style.background = t.bg;
    b.style.color = t.ink;
    b.onclick = () => { draft.theme = t.id; draft.ink = null; syncStyle(); renderPreview(); };
    tg.appendChild(b);
  });

  const ig = $('#inkGrid');
  const auto = el('button', 'swatch', '');
  auto.type = 'button';
  auto.title = 'Match card';
  auto.dataset.ink = '';
  auto.style.background = 'conic-gradient(#ffcf5c, #ff6fae, #8b7bff, #22c597, #ffcf5c)';
  auto.onclick = () => { draft.ink = null; syncStyle(); renderPreview(); };
  ig.appendChild(auto);
  INKS.forEach(c => {
    const b = el('button', 'swatch');
    b.type = 'button';
    b.dataset.ink = c;
    b.style.background = c;
    b.onclick = () => { draft.ink = c; syncStyle(); renderPreview(); };
    ig.appendChild(b);
  });
  const picker = el('input');
  picker.type = 'color';
  picker.title = 'Custom color';
  picker.oninput = () => { draft.ink = picker.value; syncStyle(); renderPreview(); };
  ig.appendChild(picker);

  $('#fSize').oninput = e => { draft.size = +e.target.value; renderPreview(); };
  $$('#alignSeg button').forEach(b => b.onclick = () => { draft.align = b.dataset.align; syncStyle(); renderPreview(); });
}

function syncStyle() {
  $$('.font-opt').forEach(b => b.classList.toggle('active', b.dataset.font === draft.font));
  $$('.theme-opt').forEach(b => b.classList.toggle('active', b.dataset.theme === draft.theme));
  $$('.swatch').forEach(b => b.classList.toggle('active', (b.dataset.ink || null) === draft.ink));
  $$('#alignSeg button').forEach(b => b.classList.toggle('active', b.dataset.align === draft.align));
  $('#fSize').value = draft.size;
}

/* emoji */
function buildEmoji() {
  const cats = $('#emojiCats');
  Object.keys(EMOJI).forEach((k, i) => {
    const b = el('button', i === 0 ? 'active' : '', k);
    b.type = 'button';
    b.onclick = () => {
      $$('#emojiCats button').forEach(x => x.classList.toggle('active', x === b));
      showEmojiCat(k);
    };
    cats.appendChild(b);
  });
  showEmojiCat(Object.keys(EMOJI)[0]);
}
function showEmojiCat(k) {
  const g = $('#emojiGrid');
  g.innerHTML = '';
  EMOJI[k].split(' ').forEach(e => {
    const b = el('button', null, e);
    b.type = 'button';
    b.onclick = () => insertAtCursor(e);
    g.appendChild(b);
  });
}
function insertAtCursor(text) {
  const start = fMsg.selectionStart ?? fMsg.value.length;
  const end = fMsg.selectionEnd ?? fMsg.value.length;
  if (fMsg.value.length + text.length > 1000) return;
  fMsg.value = fMsg.value.slice(0, start) + text + fMsg.value.slice(end);
  fMsg.selectionStart = fMsg.selectionEnd = start + text.length;
  fMsg.dispatchEvent(new Event('input'));
}

/* stickers */
function buildStickers() {
  const bg = $('#badgeGrid');
  BADGES.forEach(bd => {
    const b = el('button');
    b.type = 'button';
    b.appendChild(el('span', 'badge ' + bd.style, bd.v));
    b.onclick = () => addSticker({ type: 'badge', v: bd.v, style: bd.style, s: 20 });
    bg.appendChild(b);
  });
  const sg = $('#stickerGrid');
  STICKERS.forEach(s => {
    const b = el('button', null, s);
    b.type = 'button';
    b.onclick = () => addSticker({ type: 'emoji', v: s, s: 13 });
    sg.appendChild(b);
  });
}

/* gif */
async function searchGifs(q) {
  const grid = $('#gifGrid');
  grid.innerHTML = '<p class="hint">Loading…</p>';
  try {
    const list = await api.gifs(q);
    grid.innerHTML = list.length ? '' : '<p class="hint">No GIFs found 😢</p>';
    list.forEach(g => {
      const img = el('img');
      img.src = g.preview; img.alt = 'GIF'; img.loading = 'lazy';
      img.onclick = () => setGif(g.url);
      grid.appendChild(img);
    });
  } catch {
    grid.innerHTML = '<p class="hint">Couldn’t load GIFs right now.</p>';
  }
}
function setGif(url) {
  draft.gif = url;
  $('#gifRemove').hidden = !url;
  renderPreview();
}
$('#gifSearch').onclick = () => searchGifs($('#gifQuery').value.trim());
$('#gifQuery').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); searchGifs(e.target.value.trim()); } };
$('#gifUseUrl').onclick = () => {
  const u = $('#gifUrl').value.trim();
  if (!/^https:\/\//i.test(u)) return showErr('Please paste an https:// link to a GIF or image.');
  showErr('');
  setGif(u);
};
$('#gifFile').onchange = e => {
  const f = e.target.files[0];
  if (!f) return;
  if (f.size > 2.5 * 1024 * 1024) { e.target.value = ''; return showErr('That file is over 2.5 MB — try a smaller GIF.'); }
  const reader = new FileReader();
  reader.onload = () => { showErr(''); setGif(reader.result); };
  reader.readAsDataURL(f);
  e.target.value = '';
};
$('#gifRemove').onclick = () => setGif(null);

/* open / close / submit */
function showErr(m) { $('#formErr').textContent = m; }

function openComposer() {
  draft = freshDraft();
  selected = -1;
  fName.value = draft.name;
  fMsg.value = '';
  $('#charCount').textContent = '0 / 1000';
  $('#gifRemove').hidden = true;
  $('#gifUrl').value = '';
  showErr('');
  syncStyle();
  renderPreview();
  $$('.tab')[0].click();
  $('#composer').showModal();
  setTimeout(() => (draft.name ? fMsg : fName).focus(), 50);
}
function closeComposer() {
  if (draft.message.trim() && !confirm('Discard your note?')) return;
  $('#composer').close();
}
$('#openComposer').onclick = openComposer;
$('#closeComposer').onclick = closeComposer;
$('#cancelComposer').onclick = closeComposer;
$('#composer').addEventListener('cancel', e => { e.preventDefault(); closeComposer(); });

$('#submitNote').onclick = async () => {
  if (!draft.message.trim()) {
    $$('.tab')[0].click();
    fMsg.focus();
    return showErr('Write a little message first ✍️');
  }
  const btn = $('#submitNote');
  btn.disabled = true;
  btn.textContent = 'Sending…';
  try {
    await api.create(draft);
    localStorage.setItem('eyn-name', draft.name.trim());
    $('#composer').close();
    await loadWall();
    confetti();
    window.scrollTo({ top: $('#wall').offsetTop - 20, behavior: 'smooth' });
  } catch (e) {
    showErr(e.message);
  } finally {
    btn.disabled = false;
    btn.textContent = 'Send note 💌';
  }
};

/* ---------------- Background: snow + confetti ---------------- */
const sky = $('#sky');
const ctx = sky.getContext('2d');
let flakes = [], bursts = [];
function resize() {
  sky.width = innerWidth * devicePixelRatio;
  sky.height = innerHeight * devicePixelRatio;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  flakes = Array.from({ length: Math.round(innerWidth / 18) }, () => ({
    x: Math.random() * innerWidth, y: Math.random() * innerHeight,
    r: Math.random() * 1.8 + .4, v: Math.random() * .4 + .15, d: Math.random() * Math.PI * 2,
  }));
}
function confetti() {
  const colors = ['#ffcf5c', '#ff6fae', '#8b7bff', '#22c597', '#4a8cff', '#ffffff'];
  for (let i = 0; i < 180; i++) {
    bursts.push({
      x: innerWidth / 2, y: innerHeight * .35,
      vx: (Math.random() - .5) * 16, vy: Math.random() * -14 - 4,
      w: Math.random() * 8 + 4, h: Math.random() * 5 + 3,
      c: colors[i % colors.length], rot: Math.random() * 6, vr: (Math.random() - .5) * .4, life: 1,
    });
  }
}
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
function frame(t) {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  if (!reduceMotion) {
    ctx.fillStyle = 'rgba(255,255,255,.7)';
    flakes.forEach(f => {
      f.y += f.v; f.x += Math.sin(t / 2000 + f.d) * .25;
      if (f.y > innerHeight) { f.y = -5; f.x = Math.random() * innerWidth; }
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
    });
  }
  bursts = bursts.filter(p => p.life > 0 && p.y < innerHeight + 20);
  bursts.forEach(p => {
    p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= .006;
    ctx.save(); ctx.globalAlpha = Math.max(0, p.life); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
    ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
  });
  requestAnimationFrame(frame);
}
addEventListener('resize', resize);

/* ---------------- Boot ---------------- */
(async function init() {
  resize();
  requestAnimationFrame(frame);
  await api.init();
  $('#ownerName').textContent = api.config.owner;
  document.title = `End-year notes for ${api.config.owner} ✨`;
  $('#giphyBox').hidden = !api.config.giphy;
  buildStyleControls();
  buildEmoji();
  buildStickers();
  await loadWall();
})();
