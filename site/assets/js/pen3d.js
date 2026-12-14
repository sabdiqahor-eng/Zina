/* So'zdon — the 3D ballpoint pen that hovers over the active grid cell.
   Loads three.js r160 as an ES module from jsDelivr. It is decoration: the
   exercise works the same with no WebGL, and the canvas never takes input. */
import {
  WebGLRenderer, Scene, OrthographicCamera, Group, Mesh, CylinderGeometry,
  SphereGeometry, BoxGeometry, CircleGeometry, MeshStandardMaterial, MeshBasicMaterial,
  HemisphereLight, DirectionalLight, CanvasTexture, SRGBColorSpace
} from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js";

const gsap = window.gsap;
const host = document.querySelector("[data-pen-host]");
const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

function supportsWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch (e) { return false; }
}

if (host && gsap && supportsWebGL()) start();

function start() {
  const canvas = document.createElement("canvas");
  canvas.className = "pen-canvas";
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.opacity = "0";
  host.appendChild(canvas);

  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new Scene();
  const camera = new OrthographicCamera(0, 1, 0, -1, -2000, 2000);
  camera.position.z = 1000;

  scene.add(new HemisphereLight(0xffffff, 0xc9dbef, 2.2));
  const sun = new DirectionalLight(0xffffff, 2.4);
  sun.position.set(-300, 500, 800);
  scene.add(sun);

  /* ---- the pen, built along +Y with the ball tip at the origin ---- */
  const ink = new MeshStandardMaterial({ color: 0x1f3a93, roughness: 0.45 });
  const clear = new MeshStandardMaterial({ color: 0xcfe0f5, roughness: 0.2, transparent: true, opacity: 0.82, depthWrite: false });
  const metal = new MeshStandardMaterial({ color: 0xb8bcc4, roughness: 0.25, metalness: 0.85 });
  const dark = new MeshStandardMaterial({ color: 0x27304a, roughness: 0.4 });

  function part(geo, mat, y) { const m = new Mesh(geo, mat); m.position.y = y; return m; }
  const pen = new Group();
  pen.add(part(new SphereGeometry(1.3, 12, 8), dark, 0.6));
  pen.add(part(new CylinderGeometry(3, 0.9, 10, 20), metal, 5.5));
  pen.add(part(new CylinderGeometry(6, 3, 15, 6), clear, 18));
  pen.add(part(new CylinderGeometry(1.9, 1.9, 96, 10), ink, 66));
  pen.add(part(new CylinderGeometry(6.6, 6.6, 92, 6), clear, 71.5));
  const cap = part(new CylinderGeometry(7.2, 7.2, 34, 24), ink, 128);
  pen.add(cap);
  pen.add(part(new CylinderGeometry(4, 7.2, 5, 24), ink, 147.5));
  const clip = new Mesh(new BoxGeometry(2.4, 30, 3), ink);
  clip.position.set(0, 126, 8);
  pen.add(clip);
  clear.renderOrder = 2;

  // Lean the top up and to the right, over the empty paper, and a little toward the viewer.
  const lean = new Group();
  lean.rotation.set(0.95, 0, -0.62);
  lean.add(pen);

  // A soft contact shadow under the tip: stays flat on the paper.
  const sc = document.createElement("canvas");
  sc.width = sc.height = 64;
  const g = sc.getContext("2d");
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, "rgba(39,48,74,.35)");
  grd.addColorStop(1, "rgba(39,48,74,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  const shTex = new CanvasTexture(sc);
  shTex.colorSpace = SRGBColorSpace;
  const shadow = new Mesh(new CircleGeometry(1, 24), new MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false }));
  shadow.position.z = -500;

  const rig = new Group(); // rig.position = tip position on the page
  rig.add(lean);
  scene.add(shadow, rig);

  let w = 1, h = 1, unit = 1;
  function resize() {
    const r = host.getBoundingClientRect();
    w = Math.max(1, r.width); h = Math.max(1, r.height);
    renderer.setSize(w, h, false);
    camera.right = w; camera.bottom = -h;
    camera.updateProjectionMatrix();
    unit = Math.max(0.75, Math.min(1.25, w / 760));
    lean.scale.setScalar(unit);
    shadow.scale.setScalar(16 * unit);
    if (current) place(current, false);
    draw();
  }

  /* ---- render only while something moves and the host is on screen ---- */
  let visible = true, busy = 0, dirty = true;
  function draw() { dirty = true; }
  gsap.ticker.add(() => {
    if (visible && (busy > 0 || dirty)) renderer.render(scene, camera);
    dirty = false;
  });
  function anim(target, vars) {
    busy++;
    return gsap.to(target, Object.assign({}, vars, {
      onComplete() { busy--; dirty = true; },
      onInterrupt() { busy--; dirty = true; }
    }));
  }

  let current = null, lifted = false;
  function tipFor(el) {
    const a = host.getBoundingClientRect(), b = el.getBoundingClientRect();
    return { x: b.left - a.left + b.width * 0.5, y: -(b.top - a.top + b.height * 0.78) };
  }
  function place(el, animate) {
    current = el;
    const p = tipFor(el);
    const d = animate && !still ? 0.26 : 0;
    gsap.killTweensOf(rig.position);
    gsap.killTweensOf(shadow.position);
    if (!d) {
      rig.position.set(p.x, p.y, 0);
      shadow.position.set(p.x + 4, p.y - 3, -500);
      draw();
      return;
    }
    anim(rig.position, { x: p.x, y: p.y, z: 0, duration: d, ease: "power3.out" });
    anim(shadow.position, { x: p.x + 4, y: p.y - 3, duration: d, ease: "power3.out" });
    // A small writing wiggle so the move reads as handwriting, not a slide.
    anim(pen.rotation, { keyframes: [{ z: 0.06, duration: d * 0.45 }, { z: 0, duration: d * 0.55 }], ease: "sine.inOut" });
  }

  let shown = false;
  const api = {
    to(el, state) {
      if (!el) return;
      if (!shown) {
        shown = true;
        // The pen arrives by dropping onto the first cell, after the page has settled.
        place(el, false);
        if (still) { canvas.style.opacity = "1"; return; }
        rig.position.y += 36 * unit;
        anim(canvas, { opacity: 1, duration: 0.3, delay: 0.45 });
        anim(rig.position, { y: rig.position.y - 36 * unit, duration: 0.5, delay: 0.45, ease: "back.out(1.6)" });
        return;
      }
      if (state === "wrong") {
        if (still) return;
        anim(pen.rotation, { keyframes: [{ z: -0.09, duration: 0.06 }, { z: 0.09, duration: 0.08 }, { z: 0, duration: 0.08 }], ease: "sine.inOut" });
        return;
      }
      if (state === "done") {
        lifted = true;
        place(el, false);
        if (still) { canvas.style.opacity = "0"; return; }
        anim(rig.position, { y: rig.position.y + 70 * unit, x: rig.position.x + 30 * unit, duration: 0.45, ease: "power2.inOut" });
        anim(shadow.scale, { x: 26 * unit, y: 26 * unit, duration: 0.45 });
        anim(canvas, { opacity: 0, duration: 0.3, delay: 0.25 });
        return;
      }
      if (lifted) {
        lifted = false;
        gsap.killTweensOf(canvas);
        canvas.style.opacity = "1";
        shadow.scale.setScalar(16 * unit);
      }
      place(el, current !== null);
    }
  };

  // Gentle idle bob: the pen breathes, never travels. It keeps rendering on while visible.
  if (!still) {
    busy++;
    gsap.to(pen.position, { y: 4, duration: 1.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
  }
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; dirty = true; }).observe(host);

  new ResizeObserver(resize).observe(host);
  resize();

  window.SZPen = api;
  document.dispatchEvent(new CustomEvent("sz:pen-ready"));
}
