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

if (renderer) {
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  /* Studio environment for reflections (no HDR download) */
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = new THREE.Scene();
  const room = new THREE.Mesh(new THREE.BoxGeometry(20, 20, 20), new THREE.MeshBasicMaterial({ color: 0x1a1a1a, side: THREE.BackSide }));
  env.add(room);
  const panel = (w, h, color, intensity, pos, look) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), side: THREE.DoubleSide }));
    m.position.set(...pos); m.lookAt(...look); env.add(m);
  };
  panel(14, 3, 0xffffff, 3.2, [0, 9, 2], [0, 0, 0]);       // top softbox
  panel(3, 12, 0xffffff, 2.4, [-9, 1, 3], [0, 0, 0]);      // left strip
  panel(3, 12, 0xffffff, 1.6, [9, 0, 4], [0, 0, 0]);       // right strip
  panel(10, 4, 0xff4a1c, 1.4, [0, -6, -6], [0, 0, 0]);     // brand-coloured bounce
  scene.environment = pmrem.fromScene(env, 0.04).texture;
  pmrem.dispose();

  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(-3, 4, 5);
  scene.add(key, new THREE.AmbientLight(0xffffff, 0.25));

  /* ---- can geometry (radius ~0.66, height ~2.46) ---- */
  const R = 0.66;
  const metal = new THREE.MeshStandardMaterial({ color: 0xd4d4d8, metalness: 1, roughness: 0.22, side: THREE.DoubleSide });

  labelCanvas = document.createElement('canvas');
  labelCanvas.width = 2048; labelCanvas.height = 1024;
  labelCtx = labelCanvas.getContext('2d');
  labelTex = new THREE.CanvasTexture(labelCanvas);
  labelTex.colorSpace = THREE.SRGBColorSpace;
  labelTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  labelMat = new THREE.MeshPhysicalMaterial({
    map: labelTex,
    color: new THREE.Color(CONFIG.flavors[0].color),
    metalness: 0.25,
    roughness: 0.32,
    clearcoat: 1,
    clearcoatRoughness: 0.18,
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
}

/* label artwork: drawn white/black, tinted by material colour → smooth colour tweens */
function drawLabel(flavorName) {
  if (!labelCtx) return;
  const c = labelCtx, W = 2048, H = 1024;
  c.fillStyle = '#fff'; c.fillRect(0, 0, W, H);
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
    window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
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

let vw = 0, vh = 0, mobile = false;
function resize() {
  vw = window.innerWidth; vh = window.innerHeight;
  mobile = vw / vh < 0.85 || vw < 820;
  if (!renderer) return;
  const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.75 : 2);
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

let last = performance.now(), time = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  time += dt;

  pSmooth += (pTarget - pSmooth) * (reduceMotion ? 1 : Math.min(1, dt * 5));
  mouse.sx += (mouse.x - mouse.sx) * Math.min(1, dt * 3);
  mouse.sy += (mouse.y - mouse.sy) * Math.min(1, dt * 3);

  const P = poses(mobile);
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

  if (renderer) renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

if (renderer) {
  requestAnimationFrame((n) => { last = n; frame(n); requestAnimationFrame(() => canvas.classList.add('is-ready')); });
} else {
  canvas.remove();
}

ScrollTrigger.refresh();
