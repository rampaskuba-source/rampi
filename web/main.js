import * as THREE from './vendor/three.module.min.js';

/* ============================================================
   CONFIG – přejmenuj značku / produkt / příchutě tady
   ============================================================ */
const CONFIG = {
  brand: 'VLNA',
  product: 'PERLIVÁ LIMONÁDA',
  volume: '330 ML',
  flavors: [
    { name: 'Originál', color: '#f3ede3', desc: 'Citron, zázvor a kapka soli. Čistá klasika, co nikdy neomrzí.' },
    { name: 'Malina',   color: '#ff2e63', desc: 'Lesní malina s kapkou bazalky. Kyselá, šťavnatá, nebezpečně pitelná.' },
    { name: 'Limetka',  color: '#a6f04c', desc: 'Limetka a máta. Ledová svěžest, která probudí i v pondělí ráno.' },
    { name: 'Borůvka',  color: '#5b7cff', desc: 'Borůvka s levandulí. Tmavá, jemná a překvapivě hluboká.' },
  ],
};

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const { gsap, ScrollTrigger } = window;
gsap.registerPlugin(ScrollTrigger);

/* ---------- smooth scroll (Lenis) synced with ScrollTrigger ---------- */
let lenis = null;
if (!reduceMotion && window.Lenis) {
  lenis = new window.Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.9,
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const el = document.querySelector(a.getAttribute('href'));
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { duration: 1.8 });
    });
  });
}

/* ---------- brand text + fit giant hero name ---------- */
document.querySelectorAll('[data-brand]').forEach((el) => {
  el.textContent = CONFIG.brand;
  if (el.hasAttribute('aria-label')) el.setAttribute('aria-label', CONFIG.brand);
});
document.title = `${CONFIG.brand} – ${CONFIG.product.toLowerCase().replace(/^./, (c) => c.toUpperCase())}`;

const heroName = document.querySelector('.hero__name');
function fitHeroName() {
  heroName.style.fontSize = '100px';
  const w = heroName.scrollWidth;
  const target = window.innerWidth * (window.innerWidth < 820 ? 0.96 : 0.92);
  // keep the letters between the nav and the tagline row
  const foot = document.querySelector('.hero__foot').offsetHeight;
  const top = 84, bottom = foot + 56;
  const avail = window.innerHeight - top - bottom;
  const size = Math.min((100 * target) / w, avail / 0.8);
  heroName.style.fontSize = `${size}px`;
  heroName.style.top = `${top + avail / 2}px`;
}
fitHeroName();
document.fonts?.ready.then(() => { fitHeroName(); ScrollTrigger.refresh(); });

/* ============================================================
   THREE – scene, procedural can
   ============================================================ */
const canvas = document.getElementById('stage');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
} catch (e) {
  renderer = null;
}

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
camera.position.set(0, 0, 10);

const group = new THREE.Group();   // scroll-driven pose
const spinner = new THREE.Group(); // idle spin + flavor spin
group.add(spinner);
scene.add(group);

let labelMat, labelCanvas, labelCtx, labelTex;
let bubbles = null, bubbleData = [];

if (renderer) {
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;

  /* Studio environment for reflections (no HDR download) */
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = new THREE.Scene();
  const room = new THREE.Mesh(new THREE.BoxGeometry(24, 24, 24), new THREE.MeshBasicMaterial({ color: 0x101012, side: THREE.BackSide }));
  env.add(room);
  const panel = (w, h, color, intensity, pos, look) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), side: THREE.DoubleSide }));
    m.position.set(...pos); m.lookAt(...look); env.add(m);
  };
  panel(16, 3, 0xffffff, 4.0, [0, 10, 2], [0, 0, 0]);      // top softbox
  panel(2.2, 14, 0xffffff, 3.2, [-9, 1, 4], [0, 0, 0]);    // left strip (crisp highlight)
  panel(1.2, 14, 0xffffff, 2.2, [9, 0, 3], [0, 0, 0]);     // right strip
  panel(1.0, 14, 0xffffff, 2.6, [3, 0, -10], [0, 0, 0]);   // back rim
  panel(12, 5, 0xff4a1c, 1.6, [0, -7, -4], [0, 0, 0]);     // brand-coloured bounce
  panel(6, 6, 0xffd9c9, 0.6, [-6, -4, 8], [0, 0, 0]);      // warm front fill
  scene.environment = pmrem.fromScene(env, 0.035).texture;
  pmrem.dispose();

  const key = new THREE.DirectionalLight(0xffffff, 1.4);
  key.position.set(-3, 4, 5);
  const rim = new THREE.DirectionalLight(0xffffff, 2.6);
  rim.position.set(2.5, 2, -5);
  const rim2 = new THREE.DirectionalLight(0xffb59c, 1.4);
  rim2.position.set(-3, -1, -4);
  scene.add(key, rim, rim2, new THREE.AmbientLight(0xffffff, 0.2));

  /* ---- procedural textures: brushed lids + condensation ---- */
  const brushed = (() => {
    const c = document.createElement('canvas'); c.width = 8; c.height = 512;
    const x = c.getContext('2d');
    for (let y = 0; y < 512; y++) { const v = 90 + Math.random() * 90; x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(0, y, 8, 1); }
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
  })();
  const drops = (() => {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 512;
    const x = c.getContext('2d');
    x.fillStyle = '#000'; x.fillRect(0, 0, 1024, 512);
    let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 900; i++) {
      const px = rnd() * 1024, py = rnd() * 512, r = 1 + rnd() * rnd() * 7;
      const g = x.createRadialGradient(px - r * 0.3, py - r * 0.3, 0, px, py, r);
      g.addColorStop(0, '#fff'); g.addColorStop(0.7, '#888'); g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g; x.beginPath(); x.ellipse(px, py, r, r * 1.15, 0, 0, Math.PI * 2); x.fill();
    }
    const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; return t;
  })();

  /* ---- can geometry (radius ~0.66, height ~2.46) ---- */
  const R = 0.66;
  const metal = new THREE.MeshStandardMaterial({ color: 0xdadade, metalness: 1, roughness: 0.28, roughnessMap: brushed, side: THREE.DoubleSide });

  labelCanvas = document.createElement('canvas');
  labelCanvas.width = 2048; labelCanvas.height = 1024;
  labelCtx = labelCanvas.getContext('2d');
  labelTex = new THREE.CanvasTexture(labelCanvas);
  labelTex.colorSpace = THREE.SRGBColorSpace;
  labelTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  labelMat = new THREE.MeshPhysicalMaterial({
    map: labelTex,
    color: new THREE.Color(CONFIG.flavors[0].color),
    metalness: 0.35,
    roughness: 0.3,
    clearcoat: 1,
    clearcoatRoughness: 0.12,
    bumpMap: drops,
    bumpScale: 1.2,
    sheen: 0.4,
    sheenColor: new THREE.Color(0xffffff),
  });

  const body = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 2.0, 96, 1, true), labelMat);
  spinner.add(body);

  const lathe = (pts) => new THREE.Mesh(new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), 96), metal);
  spinner.add(lathe([[0, 1.17], [0.5, 1.17], [0.52, 1.21], [0.565, 1.235], [0.575, 1.215], [0.56, 1.17], [0.6, 1.1], [R, 1.03], [R, 1.0]]));
  spinner.add(lathe([[R, -1.0], [R, -1.04], [0.6, -1.13], [0.48, -1.22], [0.38, -1.2], [0.36, -1.14], [0, -1.1]]));

  const tab = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.03, 12, 32), metal);
  tab.scale.set(1, 1.45, 1);
  tab.rotation.x = Math.PI / 2;
  tab.position.set(0, 1.19, 0.16);
  spinner.add(tab);

  spinner.rotation.y = -Math.PI / 2;

  /* ---- rising bubbles around the can ---- */
  const bc = document.createElement('canvas'); bc.width = bc.height = 64;
  const bx = bc.getContext('2d');
  const rg = bx.createRadialGradient(32, 32, 18, 32, 32, 31);
  rg.addColorStop(0, 'rgba(255,255,255,0.06)'); rg.addColorStop(0.75, 'rgba(255,255,255,0.35)'); rg.addColorStop(0.92, 'rgba(255,255,255,0.95)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
  bx.fillStyle = rg; bx.beginPath(); bx.arc(32, 32, 31, 0, Math.PI * 2); bx.fill();
  bx.fillStyle = 'rgba(255,255,255,0.95)'; bx.beginPath(); bx.ellipse(23, 22, 5, 3.5, -0.7, 0, Math.PI * 2); bx.fill();
  const bTex = new THREE.CanvasTexture(bc); bTex.colorSpace = THREE.SRGBColorSpace;

  const N = window.innerWidth < 820 ? 36 : 70;
  const pos = new Float32Array(N * 3), col = new Float32Array(N * 4);
  bubbleData = [];
  for (let i = 0; i < N; i++) {
    const a = Math.random() * Math.PI * 2, r = 0.9 + Math.random() * 1.6;
    bubbleData.push({ a, r, y: -2.2 + Math.random() * 4.6, sp: 0.25 + Math.random() * 0.55, ph: Math.random() * 6.28 });
  }
  const bGeo = new THREE.BufferGeometry();
  bGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  bGeo.setAttribute('color', new THREE.BufferAttribute(col, 4));
  bubbles = new THREE.Points(bGeo, new THREE.PointsMaterial({
    map: bTex, size: 0.16, sizeAttenuation: true, transparent: true, depthWrite: false, vertexColors: true,
  }));
  scene.add(bubbles);
}

function updateBubbles(dt, t) {
  if (!bubbles) return;
  const p = bubbles.geometry.attributes.position.array, c = bubbles.geometry.attributes.color.array;
  bubbleData.forEach((b, i) => {
    b.y += b.sp * dt;
    if (b.y > 2.4) { b.y = -2.2; b.a = Math.random() * Math.PI * 2; }
    const wob = Math.sin(t * 2 + b.ph) * 0.06;
    p[i * 3] = Math.cos(b.a) * b.r + wob;
    p[i * 3 + 1] = b.y;
    p[i * 3 + 2] = Math.sin(b.a) * b.r * 0.6;
    const fade = Math.min(1, (b.y + 2.2) / 0.8, (2.4 - b.y) / 0.8);
    c[i * 4] = c[i * 4 + 1] = c[i * 4 + 2] = 1;
    c[i * 4 + 3] = fade * 0.85;
  });
  bubbles.geometry.attributes.position.needsUpdate = true;
  bubbles.geometry.attributes.color.needsUpdate = true;
}

/* label artwork: drawn white/black, tinted by material colour → smooth colour tweens */
function drawLabel(flavorName) {
  if (!labelCtx) return;
  const c = labelCtx, W = 2048, H = 1024;
  c.fillStyle = '#fff'; c.fillRect(0, 0, W, H);
  // wave motif (tinted by flavour colour)
  c.strokeStyle = 'rgba(0,0,0,0.09)'; c.lineWidth = 10;
  for (let row = 0; row < 14; row++) {
    const y0 = 120 + row * 58;
    c.beginPath();
    for (let x = 0; x <= W; x += 16) c.lineTo(x, y0 + Math.sin((x / W) * Math.PI * 8 + row * 0.6) * 18);
    c.stroke();
  }
  // bubble dots
  c.fillStyle = 'rgba(0,0,0,0.12)';
  let s = 3; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 70; i++) { c.beginPath(); c.arc(rnd() * W, 110 + rnd() * (H - 220), 4 + rnd() * 14, 0, Math.PI * 2); c.fill(); }
  c.fillStyle = '#0d0d0d';
  c.fillRect(0, 0, W, 34); c.fillRect(0, H - 34, W, 34);
  c.fillRect(0, 70, W, 8); c.fillRect(0, H - 78, W, 8);

  const panelAt = (cx) => {
    // giant vertical brand name
    c.save();
    c.translate(cx, H / 2);
    c.rotate(-Math.PI / 2);
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = '400 400px Anton, Impact, sans-serif';
    const w = c.measureText(CONFIG.brand).width;
    const s = Math.min(1, (H - 220) / w);
    c.scale(s, s);
    c.fillText(CONFIG.brand, 0, 14);
    c.restore();

    // side info column
    c.save();
    c.translate(cx + 300, H / 2);
    c.rotate(-Math.PI / 2);
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = '700 54px "Space Grotesk", sans-serif';
    c.fillText(flavorName.toUpperCase(), 0, -40);
    c.font = '500 34px "Space Grotesk", sans-serif';
    c.fillText(`${CONFIG.product} · ${CONFIG.volume}`, 0, 30);
    c.restore();

    c.beginPath(); c.arc(cx - 300, H / 2, 46, 0, Math.PI * 2); c.fill();
  };
  panelAt(W * 0.25);
  panelAt(W * 0.75);
  if (labelTex) labelTex.needsUpdate = true;
}
drawLabel(CONFIG.flavors[0].name);
document.fonts?.ready.then(() => drawLabel(CONFIG.flavors[state().flavor].name));

/* ============================================================
   SCROLL CHOREOGRAPHY
   ============================================================ */
const sections = [...document.querySelectorAll('main > .sec')];
const seg = new Array(sections.length).fill(0); // progress of each transition
let pTarget = 0, pSmooth = 0;

// poses per section; x/y in fractions of visible half-width/half-height at z=0
function poses(mobile) {
  return mobile
    ? [
        { x: 0,     y: 0.02, z: 0,    rx: 0.12, rz: -0.14, s: 0.86 },
        { x: 0.12,  y: 0.46, z: 0.4,  rx: 0.25, rz: 0.38,  s: 0.62 },
        { x: 0,     y: 0.36, z: 0.6,  rx: 0.10, rz: -0.12, s: 0.7 },
        { x: 0.5,   y: 0.62, z: -1.5, rx: 0.40, rz: 0.75,  s: 0.42 },
        { x: 0,     y: 0.5,  z: 0.2,  rx: 0.28, rz: -0.22, s: 0.56 },
      ]
    : [
        { x: 0,     y: 0.02, z: 0,    rx: 0.12, rz: -0.14, s: 1.0 },
        { x: 0.5,   y: 0.0,  z: 1.2,  rx: 0.22, rz: 0.36,  s: 1.0 },
        { x: -0.45, y: 0.0,  z: 1.6,  rx: 0.08, rz: -0.12, s: 1.06 },
        { x: 0.78,  y: 0.55, z: -2,   rx: 0.45, rz: 0.8,   s: 0.7 },
        { x: 0,     y: 0.46, z: 0.4,  rx: 0.3,  rz: -0.22, s: 0.52 },
      ];
}

sections.forEach((sec, i) => {
  if (i === 0) return;
  ScrollTrigger.create({
    trigger: sec,
    start: 'top bottom',
    end: 'top top',
    onUpdate: (self) => { seg[i] = self.progress; pTarget = seg.reduce((a, b) => a + b, 0); },
    onRefresh: (self) => { seg[i] = self.progress; pTarget = seg.reduce((a, b) => a + b, 0); },
  });
});

/* background / foreground colour per section */
const root = document.documentElement;
function setColors(sec, instant) {
  gsap.to(root, { '--bg': sec.dataset.bg, '--fg': sec.dataset.fg, duration: instant ? 0 : 0.6, ease: 'power2.out', overwrite: true });
  document.querySelector('meta[name=theme-color]').content = sec.dataset.bg;
}
sections.forEach((sec, i) => {
  ScrollTrigger.create({
    trigger: sec,
    start: 'top 55%',
    end: 'bottom 55%',
    onToggle: (self) => { if (self.isActive) setColors(sec); },
  });
});

/* hero parallax: giant name sinks + fades as you leave */
gsap.to(heroName, {
  yPercent: 25, scale: 0.9, opacity: 0.0, ease: 'none',
  scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
});
gsap.from(heroName, { yPercent: 18, opacity: 0, duration: 1.2, ease: 'expo.out', delay: 0.1 });

/* text reveals */
if (!reduceMotion) {
  gsap.utils.toArray('.reveal').forEach((el) => {
    gsap.from(el, { y: 60, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
}

/* ============================================================
   FLAVORS
   ============================================================ */
const flavorSec = document.querySelector('.flavors');
const nameEl = document.querySelector('.flavors__name');
const descEl = document.querySelector('.flavors__desc');
const countEl = document.querySelector('.flavors__count span');
const chipsEl = document.querySelector('.flavors__chips');
const spin = { v: 0 };
let current = 0;
function state() { return { flavor: current }; }

const chips = CONFIG.flavors.map((f, i) => {
  const b = document.createElement('button');
  b.className = 'chip';
  b.type = 'button';
  b.setAttribute('role', 'tab');
  b.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
  b.style.setProperty('--c', f.color);
  b.innerHTML = `<i></i>${f.name}`;
  b.addEventListener('click', () => {
    // scroll to the slice of the sticky section that belongs to this flavour
    const st = flavorTrigger;
    const y = st.start + (st.end - st.start) * ((i + 0.5) / CONFIG.flavors.length);
    if (lenis) lenis.scrollTo(y, { duration: 1.2 });
    else window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
    setFlavor(i);
  });
  chipsEl.appendChild(b);
  return b;
});
document.querySelector('.flavors__count').lastChild.textContent = ` / ${String(CONFIG.flavors.length).padStart(2, '0')}`;

function setFlavor(i) {
  if (i === current) return;
  const dir = i > current ? 1 : -1;
  current = i;
  const f = CONFIG.flavors[i];
  chips.forEach((c, j) => c.setAttribute('aria-selected', j === i ? 'true' : 'false'));
  flavorSec.style.setProperty('--flavor', f.color);
  countEl.textContent = String(i + 1).padStart(2, '0');

  gsap.timeline()
    .to([nameEl, descEl], { y: -24 * dir, opacity: 0, duration: 0.18, ease: 'power2.in' })
    .add(() => { nameEl.textContent = f.name; descEl.textContent = f.desc; })
    .fromTo([nameEl, descEl], { y: 24 * dir }, { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out', stagger: 0.05 });

  if (labelMat) {
    gsap.to(labelMat.color, { ...hexToRgb(f.color), duration: 0.7, ease: 'power2.inOut' });
    setTimeout(() => drawLabel(f.name), 200);
  }
  gsap.to(spin, { v: spin.v + Math.PI * 2 * dir, duration: reduceMotion ? 0 : 1.1, ease: 'power3.inOut' });
}
function hexToRgb(hex) {
  const c = new THREE.Color(hex);
  return { r: c.r, g: c.g, b: c.b };
}
flavorSec.style.setProperty('--flavor', CONFIG.flavors[0].color);

const flavorTrigger = ScrollTrigger.create({
  trigger: flavorSec,
  start: 'top top',
  end: 'bottom bottom',
  onUpdate: (self) => {
    const i = Math.min(CONFIG.flavors.length - 1, Math.floor(self.progress * CONFIG.flavors.length));
    setFlavor(i);
  },
});

/* ============================================================
   RENDER LOOP
   ============================================================ */
const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
if (window.matchMedia('(pointer: fine)').matches) {
  window.addEventListener('pointermove', (e) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });
}

let vw = 0, vh = 0, mobile = false, P = poses(false);
let maxDpr = 2, dpr = 1;
function resize() {
  vw = window.innerWidth; vh = window.innerHeight;
  mobile = vw / vh < 0.85 || vw < 820;
  P = poses(mobile);
  if (!renderer) return;
  maxDpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.6 : 2);
  dpr = maxDpr;
  renderer.setPixelRatio(dpr);
  renderer.setSize(vw, vh, false);
  camera.aspect = vw / vh;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', () => { resize(); fitHeroName(); });
resize();

const smooth = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;
const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;

let time = 0;
// adaptive resolution: if frames are slow, render fewer pixels (keeps motion smooth)
let ftAcc = 0, ftN = 0, goodStreak = 0;
function adapt(dtMs) {
  ftAcc += dtMs; ftN++;
  if (ftN < 45) return;
  const avg = ftAcc / ftN; ftAcc = 0; ftN = 0;
  if (avg > 21 && dpr > 1) { dpr = Math.max(1, dpr - 0.25); renderer.setPixelRatio(dpr); renderer.setSize(vw, vh, false); goodStreak = 0; }
  else if (avg < 14 && dpr < maxDpr && ++goodStreak > 4) { dpr = Math.min(maxDpr, dpr + 0.25); renderer.setPixelRatio(dpr); renderer.setSize(vw, vh, false); goodStreak = 0; }
}
const white = new THREE.Color(1, 1, 1);

function frame(_t, deltaMs) {
  const dt = Math.min(0.05, deltaMs / 1000);
  time += dt;
  adapt(deltaMs);

  pSmooth += (pTarget - pSmooth) * (reduceMotion ? 1 : Math.min(1, dt * 7));
  mouse.sx += (mouse.x - mouse.sx) * Math.min(1, dt * 3);
  mouse.sy += (mouse.y - mouse.sy) * Math.min(1, dt * 3);

  const i = Math.min(P.length - 2, Math.floor(pSmooth));
  const t = smooth(Math.min(1, Math.max(0, pSmooth - i)));
  const a = P[i], b = P[i + 1];
  const halfW = halfH * camera.aspect;

  const fly = Math.sin(t * Math.PI); // arc between sections
  group.position.set(
    lerp(a.x, b.x, t) * halfW,
    lerp(a.y, b.y, t) * halfH + fly * 0.35 + Math.sin(time * 1.1) * 0.06,
    lerp(a.z, b.z, t) + fly * 0.8,
  );
  group.rotation.set(
    lerp(a.rx, b.rx, t) + mouse.sy * 0.12,
    mouse.sx * 0.25,
    lerp(a.rz, b.rz, t) + fly * 0.25 * (i % 2 ? -1 : 1),
  );
  group.scale.setScalar(lerp(a.s, b.s, t));

  const idle = reduceMotion ? 0 : time * 0.35;
  spinner.rotation.y = -Math.PI / 2 + idle + pSmooth * Math.PI * 1.25 + spin.v;

  if (bubbles) {
    bubbles.position.copy(group.position);
    bubbles.scale.setScalar(group.scale.x);
    bubbles.material.color.copy(labelMat.color).lerp(white, 0.45);
    if (!reduceMotion) updateBubbles(dt, time);
  }

  renderer.render(scene, camera);
}

if (renderer) {
  if (reduceMotion) updateBubbles(0, 0);
  gsap.ticker.add(frame);
  requestAnimationFrame(() => requestAnimationFrame(() => canvas.classList.add('is-ready')));
} else {
  canvas.remove();
}

ScrollTrigger.refresh();
