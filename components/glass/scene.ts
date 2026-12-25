// The glass cube: one fixed WebGL canvas, one cube that travels between the anchors on the page
// ([data-glass="hero" | "how" | "contact"]) and changes what it holds at each one.
//
// The glass is two passes. Back faces draw what is behind the cube (the hero name, the light) bent and
// split into colours, so the cube is clearly see-through. Front faces add a fresnel edge and a highlight.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

type Mode = "hero" | "how" | "skills" | "contact";

const N = 160;

const backVert = /* glsl */ `
  varying vec3 vN;
  void main() {
    vN = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;

// p is the fragment in CSS pixels from the top left of the viewport. The backdrop texture covers the
// hero; below it the page colour is used.
const backFrag = /* glsl */ `
  uniform sampler2D uTex;
  uniform vec2 uView;
  uniform float uDpr;
  uniform float uOffset;
  uniform float uHeroH;
  uniform vec3 uBg;
  uniform float uStrength;
  uniform float uLift;
  varying vec3 vN;
  uniform vec3 uTint;
  vec3 at(vec2 p) {
    float ty = (p.y + uOffset) / uHeroH;
    return texture2D(uTex, vec2(p.x / uView.x, 1.0 - clamp(ty, 0.0, 1.0))).rgb;
  }
  void main() {
    vec2 p = vec2(gl_FragCoord.x, uView.y * uDpr - gl_FragCoord.y) / uDpr;
    float ty = (p.y + uOffset) / uHeroH;
    // Over the hero the cube bends the name behind it. Elsewhere the page shows through a light tint.
    if (ty < 0.0 || ty > 1.0) {
      gl_FragColor = vec4(uTint, 0.02);
    } else {
      vec2 o = vec2(-vN.x, vN.y) * uStrength;
      vec3 c = vec3(at(p + o).r, at(p + o * 1.07).g, at(p + o * 1.14).b);
      gl_FragColor = vec4(c * uLift + vec3(0.012, 0.02, 0.03), 1.0);
    }
    #include <colorspace_fragment>
  }`;

const frontVert = /* glsl */ `
  varying vec3 vN;
  void main() {
    vN = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;

const frontFrag = /* glsl */ `
  uniform vec3 uRim;
  uniform float uFres;
  varying vec3 vN;
  void main() {
    vec3 n = normalize(vN);
    float f = pow(1.0 - abs(n.z), uFres);
    vec3 l = normalize(vec3(-0.45, 0.75, 0.55));
    float spec = pow(max(dot(n, normalize(l + vec3(0.0, 0.0, 1.0))), 0.0), 160.0);
    gl_FragColor = vec4(uRim * f + vec3(spec) * 0.45, clamp(0.04 + f * 0.95 + spec * 0.4, 0.0, 1.0));
    #include <colorspace_fragment>
  }`;

function cssVar(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

// Draws the hero as the cube sees it: the background, the light behind Ahmed and the cube, and the two
// lines of the name at the positions the page laid them out.
function drawBackdrop(hero: HTMLElement, dpr: number) {
  const r = hero.getBoundingClientRect();
  const W = Math.round(r.width), H = Math.round(r.height);
  const c = document.createElement("canvas");
  c.width = W * dpr;
  c.height = H * dpr;
  const g = c.getContext("2d")!;
  g.scale(dpr, dpr);
  const dark = document.documentElement.dataset.theme !== "light";

  const bg = g.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, cssVar("--ink"));
  bg.addColorStop(1, cssVar("--ink-deep"));
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);

  for (const el of hero.querySelectorAll<HTMLElement>("[data-name-line]")) {
    const lr = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    g.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    g.letterSpacing = cs.letterSpacing === "normal" ? "0px" : cs.letterSpacing;
    g.fillStyle = cs.color;
    const m = g.measureText(el.textContent ?? "");
    const asc = m.fontBoundingBoxAscent, desc = m.fontBoundingBoxDescent;
    const inner = el.firstElementChild?.getBoundingClientRect() ?? lr;
    const baseline = inner.top - r.top + (inner.height - (asc + desc)) / 2 + asc;
    g.fillText(el.textContent ?? "", inner.left - r.left, baseline);
  }

  // Same lights as the CSS of the hero.
  const rim = cssVar("--rim").split(/\s+/).join(",");
  const glow = (x: number, y: number, rad: number, a: number) => {
    const rg = g.createRadialGradient(x, y, 0, x, y, rad);
    rg.addColorStop(0, `rgba(${rim},${a})`);
    rg.addColorStop(1, `rgba(${rim},0)`);
    g.fillStyle = rg;
    g.fillRect(0, 0, W, H);
  };
  for (const el of hero.querySelectorAll<HTMLElement>("[data-light]")) {
    const lr = el.getBoundingClientRect();
    const [a, b] = (el.dataset.light ?? "0.13,0.85").split(",").map(Number);
    if (dark) g.globalCompositeOperation = "lighter";
    glow(lr.left - r.left + lr.width / 2, lr.top - r.top + lr.height / 2, lr.width / 2, dark ? a : b);
    g.globalCompositeOperation = "source-over";
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return { tex, top: r.top + window.scrollY, height: H };
}

// Where each point wants to be, for each anchor.
function target(mode: Mode, i: number, t: number, s: number, seed: number[]) {
  const r = s * 0.36;
  if (mode === "hero") {
    // Three loops of data passing through, one per state colour.
    const k = i % 3;
    const u = (seed[i] + t * 0.05 * (1 + k * 0.25)) % 1;
    const a = u * Math.PI * 2 + k * 2.1;
    return [Math.cos(a) * r, Math.sin(a * 2) * r * 0.45 + (k - 1) * r * 0.42, Math.sin(a) * r * 0.8];
  }
  if (mode === "how") {
    // The box opens into four groups, one per rule.
    const k = i % 4;
    const corner = [
      [-1, 1, 1],
      [1, 1, -1],
      [-1, -1, -1],
      [1, -1, 1],
    ][k];
    const a = seed[i] * Math.PI * 2 + t * 0.6;
    const rr = r * 0.22 * (0.5 + ((seed[i] * 7) % 1) * 0.5);
    return [corner[0] * r * 0.55 + Math.cos(a) * rr, corner[1] * r * 0.55 + Math.sin(a) * rr, corner[2] * r * 0.55 + Math.sin(a * 1.3) * rr];
  }
  if (mode === "skills") {
    // Four flat layers stacked inside the box, like the slabs below it.
    const k = i % 4;
    const a = seed[i] * Math.PI * 2 + t * 0.35 * (k % 2 ? 1 : -1);
    const rr = r * (0.35 + ((seed[i] * 13) % 1) * 0.5);
    return [Math.cos(a) * rr, (1.5 - k) * r * 0.42, Math.sin(a) * rr];
  }
  // Contact: everything settles into one checked core.
  const phi = Math.acos(1 - (2 * (i + 0.5)) / N);
  const th = Math.PI * (1 + Math.sqrt(5)) * i + t * 0.25;
  const rr = r * 0.48;
  return [Math.cos(th) * Math.sin(phi) * rr, Math.cos(phi) * rr, Math.sin(th) * Math.sin(phi) * rr];
}

export function start(canvas: HTMLCanvasElement): () => void {
  const dpr = Math.min(window.devicePixelRatio, 2);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -4000, 4000);
  cam.position.z = 2000;

  const uniforms = {
    uTex: { value: null as THREE.Texture | null },
    uView: { value: new THREE.Vector2(1, 1) },
    uDpr: { value: dpr },
    uOffset: { value: 0 },
    uHeroH: { value: 1 },
    uBg: { value: new THREE.Color() },
    uStrength: { value: 40 },
    uLift: { value: 1.3 },
    uTint: { value: new THREE.Color(0xd6eeff) },
  };
  const back = new THREE.ShaderMaterial({ side: THREE.BackSide, transparent: true, uniforms, vertexShader: backVert, fragmentShader: backFrag });
  // A soft fresnel over the hero, where the backdrop fills the faces; a sharp one elsewhere, so the
  // cube stays clear over plain page colour instead of turning into a grey box.
  const rim = { uRim: { value: new THREE.Color() }, uFres: { value: 1.6 } };
  const front = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: rim, vertexShader: frontVert, fragmentShader: frontFrag });

  // Unit cube, scaled to the anchor's size each frame.
  const geo = new RoundedBoxGeometry(1, 1, 1, 8, 0.1);
  const cube = new THREE.Group();
  const backMesh = new THREE.Mesh(geo, back);
  backMesh.renderOrder = 0;
  const frontMesh = new THREE.Mesh(geo, front);
  frontMesh.renderOrder = 2;

  const pos = new Float32Array(N * 3);
  const col = new Float32Array(N * 3);
  const seed = Array.from({ length: N }, () => Math.random());
  const pg = new THREE.BufferGeometry();
  pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  pg.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const pm = new THREE.PointsMaterial({ size: 3, vertexColors: true, sizeAttenuation: false, toneMapped: false });
  const points = new THREE.Points(pg, pm);
  points.renderOrder = 1;
  // Points live in unit space too, inside a group that is not scaled, so their size stays in pixels.
  const inner = new THREE.Group();
  inner.add(points);
  cube.add(backMesh, frontMesh);
  scene.add(cube, inner);

  let colours: THREE.Color[] = [];
  let rimBase = new THREE.Color();
  const mint = new THREE.Color();
  let backdrop: ReturnType<typeof drawBackdrop> | null = null;
  const hero = document.querySelector<HTMLElement>("[data-glass-hero]");

  const theme = () => {
    const dark = document.documentElement.dataset.theme !== "light";
    colours = ["--verified", "--uncertain", "--human", "--muted"].map((v) => new THREE.Color(cssVar(v)));
    mint.copy(colours[0]);
    rimBase = new THREE.Color(dark ? 0xd6eeff : 0x6f8aa0);
    uniforms.uBg.value.set(cssVar("--ink"));
    uniforms.uLift.value = dark ? 1.3 : 1.03;
    uniforms.uTint.value.set(dark ? 0xd6eeff : 0x8fb4cc);
    backdrop?.tex.dispose();
    backdrop = hero ? drawBackdrop(hero, dpr) : null;
    uniforms.uTex.value = backdrop?.tex ?? null;
    uniforms.uHeroH.value = backdrop?.height ?? 1;
  };

  let W = 0, H = 0;
  const resize = () => {
    W = window.innerWidth;
    H = window.innerHeight;
    renderer.setSize(W, H, false);
    cam.left = -W / 2;
    cam.right = W / 2;
    cam.top = H / 2;
    cam.bottom = -H / 2;
    cam.updateProjectionMatrix();
    uniforms.uView.value.set(W, H);
    theme();
  };

  const anchors = () => [...document.querySelectorAll<HTMLElement>("[data-glass]:not(html)")];
  let list = anchors();
  let mx = 0, my = 0;
  const onMove = (e: PointerEvent) => {
    mx = e.clientX / W - 0.5;
    my = e.clientY / H - 0.5;
  };
  let verify = 0;
  const onVerify = () => (verify = 1);

  // Current state, eased toward the active anchor.
  const cur = { x: 0, y: 0, s: 0, ready: false };
  let mode: Mode = "hero";
  const t0 = performance.now();
  let raf = 0;
  let visible = true;

  const pick = () => {
    let best: HTMLElement | null = null, area = 0;
    for (const el of list) {
      const r = el.getBoundingClientRect();
      const h = Math.max(0, Math.min(r.bottom, H) - Math.max(r.top, 0));
      const w = Math.max(0, Math.min(r.right, W) - Math.max(r.left, 0));
      if (h * w > area) {
        area = h * w;
        best = el;
      }
    }
    return best;
  };

  const frame = () => {
    raf = requestAnimationFrame(frame);
    if (!visible) return;
    const el = pick();
    if (!el) {
      renderer.clear();
      cur.ready = false;
      return;
    }
    const r = el.getBoundingClientRect();
    const tx = r.left + r.width / 2, ty = r.top + r.height / 2, ts = Math.min(r.width, r.height);
    const next = el.dataset.glass as Mode;
    if (!cur.ready) Object.assign(cur, { x: tx, y: ty, s: ts, ready: true });
    // Follow the anchor exactly while it scrolls; ease only the size and a change of anchor.
    const k = next === mode ? 0.35 : 0.12;
    cur.x += (tx - cur.x) * k;
    cur.y += (ty - cur.y) * k;
    cur.s += (ts - cur.s) * 0.12;
    mode = next;

    const t = (performance.now() - t0) / 1000;
    const s = cur.s;
    cube.position.set(cur.x - W / 2, H / 2 - cur.y, 0);
    inner.position.copy(cube.position);
    cube.scale.setScalar(s * (1 + verify * 0.05));
    const scroll = window.scrollY;
    cube.rotation.set(0.52 + my * 0.2 + scroll * 0.0004, 0.72 + t * 0.12 + mx * 0.3, 0.1);
    inner.rotation.copy(cube.rotation);
    uniforms.uStrength.value = s * 0.16;
    uniforms.uOffset.value = backdrop ? scroll - backdrop.top : 0;

    rim.uRim.value.copy(rimBase).lerp(mint, verify);
    rim.uFres.value += ((mode === "hero" ? 1.6 : 5.5) - rim.uFres.value) * 0.1;
    verify = Math.max(0, verify - 0.008);

    const step = 0.06;
    for (let i = 0; i < N; i++) {
      const [x, y, z] = target(mode, i, t, s, seed);
      pos[i * 3] += (x - pos[i * 3]) * step;
      pos[i * 3 + 1] += (y - pos[i * 3 + 1]) * step;
      pos[i * 3 + 2] += (z - pos[i * 3 + 2]) * step;
      const c = mode === "contact" ? colours[0] : colours[mode === "how" || mode === "skills" ? i % 4 : i % 3];
      col[i * 3] += (c.r - col[i * 3]) * step;
      col[i * 3 + 1] += (c.g - col[i * 3 + 1]) * step;
      col[i * 3 + 2] += (c.b - col[i * 3 + 2]) * step;
    }
    pg.attributes.position.needsUpdate = true;
    pg.attributes.color.needsUpdate = true;
    pm.size = s > 200 ? 3 : 2.4;
    renderer.render(scene, cam);
  };

  const onVis = () => (visible = !document.hidden);
  const mo = new MutationObserver(() => theme());
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const onResize = () => {
    list = anchors();
    resize();
  };

  resize();
  window.addEventListener("resize", onResize);
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("glass:verify", onVerify);
  document.addEventListener("visibilitychange", onVis);
  document.fonts?.ready.then(() => theme());
  frame();
  document.documentElement.dataset.cube = "live";

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("glass:verify", onVerify);
    document.removeEventListener("visibilitychange", onVis);
    mo.disconnect();
    backdrop?.tex.dispose();
    geo.dispose();
    pg.dispose();
    back.dispose();
    front.dispose();
    pm.dispose();
    renderer.dispose();
    delete document.documentElement.dataset.cube;
  };
}
