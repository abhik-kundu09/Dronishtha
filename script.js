
const $ = id => document.getElementById(id);

const canvas = $('c');
const ctx = canvas.getContext('2d');
const song = $('song');

let W, H;

function resize() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth;
  H = innerHeight;

  canvas.width = W * dpr;
  canvas.height = H * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

resize();

// Rebuild targets if the window is resized
let resizeTimer;

addEventListener('resize', () => {
  resize();
  clearTimeout(resizeTimer);

  resizeTimer = setTimeout(() => {
    if (photo) build(photo);
  }, 250);
});

// ---------- Front page setup ----------

$('title').textContent = CONFIG.title;
$('letterText').textContent = CONFIG.letter;



for (let i = 0; i < 34; i++) {
  const p = document.createElement('span');
  const s = 2 + Math.random() * 6;

  p.style.width = p.style.height = s + 'px';
  p.style.left = Math.random() * 100 + '%';
  p.style.animationDuration = 10 + Math.random() * 12 + 's';
  p.style.animationDelay = -Math.random() * 20 + 's';

  $('dust').appendChild(p);
}


// ---------- Password authentication ----------

const accessGate = $('accessGate');
const accessForm = $('accessForm');
const accessButton = $('accessButton');
const accessMessage = $('accessMessage');

accessForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const password = $('accessPassword').value;

  accessButton.disabled = true;
  accessButton.textContent = 'Unlocking...';
  accessMessage.textContent = '';

  try {
    // Verify password
    const login = await fetch('/api/unlock', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'same-origin',
      body: JSON.stringify({ password })
    });

    if (!login.ok) {
      throw new Error('Incorrect password. Try again.');
    }

    // Get temporary private asset URLs
    const response = await fetch('/api/assets', {
      credentials: 'same-origin'
    });

    if (!response.ok) {
      throw new Error('Could not load your private files.');
    }

    const assets = await response.json();

    // Connect private assets to existing project
    CONFIG.photo = assets.photo;
    CONFIG.music = assets.music;

    song.src = CONFIG.music;
    song.loop = true;
    song.load();

    // Reveal the original website
    accessGate.classList.add('hidden');

    $('accessPassword').value = '';

  } catch (error) {
    accessMessage.textContent = error.message;
    accessButton.disabled = false;
    accessButton.textContent = 'Unlock';
  }
});

// ---------- Background music ----------

let musicTimer;

function startMusic() {
  if (!CONFIG.music) return;

  const target = CONFIG.musicVolume ?? 0.7;
  const start = CONFIG.musicStart ?? 0;
  const fade = 2;

  clearInterval(musicTimer);

  song.loop = true;
  song.volume = 0;

  // Start music directly from envelope click
  song.currentTime = start;

  song.play().then(() => {

    // Smooth volume fade-in
    musicTimer = setInterval(() => {
      const elapsed = song.currentTime - start;

      const volume = Math.min(
        target,
        (elapsed / fade) * target
      );

      song.volume = Math.max(0, volume);

      // Music continues looping indefinitely
    }, 100);

  }).catch(error => {
    console.warn('Music playback failed:', error);
  });
}

function stopMusic() {
  clearInterval(musicTimer);
  song.pause();
  song.currentTime = 0;
}

// ---------- Image loading ----------

const loadImage = src => new Promise((res, rej) => {
  const img = new Image();

  img.onload = () => res(img);
  img.onerror = () => rej(new Error('Could not load the photo'));

  img.crossOrigin = 'anonymous';
  img.src = src;
});

// Pick photo from local device
const pickFile = () => new Promise((res, rej) => {
  const inp = $('pick');

  inp.value = '';

  inp.onchange = () => inp.files[0]
    ? res(URL.createObjectURL(inp.files[0]))
    : rej(new Error('No photo selected'));

  inp.oncancel = () => rej(new Error('No photo selected'));

  inp.click();
});

// ---------- The show ----------

let photo = null;
let drones = [];
let fontPx = 8;
let photoBottom = 0;
let t0 = 0;
let noteIdx = 0;
let textCleared = false;

const RAMP = ' .,:;-~=+*ixo%#&8@';

function build(img) {
  const s = Math.min(
    W * 0.94 / img.width,
    H * 0.68 / img.height
  );

  const dw = Math.floor(img.width * s);
  const dh = Math.floor(img.height * s);

  const ox = (W - dw) / 2;
  const oy = (H - dh) / 2 - H * 0.05;

  photoBottom = oy + dh;

  const cellH = Math.max(
    5,
    Math.sqrt(dw * dh / CONFIG.drones * 1.8)
  );

  const cols = Math.max(
    1,
    Math.round(dw / (cellH * 0.56))
  );

  const rows = Math.max(
    1,
    Math.round(dh / cellH)
  );

  const cw = dw / cols;
  const ch = dh / rows;

  fontPx = ch * 1.05;

  const off = document.createElement('canvas');

  off.width = cols;
  off.height = rows;

  const o = off.getContext('2d', {
    willReadFrequently: true
  });

  o.imageSmoothingEnabled = true;
  o.imageSmoothingQuality = 'high';

  o.drawImage(img, 0, 0, cols, rows);

  const data = o.getImageData(
    0, 0, cols, rows
  ).data;

  const lums = [];

  for (let i = 0; i < data.length; i += 4) {
    lums.push(
      0.3 * data[i] +
      0.59 * data[i + 1] +
      0.11 * data[i + 2]
    );
  }

  const sorted = [...lums].sort((a, b) => a - b);

  const lo = sorted[Math.floor(sorted.length * 0.03)];
  const hi = sorted[Math.floor(sorted.length * 0.98)];

  drones = [];

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {

      const i = y * cols + x;

      let n = Math.max(
        0,
        Math.min(1, (lums[i] - lo) / Math.max(1, hi - lo))
      );

      n = Math.pow(n, 0.85);

      if (n < 0.07) continue;

      let r = data[i * 4];
      let g = data[i * 4 + 1];
      let b = data[i * 4 + 2];

      const m = Math.max(r, g, b, 1);
      const k = m < 110 ? 110 / m : 1.1;

      r = Math.min(255, r * k);
      g = Math.min(255, g * k);
      b = Math.min(255, b * k);

      const px = ox + (x + 0.5) * cw;
      const py = oy + (y + 0.5) * ch;

      drones.push({
        px, py, r, g, b,

        col: `rgb(${r | 0},${g | 0},${b | 0})`,

        chr: RAMP[Math.floor(n * (RAMP.length - 1))],

        x0: px + (Math.random() - 0.5) * W * 0.35,
        y0: H + 20 + Math.random() * 90,

        delay: ((py - oy) / dh) * 2.6 + Math.random() * 0.7,

        dur: 3.4 + Math.random() * 1.2,

        ph: Math.random() * 6.28
      });
    }
  }
}

function showNote(text, final) {
  const n = $('note');

  n.classList.remove('on');

  setTimeout(() => {
    n.textContent = text;
    n.classList.toggle('final', final);

    n.style.top = final
      ? Math.min(photoBottom + 14, H - 90) + 'px'
      : '';

    n.classList.add('on');
  }, 300);
}

function frame(now) {
  const t = (now - t0) / 1000;

  ctx.globalAlpha = 1;
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, W, H);

  ctx.font = `600 ${fontPx}px "Courier New", monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  if (t > CONFIG.photoAt) {

    for (const d of drones) {

      let p = (t - CONFIG.photoAt - d.delay) / d.dur;

      if (p <= 0) continue;

      p = Math.min(p, 1);

      const e = 1 - Math.pow(1 - p, 3);

      const sway = (1 - e) * Math.sin(t * 2 + d.ph) * 10;

      let x = d.x0 + (d.px - d.x0) * e + sway;
      let y = d.y0 + (d.py - d.y0) * e;

      if (p < 0.8) {

        ctx.globalAlpha = 0.22;
        ctx.fillStyle = '#ffe2b0';

        ctx.beginPath();
        ctx.arc(x, y, fontPx * 0.7, 0, 6.2832);
        ctx.fill();

        ctx.globalAlpha = 1;

        ctx.beginPath();
        ctx.arc(x, y, fontPx * 0.22, 0, 6.2832);
        ctx.fill();

      } else {

        const m = (p - 0.8) / 0.2;

        if (CONFIG.float !== false && p >= 1) {
          x += Math.sin(t * 1.3 + d.ph) * fontPx * 0.12;
          y += Math.cos(t * 1.1 + d.ph) * fontPx * 0.12;
        }

        ctx.fillStyle = m < 1
          ? `rgb(${(255 + (d.r - 255) * m) | 0},${(226 + (d.g - 226) * m) | 0},${(176 + (d.b - 176) * m) | 0})`
          : d.col;

        ctx.fillText(d.chr, x, y);
      }
    }

    ctx.globalAlpha = 1;
  }

  if (!textCleared && t > CONFIG.photoAt - 0.6) {
    $('note').classList.remove('on');
    textCleared = true;
  }

  while (
    noteIdx < CONFIG.notes.length &&
    t > CONFIG.notes[noteIdx].at
  ) {
    const n = CONFIG.notes[noteIdx++];

    showNote(n.text, !!n.final);
  }

  requestAnimationFrame(frame);
}

// ---------- Start ----------

let started = false;

async function openEnvelope() {
  if (started) return;

  started = true;

  // Music starts immediately on envelope click
  startMusic();

  try {
    let img;

    if (location.protocol === 'file:') {
      img = await loadImage(await pickFile());
    } else {
      try {
        img = await loadImage(CONFIG.photo);
      } catch {
        img = await loadImage(await pickFile());
      }
    }

    photo = img;

    build(img);

    $('front').classList.add('opening');
    $('env').classList.add('open');

    setTimeout(() => {
      $('front').classList.add('hide');
    }, 2200);

    setTimeout(() => {

      document.documentElement.requestFullscreen?.().catch(() => {});

      $('stage').classList.add('show');

      t0 = performance.now();

      requestAnimationFrame(frame);

    }, 3200);

  } catch (e) {

    started = false;
    stopMusic();

    if (e.message !== 'No photo selected') {
      alert('Something went wrong: ' + e.message);
    }
  }
}

$('env').addEventListener('click', openEnvelope);

$('env').addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    openEnvelope();
  }
});
