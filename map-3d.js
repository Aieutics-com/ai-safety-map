// 3D view of the AI Safety Map (30 Dec 2026). Loaded only when a reader opens the 3D tab.
// It draws the same cards and links as the Network, from the same data. three.js 0.180.0 (MIT) sits in vendor/three/.
import * as THREE from './vendor/three/three.module.min.js';
import { OrbitControls } from './vendor/three/OrbitControls.js';

// Hand-checked order round each floor, so linked cards sit near each other. A card added later takes a free place.
const ANGLE = { 'lab-race': 3.1416, 'state-race': 0, 'engine': 0, 'safety-erosion': 0, 'military-ai': .7854, 'labour-shock': 3.1416, 'persuasion': 2.3562, 'resource-draw': 4.7124, 'policy-capture': 5.4978, 'cultural-reliance': 2.968, 'state-adoption': 3.927, 'oversight': 6.1096, 'loss-of-control': 5.0624, 'flash-war': .35, 'mass-casualty-attack': 5.586, 'disempowerment': 3.4916, 'cohesion': 2.4444, 'climate': 4.5388, 'power-concentration': 1.3972, 'misalignment': 4.0152, 'discrimination': 1.9208, 'privacy': .8736, 'copyright': 1.5708 };
const GAP = 5.6, RING = [4, 0, 8, 12.5], RIM = [6, 3.2, 10, 14.6], MID = -1.6, ORANGE = 0xFF5F1F;
const RANK = { weak: 0, contested: 0, moderate: 1, strong: 2 };

export function start({ D, C, N, cross, esc, vb, slows, loops, more }) {
  const $ = i => document.getElementById(i), stage = $('d3stage'), labels = $('d3labels'), side = $('d3side');
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let sel = null, loop = null, minEv = 0, flat = false, on = false, frame = 0;

  // one line per pair of cards, drawn with the best supported of its links
  const by = {};
  cross.forEach(e => { const k = e.from_card + '>' + e.to_card; (by[k] = by[k] || { a: e.from_card, b: e.to_card, es: [] }).es.push(e) });
  const pairs = Object.values(by);
  pairs.forEach(p => { p.best = p.es.reduce((m, e) => RANK[e.confidence] > RANK[m] ? e.confidence : m, p.es[0].confidence); p.brake = p.es.every(slows); p.up = C[p.b].tier < C[p.a].tier });
  const kept = p => p.es.filter(e => RANK[e.confidence] >= minEv), shown = p => RANK[p.best] >= minEv;

  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(38, 1, .1, 300);
  const ren = new THREE.WebGLRenderer({ antialias: true });
  ren.setPixelRatio(Math.min(devicePixelRatio, 2)); stage.prepend(ren.domElement); ren.domElement.setAttribute('aria-hidden', 'true');
  const ctl = new OrbitControls(cam, stage);
  Object.assign(ctl, { enableDamping: true, enablePan: false, minDistance: 14, maxDistance: 110, autoRotateSpeed: .45 });
  stage.style.touchAction = 'pan-y'; // on a phone, a swipe up or down still scrolls the page
  stage.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) e.stopImmediatePropagation() }, { capture: true }); // the wheel scrolls the page; the buttons and a pinch zoom
  const root = new THREE.Group(); scene.add(root);
  const mat = () => new THREE.MeshBasicMaterial(), mInk = mat(), mBg = mat(), mO = mat(); mO.color.set(ORANGE);
  const bg = new THREE.Color(), ink = new THREE.Color(); scene.background = bg;
  const floorY = t => (1.5 - t) * GAP;

  // floors: a rim, and orange dots that fade towards the middle
  const floors = D.tiers.map((name, t) => {
    const r = RIM[t], y = floorY(t), rim = new THREE.Mesh(new THREE.TorusGeometry(r, .045, 6, 120), mInk);
    rim.rotation.x = Math.PI / 2; rim.position.y = y; root.add(rim);
    const pts = []; for (let x = -1.5 * r; x <= 1.5 * r; x += .85) for (let z = -1.5 * r; z <= 1.5 * r; z += .85) { const a = (x + z) * .7071, b = (x - z) * .7071, q = Math.hypot(a, b); if (q < r - .2) pts.push([a, b, .03 + .13 * (q / r) ** 3]) }
    const im = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 10), new THREE.MeshBasicMaterial({ color: ORANGE, side: THREE.DoubleSide }), pts.length);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
    pts.forEach((p, i) => { m.compose(new THREE.Vector3(p[0], y - .02, p[1]), q, new THREE.Vector3(p[2], p[2], p[2])); im.setMatrixAt(i, m) }); im.frustumCulled = false; root.add(im);
    const el = document.createElement('div'); el.className = 'fl'; el.textContent = name; labels.append(el);
    return { el, r, y };
  });

  // cards: blocks whose height is the number of links to other cards
  const cards = D.cards.map((c, i) => {
    const n = cross.filter(e => e.from_card === c.id || e.to_card === c.id).length, r = RING[c.tier] ?? 12.5, h = .25 + n * .09, ang = ANGLE[c.id] ?? .2 + i * 2.4;
    const base = new THREE.Vector3(Math.cos(ang) * r, floorY(c.tier), Math.sin(ang) * r), g = new THREE.BoxGeometry(1, h, 1), mesh = new THREE.Mesh(g, mInk);
    mesh.position.copy(base).add(new THREE.Vector3(0, h / 2, 0)); mesh.userData.id = c.id;
    const edge = new THREE.LineBasicMaterial(); mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(g), edge)); root.add(mesh);
    const el = document.createElement('button'); el.type = 'button'; el.textContent = c.title; el.onclick = () => pick(c.id); labels.append(el);
    return { id: c.id, tier: c.tier, mesh, edge, el, top: base.clone().add(new THREE.Vector3(0, h, 0)), w: 0, h: 0, pr: 1 };
  });
  const K = Object.fromEntries(cards.map(c => [c.id, c]));

  // links: thick strong, thin moderate, dotted weak or contested; an arrow, or a flat end on a brake
  pairs.forEach(p => {
    const A = K[p.a], B = K[p.b], s = A.top.clone(), e = B.top.clone(), dir = e.clone().sub(s), mid = s.clone().add(e).multiplyScalar(.5);
    const off = new THREE.Vector3(-dir.z, 0, dir.x); if (off.lengthSq() > .01) off.normalize();
    mid.addScaledVector(off, by[p.b + '>' + p.a] ? 1.6 : .7); if (A.tier === B.tier) mid.y += 1.2 + dir.length() * .12;
    const curve = new THREE.QuadraticBezierCurve3(s, mid, e), len = curve.getLength(); p.g = new THREE.Group(); p.mat = mat();
    if (RANK[p.best]) p.g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 40, p.best === 'strong' ? .11 : .045, 6), p.mat));
    else { const n = Math.max(6, Math.round(len / .42)), im = new THREE.InstancedMesh(new THREE.SphereGeometry(.07, 6, 5), p.mat, n), m = new THREE.Matrix4(); im.frustumCulled = false; for (let i = 0; i < n; i++) { const q = curve.getPointAt(i / (n - 1)); m.makeTranslation(q.x, q.y, q.z); im.setMatrixAt(i, m) } p.g.add(im) }
    const at = Math.max(.5, 1 - 1 / len), end = new THREE.Mesh(p.brake ? new THREE.CylinderGeometry(.38, .38, .14, 14) : new THREE.ConeGeometry(.24, .65, 10), p.mat);
    end.position.copy(curve.getPointAt(at)); end.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), curve.getTangentAt(at)); p.g.add(end); root.add(p.g);
  });

  function paint() {
    const near = new Set(); let focus = null;
    if (sel) focus = pairs.filter(p => p.a === sel || p.b === sel);
    if (loop) { const es = loops(loop); focus = pairs.filter(p => p.es.some(e => es.includes(e))); es.forEach(e => { near.add(e.from_card); near.add(e.to_card) }) }
    pairs.forEach(p => { const f = !focus || focus.includes(p); p.g.visible = f && shown(p); if (focus && p.g.visible) { near.add(p.a); near.add(p.b) }
      if (loop || (sel ? p.a === sel : p.up)) p.mat.color.set(ORANGE); else p.mat.color.copy(ink) });
    cards.forEach(c => { const me = c.id === sel, n = near.has(c.id); c.pr = me ? 3 : n ? 2 : focus ? 0 : 1;
      c.mesh.material = me || (loop && n) ? mO : focus && !n ? mBg : mInk; c.edge.color.copy(focus && !n && !me ? ink : bg); c.el.className = me ? 'on' : n ? 'near' : ''; c.w = c.h = 0 });
    draw();
  }
  // light and dark: the page's own two colours, read again whenever the reader switches
  function theme() { const s = getComputedStyle(stage); bg.setStyle(s.backgroundColor); ink.setStyle(s.color); mBg.color.copy(bg); mInk.color.copy(ink); paint() }

  const low = s => s.replace(/^[A-Z](?![A-Z])/, x => x.toLowerCase());
  const rows = (ps, k) => ps.map(p => `<button type="button" class="hb" data-c="${esc(p[k])}">${esc(C[p[k]].title)}${kept(p).map(e => `<span>${esc(N[e.source].label)} ${vb(e, N[e.source].label)} ${esc(low(N[e.target].label))}. ${e.confidence[0].toUpperCase() + e.confidence.slice(1)} evidence${e.lever ? ', a proposed plan' : ''}.</span>`).join('')}</button>`).join('') || `<p>${minEv ? 'No link at this evidence setting.' : 'The map has no link here.'}</p>`;
  const key = (w, dots, end) => `<svg viewBox="0 0 56 18" aria-hidden="true"><path d="M3 9H50" stroke="currentColor" stroke-width="${w}" ${dots ? 'stroke-dasharray="0 7" stroke-linecap="round"' : ''}/>${end || ''}</svg>`;
  function tell() {
    $('d3card').value = sel || '';
    if (sel) { const c = C[sel], i = pairs.filter(p => p.b === sel && shown(p)), o = pairs.filter(p => p.a === sel && shown(p));
      side.innerHTML = `<button type="button" class="hb" data-home="1">Back to the whole map</button><h2>${esc(c.title)}</h2><p>${esc(c.plain || c.how)}</p>${c.gap ? `<p>${esc(c.gap)}</p>` : ''}<h3>What feeds it (<span class="ink"></span> lines)</h3>${rows(i, 'a')}<h3>What it feeds (orange lines)</h3>${rows(o, 'b')}${more(sel)}` }
    else { const n = pairs.reduce((s, p) => s + kept(p).length, 0);
      side.innerHTML = `<h2>Pick a card or a loop</h2><p>Causes sit at the top and outcomes at the bottom. <span class="ink cap"></span> lines go down or stay on one floor. Orange lines climb back up.</p>
<h3>What keeps it going</h3>${Object.entries(D.loops_plain || {}).map(([k, v]) => { const one = new Set(loops(k).flatMap(e => [e.from_card, e.to_card])).size < 2; return `<button type="button" class="hb" data-l="${k}" aria-pressed="${loop === k}">${esc(v[0])}${loop === k ? `<span>${esc(v[1])}</span>${one ? '<span>This loop stays inside one card.</span>' : ''}` : ''}</button>` }).join('')}
<h3>How to read it</h3><ul class="key"><li>${key(7)}<div>Strong evidence</div></li><li>${key(3)}<div>Moderate evidence</div></li><li>${key(4, 1)}<div>Weak or contested evidence</div></li><li>${key(3, 0, '<path d="M48 1V17" stroke="currentColor" stroke-width="5"/>')}<div>Flat end: a brake, which weakens or limits</div></li></ul>
<p>Lines here show how strong the evidence is. On the other maps, dots and dashes show what is my reading.</p><p>A taller block has more links to other cards. When two cards share several links, the line shows the best supported one. Names hide when they overlap: turn the map to see them.</p>
<p>Showing ${n} of ${cross.length} links between cards. Another ${D.edges.length - cross.length} links sit inside single cards and are not drawn.</p>` }
    side.scrollTop = 0;
  }
  function pick(id) { sel = id || null; loop = null; paint(); tell() }
  side.addEventListener('click', e => { const b = e.target.closest('.hb'); if (!b) return; const x = b.dataset;
    if (x.c) pick(x.c); else if (x.home) pick(null);
    else if (x.l) { loop = loop === x.l ? null : x.l; const s = side.scrollTop; paint(); tell(); side.scrollTop = s; side.querySelector(`[data-l="${x.l}"]`).focus({ preventScroll: true }) } });

  ctl.target.set(0, MID, 0); let W = 1, H = 1, goal = null;
  const home = () => { const k = Math.max(1, (W < 500 ? .98 : 1.12) / (W / H)); return flat ? new THREE.Vector3(0, 46 * k, .01) : new THREE.Vector3(12 * k, 13 * k, 41 * k) };
  const size = () => { if (!stage.clientWidth) return false; const w = stage.clientWidth, h = stage.clientHeight, same = w === W && h === H; W = w; H = h; ren.setSize(W, H); cam.aspect = W / H; cam.updateProjectionMatrix(); cards.forEach(c => c.w = c.h = 0); return !same };
  new ResizeObserver(() => { if (size()) goal = home() }).observe(stage); size(); cam.position.copy(home());
  const turn = v => { ctl.autoRotate = v; const b = $('d3spin'); b.setAttribute('aria-pressed', v); b.textContent = v ? 'Stop turning' : 'Turn' }; turn(!calm);
  const zoom = f => { const o = cam.position.clone().sub(ctl.target); o.setLength(Math.min(ctl.maxDistance, Math.max(ctl.minDistance, o.length() * f))); goal = o.add(ctl.target); turn(false) };
  $('d3spin').onclick = () => turn(!ctl.autoRotate); $('d3in').onclick = () => zoom(.8); $('d3out').onclick = () => zoom(1.25);
  $('d3flat').onclick = e => { flat = !flat; e.target.setAttribute('aria-pressed', flat); e.target.textContent = flat ? 'Back to 3D' : 'Flatten'; turn(false); ctl.target.set(0, flat ? 0 : MID, 0); goal = home() };
  $('d3reset').onclick = () => { ctl.target.set(0, flat ? 0 : MID, 0); pick(null); goal = home() };
  $('d3ev').onchange = e => { minEv = +e.target.value; paint(); tell() };
  $('d3card').innerHTML = `<option value="">Find a card</option>` + D.tiers.map((t, i) => `<optgroup label="${esc(t)}">${D.cards.filter(c => c.tier === i).map(c => `<option value="${c.id}">${esc(c.title)}</option>`).join('')}</optgroup>`).join('');
  $('d3card').onchange = e => pick(e.target.value);
  ctl.addEventListener('start', () => { goal = null; turn(false) });

  // a short click on a block picks it
  let dn = null; ren.domElement.addEventListener('pointerdown', e => { dn = [e.clientX, e.clientY] }, true);
  addEventListener('pointercancel', () => { dn = null });
  addEventListener('pointerup', e => { if (!dn) return; const far = Math.hypot(e.clientX - dn[0], e.clientY - dn[1]) > 5; dn = null; if (far) return;
    const b = stage.getBoundingClientRect(), rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2((e.clientX - b.left) / W * 2 - 1, 1 - (e.clientY - b.top) / H * 2), cam);
    const hit = rc.intersectObjects(cards.map(c => c.mesh), false)[0]; if (hit) pick(hit.object.userData.id) });
  labels.addEventListener('pointerdown', e => e.stopPropagation());

  const v = new THREE.Vector3(), rt = new THREE.Vector3();
  function place() {
    const used = [];
    rt.setFromMatrixColumn(cam.matrixWorld, 0); rt.y = 0; rt.normalize(); // floor names sit at the left rim, as seen by the reader
    floors.forEach(t => { v.copy(rt).multiplyScalar(-t.r).setY(t.y); root.localToWorld(v); v.project(cam); const w = t.el.offsetWidth, h = t.el.offsetHeight, x = Math.max(4, (v.x + 1) / 2 * W - w - 8) | 0, y = (1 - v.y) / 2 * H - 10 | 0, off = root.scale.y < .6;
      t.el.style.visibility = off ? 'hidden' : 'visible'; t.el.style.transform = `translate(${x}px,${y}px)`; if (!off) used.push([x, y, x + w, y + h]) });
    const all = cards.map(c => { v.copy(c.top); v.y += .25; root.localToWorld(v); const d = v.distanceTo(cam.position); v.project(cam); return { c, x: (v.x + 1) / 2 * W, y: (1 - v.y) / 2 * H, d } }).sort((a, b) => b.c.pr - a.c.pr || a.d - b.d);
    all.forEach((o, i) => { const c = o.c, w = c.w || (c.w = c.el.offsetWidth), h = c.h || (c.h = c.el.offsetHeight), fit = q => Math.max(2, Math.min(W - w - 2, q)), y0 = o.y - h - 2; let x = fit(o.x - w / 2), y = y0;
      const hit = () => used.some(u => x < u[2] && x + w > u[0] && y < u[3] && y + h > u[1]);
      if (c.pr > 1 && hit()) { for (const q of [[o.x - w / 2, o.y + 30], [o.x + 18, o.y - h / 2], [o.x - w - 18, o.y - h / 2]]) { x = fit(q[0]); y = q[1]; if (!hit()) break } if (hit()) { x = fit(o.x - w / 2); y = y0; for (let k = 0; k < 6 && hit(); k++) y -= 8 } }
      const hide = c.pr === 0 || (c.pr < 3 && hit()); c.el.style.visibility = hide ? 'hidden' : 'visible';
      if (!hide) { used.push([x, y, x + w, y + h]); c.el.style.transform = `translate(${x | 0}px,${y | 0}px)`; c.el.style.zIndex = 100 - i } });
  }
  function draw() { ctl.update(); cam.updateMatrixWorld(); ren.render(scene, cam); if (stage.clientWidth) place() }
  function tick() { if (!on) return; const s = flat ? .02 : 1; root.scale.y += (s - root.scale.y) * (calm ? 1 : .1);
    if (goal) { cam.position.lerp(goal, calm ? 1 : .1); if (cam.position.distanceTo(goal) < .05) goal = null } draw(); frame = requestAnimationFrame(tick) }
  // draw only while the tab is open and the picture is on the screen
  let open = true, seen = true; const run = () => { const go = open && seen; if (go === on) return; on = go; cancelAnimationFrame(frame); if (on) tick() };
  new IntersectionObserver(es => { seen = es.at(-1).isIntersecting; run() }).observe(stage);
  new MutationObserver(theme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', theme);
  document.fonts && document.fonts.ready.then(() => cards.forEach(c => c.w = c.h = 0));
  theme(); tell(); run();
  return { pick, reset: () => $('d3reset').onclick(), open: v => { open = v; run() } };
}
