/* =====================================================================
 * app.js — MyoAtlas 3D: học giải phẫu hệ cơ & hệ xương (Three.js)
 * ===================================================================== */
(function () {
  'use strict';
  const AN = window.AN;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const V3 = THREE.Vector3;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const norm = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const LAYER_NAME = { 1: 'Lớp nông', 2: 'Lớp giữa', 3: 'Lớp sâu' };
  const params = new URLSearchParams(location.search);

  /* ------------------------------ Nhóm & trạng thái ------------------------------ */
  AN.boneGroups = AN.boneGroups || [];
  const allGroups = AN.groups.map((g) => Object.assign({ kind: 'muscle' }, g)).concat(AN.boneGroups.map((g) => Object.assign({ kind: 'bone' }, g)));
  const groupById = {};
  allGroups.forEach((g) => (groupById[g.id] = g));

  const state = {
    group: {},
    style: 'solid', colorMode: 'natural', system: 'both', tab: 'muscle',
    peel: 0, base: true, skin: false, dim: true, labels: false,
    selected: null, selSide: null, hover: null, isolate: null, solo: null,
    autoRotate: false, left: true, right: true
  };
  allGroups.forEach((g) => (state.group[g.id] = 'show'));

  /* ------------------------------ Renderer ------------------------------ */
  const canvas = $('#c');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.05, 60);

  (function makeEnv() {
    const s = new THREE.Scene();
    s.add(new THREE.Mesh(new THREE.BoxGeometry(8, 8, 8), new THREE.MeshBasicMaterial({ color: 0x2a3144, side: THREE.BackSide })));
    const panel = (x, y, z, w, h, d, k, col) => {
      const c = new THREE.Color(col || 0xffffff).multiplyScalar(k);
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: c }));
      m.position.set(x, y, z); s.add(m);
    };
    panel(0, 3.6, 0, 4, 0.2, 4, 7);
    panel(-3.6, 1, 1.5, 0.2, 2.5, 3, 4, 0xfff0e0);
    panel(3.6, 1.2, -1.5, 0.2, 2.5, 3, 3.5, 0xcfe0ff);
    panel(0, 0.8, 3.6, 3.5, 2.5, 0.2, 2.2);
    panel(0, 0.8, -3.6, 3.5, 2.5, 0.2, 1.6, 0xffd5d5);
    const pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(s, 0.04).texture;
    pm.dispose();
  })();

  scene.add(new THREE.HemisphereLight(0xcfe0ff, 0x3a2a2e, 0.55));
  const key = new THREE.DirectionalLight(0xfff1e0, 1.5); key.position.set(2.5, 3.5, 3.5); scene.add(key);
  const rim = new THREE.DirectionalLight(0x8fb4ff, 1.1); rim.position.set(-3, 2.5, -3); scene.add(rim);
  const fill = new THREE.DirectionalLight(0xffb0b8, 0.35); fill.position.set(-3, 0.5, 2); scene.add(fill);

  const floorRings = [];
  (function makeFloor() {
    const mk = (stops) => {
      const c = document.createElement('canvas'); c.width = c.height = 256;
      const g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
      stops.forEach(([o, col]) => gr.addColorStop(o, col));
      g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
    };
    const disc = new THREE.Mesh(new THREE.CircleGeometry(1.5, 64),
      new THREE.MeshBasicMaterial({ map: mk([[0, 'rgba(120,140,220,.42)'], [0.55, 'rgba(70,85,150,.16)'], [1, 'rgba(0,0,0,0)']]), transparent: true, depthWrite: false }));
    disc.rotation.x = -Math.PI / 2; disc.position.y = -0.002; scene.add(disc);
    const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.42, 48),
      new THREE.MeshBasicMaterial({ map: mk([[0, 'rgba(0,0,0,.55)'], [0.6, 'rgba(0,0,0,.22)'], [1, 'rgba(0,0,0,0)']]), transparent: true, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.001; scene.add(shadow);
    [[0.95, 0.35], [1.25, 0.18]].forEach(([r, o], i) => {
      const ring = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.004, 120),
        new THREE.MeshBasicMaterial({ color: i ? 0xff8fa3 : 0x8fa2ff, transparent: true, opacity: o, depthWrite: false }));
      ring.rotation.x = -Math.PI / 2; ring.position.y = 0.0; ring.userData.o = o; scene.add(ring); floorRings.push(ring);
    });
  })();

  /* ------------------------------ Dựng mô hình ------------------------------ */
  const root = new THREE.Group(); scene.add(root);
  const ents = [];          // cả cơ lẫn xương
  const byId = {};
  const baseMeshes = [];
  let bodyObj = null;

  const TENDON_VERT = '#include <begin_vertex>\n vTendon = aTendon; vRing = aRing; vAlong = aAlong;';
  function makeMuscleMaterial() {
    const mat = new THREE.MeshPhysicalMaterial({
      color: 0xb04a40, roughness: 0.52, metalness: 0.0, clearcoat: 0.35, clearcoatRoughness: 0.4,
      envMapIntensity: 0.75, side: THREE.DoubleSide
    });
    mat.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nattribute float aTendon; attribute vec2 aRing; attribute float aAlong;\nvarying float vTendon; varying vec2 vRing; varying float vAlong;')
        .replace('#include <begin_vertex>', TENDON_VERT);
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying float vTendon; varying vec2 vRing; varying float vAlong;')
        .replace('#include <color_fragment>', `#include <color_fragment>
          float ang = atan(vRing.y, vRing.x);
          float fib = 0.5 + 0.5 * sin(ang * 11.0 + sin(vAlong * 31.0 + ang * 2.3) * 1.4);
          float fib2 = sin(ang * 29.0 + vAlong * 7.0);
          diffuseColor.rgb *= 1.0 + (1.0 - vTendon) * (0.34 * (fib - 0.5) + 0.07 * fib2);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.80, 0.66, 0.46), smoothstep(0.0, 1.0, vTendon));`);
    };
    return mat;
  }
  function makeBoneMaterial() {
    return new THREE.MeshStandardMaterial({ color: 0xe8dcc0, roughness: 0.58, metalness: 0.0, envMapIntensity: 0.7, side: THREE.DoubleSide });
  }
  function seeded(i) { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

  function addEntity(kind, d, geom, mat, natural, gcol, i) {
    const meshes = [];
    const mk = (side, flip) => {
      const mesh = new THREE.Mesh(geom, mat);
      mesh.userData = { id: d.id, side };
      if (flip) mesh.scale.x = -1;
      root.add(mesh); meshes.push(mesh);
    };
    if (d.mid) mk('M', false); else { mk('L', false); mk('R', true); }
    const e = { kind, data: d, geom, mat, meshes, natural, gcol, visible: true, selectable: true, lastE: '' };
    ents.push(e); byId[d.id] = e;
    return e;
  }

  const buildErrors = [];
  function buildAll() {
    bodyObj = AN.buildBody();
    root.add(bodyObj.core, bodyObj.skin);
    bodyObj.skin.visible = false;
    bodyObj.core.traverse((o) => { if (o.isMesh && o.userData.base) baseMeshes.push(o); });

    AN.muscles.forEach((m, i) => {
      if (!groupById[m.g]) { buildErrors.push('nhóm cơ không có: ' + m.g + ' (' + m.id + ')'); return; }
      try {
        const geom = AN.buildMuscleGeometry(m.paths(), m.layer);
        const natural = new THREE.Color().setHSL(0.005 + seeded(i) * 0.03, 0.5 + seeded(i + 9) * 0.12, 0.33 + seeded(i + 21) * 0.07, THREE.SRGBColorSpace);
        const gcol = new THREE.Color(groupById[m.g].color).multiplyScalar(0.92);
        addEntity('muscle', m, geom, makeMuscleMaterial(), natural, gcol, i);
      } catch (err) { buildErrors.push('cơ ' + m.id + ': ' + err.message); }
    });
    const boneInfo = AN.boneInfo || {};
    AN.bones.forEach((b, i) => {
      if (!groupById[b.g]) { buildErrors.push('nhóm xương không có: ' + b.g + ' (' + b.id + ')'); return; }
      try {
        if (boneInfo[b.id]) Object.assign(b, boneInfo[b.id], { vi: boneInfo[b.id].vi || b.vi, la: boneInfo[b.id].la || b.la, en: boneInfo[b.id].en || b.en });
        const geom = b.build();
        const natural = new THREE.Color().setHSL(0.11 + seeded(i) * 0.02, 0.35 + seeded(i + 5) * 0.12, 0.8 + seeded(i + 13) * 0.07, THREE.SRGBColorSpace);
        const gcol = new THREE.Color(groupById[b.g].color).lerp(new THREE.Color(0xffffff), 0.25);
        addEntity('bone', b, geom, makeBoneMaterial(), natural, gcol, i);
      } catch (err) { buildErrors.push('xương ' + b.id + ': ' + err.message); }
    });
    if (buildErrors.length) console.warn('Lỗi dựng hình:', buildErrors);
    root.updateMatrixWorld(true);
    ents.forEach((e) => e.meshes.forEach((me) => {
      me.userData.center = new THREE.Box3().setFromObject(me).getCenter(new V3());
    }));
  }

  /* ------------------------------ Camera ------------------------------ */
  const cam = { target: new V3(0, 0.93, 0), theta: 0.0, phi: 1.5, r: 4, vt: 0, vp: 0 };
  let tween = null;
  const aspect = () => canvas.clientWidth / Math.max(1, canvas.clientHeight);
  const homeDist = () => Math.max(3.95, 1.75 / aspect());
  function applyCamera() {
    const s = Math.sin(cam.phi);
    camera.position.set(cam.target.x + cam.r * s * Math.sin(cam.theta), cam.target.y + cam.r * Math.cos(cam.phi), cam.target.z + cam.r * s * Math.cos(cam.theta));
    camera.lookAt(cam.target);
  }
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  function goTo(p, dur) {
    const from = { x: cam.target.x, y: cam.target.y, z: cam.target.z, theta: cam.theta, phi: cam.phi, r: cam.r };
    const to = Object.assign({}, from, p);
    if (p.theta !== undefined) { let d = to.theta - from.theta; d = ((d + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI; to.theta = from.theta + d; }
    tween = { from, to, t0: performance.now(), dur: dur || 750 };
    cam.vt = cam.vp = 0;
  }
  function stepTween(now) {
    if (!tween) return;
    const k = clamp((now - tween.t0) / tween.dur, 0, 1), e = ease(k), f = tween.from, t = tween.to;
    cam.target.set(f.x + (t.x - f.x) * e, f.y + (t.y - f.y) * e, f.z + (t.z - f.z) * e);
    cam.theta = f.theta + (t.theta - f.theta) * e; cam.phi = f.phi + (t.phi - f.phi) * e; cam.r = f.r + (t.r - f.r) * e;
    if (k >= 1) tween = null;
  }
  function setView(name) {
    const th = { front: 0, back: Math.PI, left: Math.PI / 2, right: -Math.PI / 2 }[name];
    goTo({ x: 0, y: 0.93, z: 0, theta: th, phi: 1.5, r: homeDist() }, 800);
    $$('#viewBtns button').forEach((b) => b.classList.toggle('on', b.dataset.view === name));
  }
  function zoomBy(f) { goTo({ r: clamp((tween ? tween.to.r : cam.r) * f, 0.2, 7) }, 350); }

  // dịch tâm khung hình để mô hình luôn nằm giữa vùng trống khi ẩn/hiện bảng
  let shift = 0, shiftTarget = 0;
  function panelShift() {
    if (window.innerWidth <= 860) return 0;
    const wl = state.left ? $('#left').offsetWidth + 14 : 0, wr = state.right ? $('#right').offsetWidth + 14 : 0;
    return (wl - wr) / 2;
  }
  function applyShift() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (Math.abs(shift) < 0.5) camera.clearViewOffset(); else camera.setViewOffset(w, h, -shift, 0, w, h);
  }

  /* ----- Chuột / cảm ứng ----- */
  const pointers = new Map();
  let down = null, pinch0 = 0;
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  function setNdc(e) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  }
  function pan(dx, dy) {
    const k = (2 * cam.r * Math.tan((camera.fov * Math.PI) / 360)) / canvas.clientHeight;
    const right = new V3().setFromMatrixColumn(camera.matrixWorld, 0), up = new V3().setFromMatrixColumn(camera.matrixWorld, 1);
    cam.target.addScaledVector(right, -dx * k).addScaledVector(up, dy * k);
    cam.target.x = clamp(cam.target.x, -1, 1); cam.target.y = clamp(cam.target.y, 0.0, 1.9); cam.target.z = clamp(cam.target.z, -1, 1);
  }
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    tween = null;
    if (pointers.size === 1) down = { x: e.clientX, y: e.clientY, btn: e.button, moved: false, shift: e.shiftKey };
    else { down && (down.moved = true); const [a, b] = [...pointers.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); }
    canvas.classList.add('dragging'); hideTip();
  });
  canvas.addEventListener('pointermove', (e) => {
    const p = pointers.get(e.pointerId);
    if (!p) { hoverPending = e; return; }
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    if (pointers.size === 1) {
      if (down && !down.moved && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 5) down.moved = true;
      if (down && down.moved) {
        if (down.btn === 2 || down.btn === 1 || down.shift) pan(dx, dy);
        else { cam.theta -= dx * 0.0055; cam.phi = clamp(cam.phi - dy * 0.0055, 0.12, Math.PI - 0.12); cam.vt = -dx * 0.0055; cam.vp = -dy * 0.0055; }
      }
      p.x = e.clientX; p.y = e.clientY;
    } else if (pointers.size === 2) {
      p.x = e.clientX; p.y = e.clientY;
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch0 > 0) cam.r = clamp(cam.r * (pinch0 / d), 0.2, 7);
      pinch0 = d; pan(dx / 2, dy / 2);
    }
  });
  function endPointer(e) {
    if (!pointers.has(e.pointerId)) return;
    const was = pointers.size;
    pointers.delete(e.pointerId);
    if (was === 1 && down && !down.moved && down.btn === 0 && e.type === 'pointerup') onClick(e);
    if (pointers.size === 0) { down = null; canvas.classList.remove('dragging'); }
  }
  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', endPointer);
  canvas.addEventListener('pointerleave', () => { if (!pointers.size) { state.hover = null; hideTip(); } });
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault(); tween = null;
    const f = Math.exp(clamp(e.deltaY, -200, 200) * 0.0013);
    const nr = clamp(cam.r * f, 0.2, 7);
    setNdc(e); raycaster.setFromCamera(ndc, camera);
    const dir = new V3(); camera.getWorldDirection(dir);
    const plane = new THREE.Plane().setFromNormalAndCoplanarPoint(dir, cam.target);
    const pt = new V3();
    if (raycaster.ray.intersectPlane(plane, pt)) {
      const k = 1 - nr / cam.r;
      cam.target.addScaledVector(pt.sub(cam.target), k * 0.8);
      cam.target.y = clamp(cam.target.y, 0, 1.9); cam.target.x = clamp(cam.target.x, -1, 1); cam.target.z = clamp(cam.target.z, -1, 1);
    }
    cam.r = nr;
  }, { passive: false });

  /* ------------------------------ Chọn / di chuột ------------------------------ */
  const baseBlocks = () => state.base && state.system === 'muscle';
  function pickList() {
    const l = [];
    for (const e of ents) if (e.visible && e.selectable) for (const m of e.meshes) l.push(m);
    if (baseBlocks()) for (const b of baseMeshes) l.push(b);
    return l;
  }
  function pick(e) {
    setNdc(e); raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(pickList(), false);
    if (!hits.length) return null;
    return hits[0].object.userData.id ? hits[0] : null;
  }
  let hoverPending = null;
  function processHover() {
    if (!hoverPending) return;
    const e = hoverPending; hoverPending = null;
    if (pointers.size) return;
    const h = pick(e);
    state.hover = h ? h.object.userData.id : null;
    canvas.classList.toggle('pointer', !!h);
    if (h && !quiz.active) {
      const d = byId[state.hover].data;
      const tip = $('#tooltip');
      tip.innerHTML = `${d.vi}<small>${d.la || ''}</small>`;
      tip.style.left = e.clientX + 'px'; tip.style.top = e.clientY + 'px';
      tip.classList.remove('hidden');
    } else hideTip();
  }
  function hideTip() { $('#tooltip').classList.add('hidden'); }
  function onClick(e) {
    const h = pick(e);
    if (quiz.active) { if (h) quizAnswer(h.object.userData.id); return; }
    if (h) select(h.object.userData.id, h); else deselect();
  }

  /* ------------------------------ Hình thức hiển thị ------------------------------ */
  function applyAppearance() {
    const anySel = !!state.selected, sys = state.system;
    for (const e of ents) {
      const d = e.data, gm = state.group[d.g], isM = e.kind === 'muscle';
      let vis = gm !== 'hide';
      vis = vis && (isM ? d.layer > state.peel && sys !== 'bone' : sys !== 'muscle');
      if (state.isolate && state.isolate !== d.id) vis = false;
      let op = gm === 'ghost' ? 0.1 : 1;
      if (state.style === 'xray' && isM) op = Math.min(op, 0.42);
      if (anySel && state.dim && state.selected !== d.id && !state.isolate) op = Math.min(op, 0.17);
      e.visible = vis; e.selectable = vis && gm === 'show';
      e.meshes.forEach((me) => (me.visible = vis));
      const mat = e.mat;
      mat.opacity = op; mat.transparent = op < 0.999; mat.depthWrite = op >= 0.999;
      mat.wireframe = state.style === 'wire';
      mat.color.copy(state.colorMode === 'group' ? e.gcol : e.natural);
      mat.needsUpdate = true;
    }
    if (bodyObj) {
      const ghost = sys !== 'muscle' || (anySel && state.dim);
      bodyObj.core.visible = state.base;
      bodyObj.coreMat.opacity = ghost ? 0.13 : 1; bodyObj.coreMat.transparent = ghost; bodyObj.coreMat.depthWrite = !ghost;
      bodyObj.coreMat.needsUpdate = true;
      bodyObj.skin.visible = state.skin;
    }
    refreshGroupsUI();
    updateLabelPool();
  }

  const gold = new THREE.Color(1.0, 0.72, 0.2), blue = new THREE.Color(0.25, 0.5, 1.0), green = new THREE.Color(0.1, 1.0, 0.45), red = new THREE.Color(1, 0.15, 0.2);
  function updateEmissive(t) {
    for (const e of ents) {
      const id = e.data.id;
      let c = null, k = 0;
      if (quiz.flash && quiz.flash.id === id && t < quiz.flash.until) { c = quiz.flash.color; k = 0.7; }
      else if (quiz.hintUntil > t && quiz.target === id) { c = gold; k = 0.35 + 0.35 * Math.sin(t * 0.009); }
      else if (!quiz.active && state.selected === id) { c = gold; k = 0.5 + 0.12 * Math.sin(t * 0.004); }
      else if (state.hover === id) { c = blue; k = 0.36; }
      const keyS = c ? c.getHexString() + k.toFixed(2) : '';
      if (keyS !== e.lastE) { e.lastE = keyS; if (c) e.mat.emissive.copy(c).multiplyScalar(k); else e.mat.emissive.setRGB(0, 0, 0); }
    }
  }

  /* ------------------------------ Chọn & thẻ thông tin ------------------------------ */
  let anchor = null;
  const sideName = (s) => (s === 'L' ? 'Bên trái cơ thể' : s === 'R' ? 'Bên phải cơ thể' : 'Đường giữa');
  function infoRows(e) {
    const d = e.data;
    return e.kind === 'muscle'
      ? [['Điểm bám gốc (nguyên ủy)', d.o, '#4dabf7'], ['Điểm bám tận', d.i, '#ff6b81'], ['Chức năng', d.a, '#3ddc97'], ['Thần kinh chi phối', d.n, '#ffc857']]
      : [['Vị trí', d.loc, '#4dabf7'], ['Đặc điểm hình thể', d.feat, '#ff6b81'], ['Khớp với', d.joints, '#3ddc97'], ['Cơ bám chính', d.muscles, '#ffc857']];
  }
  function select(id, hit) {
    const e = byId[id]; if (!e) return;
    state.selected = id;
    state.selSide = hit ? hit.object.userData.side : e.meshes[0].userData.side;
    if (hit) anchor = hit.point.clone();
    else { const me = e.meshes.find((x) => x.userData.side === state.selSide) || e.meshes[0]; anchor = me.userData.center.clone(); }
    const d = e.data, g = groupById[d.g];
    $('#infoEmpty').classList.add('hidden'); $('#infoBody').classList.remove('hidden');
    const gc = $('#infoGroup'); gc.textContent = g.vi; gc.style.background = g.color;
    $('#infoLayer').textContent = e.kind === 'muscle' ? LAYER_NAME[d.layer] : 'Xương';
    $('#infoSide').textContent = sideName(state.selSide);
    $('#infoName').textContent = d.vi; $('#infoLatin').textContent = d.la || '';
    const enEl = $('#infoEn'); enEl.textContent = d.en || ''; enEl.style.display = !d.en || norm(d.la || '').includes(norm(d.en)) ? 'none' : '';
    const dl = $('#infoDl'); dl.innerHTML = '';
    infoRows(e).forEach(([k, v, c]) => {
      if (!v) return;
      const dt = document.createElement('dt'); dt.innerHTML = `<i style="background:${c}"></i>${k}`;
      const dd = document.createElement('dd'); dd.textContent = v; dl.append(dt, dd);
    });
    const rel = $('#infoRelated'); rel.innerHTML = '';
    ents.filter((x) => x.data.g === d.g && x.data.id !== id).slice(0, 24).forEach((x) => {
      const b = document.createElement('button'); b.textContent = x.data.vi; b.onclick = () => selectFromList(x.data.id); rel.appendChild(b);
    });
    $('#selName').textContent = d.vi; $('#selLatin').textContent = d.la || '';
    $('#selLabel').classList.remove('hidden');
    $('#actIsolate').textContent = state.isolate ? '👁 Hiện lại tất cả' : '◎ Cô lập';
    if (state.group[d.g] !== 'show') state.group[d.g] = 'show';
    if (e.kind === 'muscle' && d.layer <= state.peel) { state.peel = d.layer - 1; $('#peel').value = state.peel; updatePeelText(); }
    if (e.kind === 'muscle' && state.system === 'bone') setSystem('both', true);
    if (e.kind === 'bone' && state.system === 'muscle') setSystem('both', true);
    applyAppearance();
    $$('.m-item').forEach((el) => el.classList.toggle('sel', el.dataset.id === id));
    if (window.innerWidth <= 860) { $('#right').classList.add('open'); }
  }
  function selectFromList(id) {
    if (quiz.active) return;
    const e = byId[id]; if (!e) return;
    select(id, null); focusSelected();
  }
  function deselect() {
    state.selected = null; anchor = null; state.isolate = null;
    $('#infoBody').classList.add('hidden'); $('#infoEmpty').classList.remove('hidden');
    $('#selLabel').classList.add('hidden');
    $$('.m-item').forEach((el) => el.classList.remove('sel'));
    applyAppearance();
  }
  function focusMuscle(id, side) {
    const e = byId[id]; if (!e) return;
    const me = e.meshes.find((x) => x.userData.side === side) || e.meshes[0];
    const box = new THREE.Box3().setFromObject(me), c = box.getCenter(new V3()), s = box.getSize(new V3());
    const size = Math.max(s.x, s.y, s.z);
    const theta = Math.atan2(c.x * 0.5, c.z + (c.z >= 0 ? 0.02 : -0.02));
    goTo({ x: c.x, y: c.y, z: c.z, theta, phi: 1.5 - clamp((c.y - 0.95) * 0.1, -0.15, 0.15), r: clamp(size * 2.7 + 0.2, 0.3, 3) }, 900);
  }
  function focusSelected() { if (state.selected) focusMuscle(state.selected, state.selSide); }

  /* ------------------------------ Bảng nhóm ------------------------------ */
  const groupsEl = { muscle: $('#groups'), bone: $('#groupsB') };
  const resultsEl = $('#results');
  const grEls = {};
  function buildGroupsUI() {
    ['muscle', 'bone'].forEach((kind) => {
      groupsEl[kind].innerHTML = '';
      allGroups.filter((g) => g.kind === kind).forEach((g) => {
        const items = (kind === 'muscle' ? AN.muscles : AN.bones).filter((m) => m.g === g.id);
        const el = document.createElement('div');
        el.className = 'gr'; el.style.setProperty('--gc', g.color); el.dataset.state = 'show';
        el.innerHTML = `
          <div class="gr-head"><span class="gr-dot"></span><span class="gr-name">${g.vi}<small>${items.length} ${kind === 'muscle' ? 'cơ' : 'xương'}</small></span><span class="gr-caret">▶</span></div>
          <div class="gr-ctrl">
            <div class="seg3"><button data-s="show">Hiện</button><button data-s="ghost">Mờ</button><button data-s="hide">Ẩn</button></div>
            <button class="solo-btn" title="Chỉ xem nhóm này">◎</button>
          </div>
          <div class="gr-list"></div>`;
        const list = $('.gr-list', el);
        items.forEach((m) => list.appendChild(itemButton(m, kind)));
        $('.gr-head', el).onclick = () => el.classList.toggle('open');
        $$('.seg3 button', el).forEach((b) => (b.onclick = () => { state.solo = null; state.group[g.id] = b.dataset.s; applyAppearance(); }));
        $('.solo-btn', el).onclick = () => toggleSolo(g.id);
        groupsEl[kind].appendChild(el); grEls[g.id] = el;
      });
    });
    $('#cntM').textContent = AN.muscles.length; $('#cntB').textContent = AN.bones.length;
  }
  function itemButton(m, kind) {
    const b = document.createElement('button');
    b.className = 'm-item'; b.dataset.id = m.id; b.style.setProperty('--gc', groupById[m.g].color);
    const tag = kind === 'muscle' ? (m.layer === 1 ? 'nông' : m.layer === 2 ? 'giữa' : 'sâu') : 'xương';
    b.innerHTML = `<i></i><span class="t">${m.vi}<small>${m.la || ''}</small></span><span class="lyr">${tag}</span>`;
    b.onclick = () => selectFromList(m.id);
    return b;
  }
  function refreshGroupsUI() {
    allGroups.forEach((g) => {
      const el = grEls[g.id]; if (!el) return;
      const s = state.group[g.id];
      el.dataset.state = s;
      $$('.seg3 button', el).forEach((b) => b.classList.toggle('on', b.dataset.s === s));
      el.classList.toggle('solo', state.solo === g.id);
    });
  }
  const tabGroups = () => allGroups.filter((g) => g.kind === state.tab);
  function toggleSolo(id) {
    const gs = tabGroups();
    if (state.solo === id) { state.solo = null; gs.forEach((g) => (state.group[g.id] = 'show')); }
    else { state.solo = id; gs.forEach((g) => (state.group[g.id] = g.id === id ? 'show' : 'hide')); }
    applyAppearance();
  }
  $('#btnAll').onclick = () => { state.solo = null; tabGroups().forEach((g) => (state.group[g.id] = 'show')); applyAppearance(); };
  $('#btnNone').onclick = () => { state.solo = null; tabGroups().forEach((g) => (state.group[g.id] = 'hide')); applyAppearance(); };
  $('#btnInvert').onclick = () => { state.solo = null; tabGroups().forEach((g) => (state.group[g.id] = state.group[g.id] === 'hide' ? 'show' : 'hide')); applyAppearance(); };

  function setTab(t) {
    state.tab = t;
    $$('.tabs button').forEach((b) => b.classList.toggle('on', b.dataset.tab === t));
    $('.tabs').dataset.tab = t;
    groupsEl.muscle.classList.toggle('hidden', t !== 'muscle'); groupsEl.bone.classList.toggle('hidden', t !== 'bone');
    $('#search').dispatchEvent(new Event('input'));
  }
  $$('.tabs button').forEach((b) => (b.onclick = () => setTab(b.dataset.tab)));

  $('#search').addEventListener('input', (e) => {
    const q = norm(e.target.value.trim());
    if (!q) { resultsEl.classList.add('hidden'); groupsEl[state.tab].classList.remove('hidden'); return; }
    const res = ents.filter((x) => norm(x.data.vi + ' ' + (x.data.la || '') + ' ' + (x.data.en || '') + ' ' + groupById[x.data.g].vi).includes(q));
    resultsEl.innerHTML = res.length ? '' : '<p style="color:#9aa4c0;padding:8px">Không tìm thấy kết quả phù hợp.</p>';
    res.slice(0, 80).forEach((x) => resultsEl.appendChild(itemButton(x.data, x.kind)));
    resultsEl.classList.remove('hidden'); groupsEl.muscle.classList.add('hidden'); groupsEl.bone.classList.add('hidden');
  });

  /* ------------------------------ Bảng hiển thị ------------------------------ */
  function seg(id, cb) {
    $$('#' + id + ' button').forEach((b) => (b.onclick = () => { $$('#' + id + ' button').forEach((x) => x.classList.toggle('on', x === b)); cb(b.dataset.v); }));
  }
  function setSystem(v, silent) {
    state.system = v;
    $$('#segSystem button').forEach((x) => x.classList.toggle('on', x.dataset.v === v));
    $('#peelRow').style.opacity = v === 'bone' ? 0.4 : 1;
    if (!silent) { if (state.selected && byId[state.selected].kind === 'muscle' && v === 'bone') deselect(); if (state.selected && byId[state.selected].kind === 'bone' && v === 'muscle') deselect(); }
    applyAppearance();
  }
  seg('segSystem', (v) => setSystem(v));
  seg('segStyle', (v) => { state.style = v; applyAppearance(); });
  seg('segColor', (v) => { state.colorMode = v; applyAppearance(); });
  function updatePeelText() { $('#peelText').textContent = ['Tất cả các lớp', 'Đã bóc lớp nông', 'Chỉ còn lớp sâu'][state.peel]; }
  $('#peel').addEventListener('input', (e) => { state.peel = +e.target.value; updatePeelText(); applyAppearance(); });
  $('#optBase').onchange = (e) => { state.base = e.target.checked; applyAppearance(); };
  $('#optSkin').onchange = (e) => { state.skin = e.target.checked; applyAppearance(); };
  $('#optDim').onchange = (e) => { state.dim = e.target.checked; applyAppearance(); };
  $('#optLabels').onchange = (e) => { state.labels = e.target.checked; updateLabelPool(); };
  $('#actFocus').onclick = focusSelected;
  $('#actClear').onclick = deselect;
  $('#actIsolate').onclick = () => {
    if (!state.selected) return;
    state.isolate = state.isolate ? null : state.selected;
    $('#actIsolate').textContent = state.isolate ? '👁 Hiện lại tất cả' : '◎ Cô lập';
    applyAppearance();
  };

  /* ------------------------------ Ẩn/hiện bảng & thanh công cụ ------------------------------ */
  function setPanel(side, open) {
    state[side] = open;
    document.body.classList.toggle('hide-' + side, !open);
    $('#hdl' + (side === 'left' ? 'Left' : 'Right')).setAttribute('aria-pressed', String(open));
    shiftTarget = panelShift();
    $('#btnFocusMode').classList.toggle('on', !state.left && !state.right);
  }
  $('#hdlLeft').onclick = () => setPanel('left', !state.left);
  $('#hdlRight').onclick = () => setPanel('right', !state.right);
  $('#btnFocusMode').onclick = () => { const open = state.left || state.right; setPanel('left', !open); setPanel('right', !open); };

  /* ------------------------------ Thanh công cụ ------------------------------ */
  $$('#viewBtns button').forEach((b) => (b.onclick = () => setView(b.dataset.view)));
  $('#zoomIn').onclick = () => zoomBy(0.78);
  $('#zoomOut').onclick = () => zoomBy(1.28);
  $('#btnReset').onclick = () => { setView('front'); $$('#viewBtns button').forEach((b) => b.classList.remove('on')); $$('#regions button').forEach((b) => b.classList.toggle('on', b.dataset.reg === 'all')); };
  $('#btnRotate').onclick = () => { state.autoRotate = !state.autoRotate; $('#btnRotate').classList.toggle('on', state.autoRotate); };
  $('#btnHelp').onclick = () => $('#help').classList.remove('hidden');
  $('#helpClose').onclick = () => $('#help').classList.add('hidden');
  $('#help').addEventListener('click', (e) => { if (e.target.id === 'help') $('#help').classList.add('hidden'); });
  $('#toggleLeft').onclick = () => { $('#left').classList.toggle('open'); $('#right').classList.remove('open'); };
  $('#toggleRight').onclick = () => { $('#right').classList.toggle('open'); $('#left').classList.remove('open'); };

  const REGIONS = {
    all:   () => ({ x: 0, y: 0.93, z: 0, theta: 0, phi: 1.5, r: homeDist() }),
    head:  () => ({ x: 0, y: 1.6, z: 0, theta: 0, phi: 1.5, r: 1.0 }),
    torso: () => ({ x: 0, y: 1.2, z: 0, theta: 0, phi: 1.5, r: 1.9 }),
    arm:   () => ({ x: 0.3, y: 1.15, z: 0, theta: 0.35, phi: 1.5, r: 1.8 }),
    hand:  () => ({ x: 0.35, y: 0.82, z: 0.03, theta: 0.2, phi: 1.5, r: 0.7 }),
    hip:   () => ({ x: 0.08, y: 0.75, z: 0, theta: 0, phi: 1.5, r: 1.8 }),
    leg:   () => ({ x: 0.1, y: 0.3, z: 0, theta: 0.3, phi: 1.5, r: 1.6 }),
    foot:  () => ({ x: 0.1, y: 0.06, z: 0.04, theta: 0.6, phi: 1.3, r: 0.7 })
  };
  $$('#regions button').forEach((b) => (b.onclick = () => {
    goTo(REGIONS[b.dataset.reg](), 900);
    $$('#regions button').forEach((x) => x.classList.toggle('on', x === b));
    $$('#viewBtns button').forEach((x) => x.classList.remove('on'));
  }));

  window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' && e.target.type !== 'range' && e.target.type !== 'checkbox') return;
    const k = e.key;
    if (k === '1') setView('front'); else if (k === '2') setView('back'); else if (k === '3') setView('left'); else if (k === '4') setView('right');
    else if (k === '+' || k === '=') zoomBy(0.78); else if (k === '-' || k === '_') zoomBy(1.28);
    else if (k === 'r' || k === 'R') $('#btnReset').click();
    else if (k === ' ') { e.preventDefault(); $('#btnRotate').click(); }
    else if (k === 'q' || k === 'Q') $('#btnQuiz').click();
    else if (k === '[') setPanel('left', !state.left); else if (k === ']') setPanel('right', !state.right);
    else if (k === '\\' || k === 'f' || k === 'F') $('#btnFocusMode').click();
    else if (k === '?') $('#btnHelp').click();
    else if (k === 'Escape') { $('#help').classList.add('hidden'); if (quiz.active) exitQuiz(); else deselect(); }
  });

  /* ------------------------------ Nhãn nổi ------------------------------ */
  const labelsEl = $('#labels');
  const labelItems = new Map();
  let rr = 0;
  function updateLabelPool() {
    if (!state.labels) { labelItems.forEach((it) => it.el.remove()); labelItems.clear(); return; }
    ents.forEach((e) => {
      const id = e.data.id;
      if (!labelItems.has(id)) {
        const el = document.createElement('div');
        el.className = 'lab'; el.textContent = e.data.vi; el.style.setProperty('--lc', groupById[e.data.g].color); el.style.display = 'none';
        el.onclick = () => selectFromList(id);
        labelsEl.appendChild(el); labelItems.set(id, { el, sides: {} });
      }
    });
  }
  function labelVisibilityStep(budget) {
    if (!state.labels) return;
    const blockers = pickList();
    for (let n = 0; n < budget; n++) {
      const e = ents[rr++ % ents.length];
      const it = labelItems.get(e.data.id); if (!it) continue;
      it.sides = {};
      if (!e.visible || !e.selectable) continue;
      for (const me of e.meshes) {
        const c = me.userData.center;
        const dir = c.clone().sub(camera.position).normalize();
        raycaster.set(camera.position, dir);
        const hits = raycaster.intersectObjects(blockers, false);
        if (hits.length && hits[0].object.userData.id === e.data.id) it.sides[me.userData.side] = { pt: hits[0].point.clone(), d: hits[0].distance };
      }
    }
  }
  function layoutLabels() {
    if (!state.labels) return;
    const w = canvas.clientWidth, h = canvas.clientHeight, cand = [];
    labelItems.forEach((it, id) => {
      let best = null;
      for (const s in it.sides) if (!best || it.sides[s].d < best.d) best = it.sides[s];
      if (!best || id === state.selected) { it.el.style.display = 'none'; return; }
      const p = best.pt.clone().project(camera);
      if (p.z > 1 || Math.abs(p.x) > 1 || Math.abs(p.y) > 1) { it.el.style.display = 'none'; return; }
      cand.push({ it, x: (p.x * 0.5 + 0.5) * w, y: (-p.y * 0.5 + 0.5) * h, d: best.d, w: it.el.textContent.length * 6.6 + 26 });
    });
    cand.sort((a, b) => a.d - b.d);
    const placed = [];
    for (const c of cand) {
      const r = { x1: c.x - c.w / 2, x2: c.x + c.w / 2, y1: c.y - 11, y2: c.y + 11 };
      if (placed.some((q) => r.x1 < q.x2 && r.x2 > q.x1 && r.y1 < q.y2 && r.y2 > q.y1)) { c.it.el.style.display = 'none'; continue; }
      placed.push(r);
      c.it.el.style.display = 'block';
      c.it.el.style.transform = `translate(${c.x}px, ${c.y}px) translate(-50%,-50%)`;
    }
  }
  const selLabel = $('#selLabel'), selPill = $('.pill', selLabel), selLine = $('.line', selLabel);
  function layoutSelLabel() {
    if (!state.selected || !anchor) return;
    const p = anchor.clone().project(camera);
    const w = canvas.clientWidth, h = canvas.clientHeight;
    const x = (p.x * 0.5 + 0.5) * w, y = (-p.y * 0.5 + 0.5) * h;
    selLabel.style.transform = `translate(${x}px, ${y}px)`;
    const pw = selPill.offsetWidth + 70, desk = window.innerWidth > 860;
    const rightEdge = w - (desk && state.right ? 340 : 0), leftEdge = desk && state.left ? 340 : 0;
    const flip = x + pw > rightEdge && x - pw > leftEdge;
    const dx = flip ? -56 : 56, dy = -60;
    selPill.style.left = dx + 'px'; selPill.style.top = dy + 'px';
    selPill.style.transform = flip ? 'translate(-100%,-50%)' : 'translate(0,-50%)';
    selLine.style.width = Math.hypot(dx, dy) + 'px';
    selLine.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`;
    selLabel.style.opacity = p.z > 1 ? 0 : 1;
  }

  /* ------------------------------ Chế độ kiểm tra ------------------------------ */
  const quiz = { active: false, target: null, score: 0, total: 0, streak: 0, wrong: 0, flash: null, hintUntil: 0, locked: false, last: null };
  const toastEl = $('#toast'); let toastT = 0;
  function toast(msg, kind, ms) {
    toastEl.textContent = msg; toastEl.className = kind; toastEl.classList.remove('hidden');
    clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.add('hidden'), ms || 1600);
  }
  function startQuiz() {
    quiz.active = true; quiz.score = quiz.total = quiz.streak = 0; document.body.classList.add('quiz-on');
    $('#btnQuiz').classList.add('on'); $('#quiz').classList.remove('hidden');
    deselect(); hideTip(); state.hover = null;
    $('#left').classList.remove('open'); $('#right').classList.remove('open');
    nextQuestion();
  }
  function exitQuiz() {
    quiz.active = false; quiz.target = null; quiz.flash = null; quiz.hintUntil = 0; document.body.classList.remove('quiz-on');
    $('#btnQuiz').classList.remove('on'); $('#quiz').classList.add('hidden'); toastEl.classList.add('hidden');
    applyAppearance();
  }
  function nextQuestion() {
    const kind = state.system === 'bone' ? 'bone' : 'muscle';
    const base = ents.filter((e) => e.kind === kind && e.visible && e.selectable && e.data.id !== quiz.last);
    let pool = kind === 'muscle' ? base.filter((e) => e.data.layer === state.peel + 1) : base;
    if (!pool.length) pool = base;
    if (!pool.length) { toast('Hãy bật hiển thị ít nhất một nhóm để kiểm tra', 'info', 2400); quiz.target = null; $('#qName').textContent = '—'; $('#qLatin').textContent = ''; return; }
    const e = pool[Math.floor(Math.random() * pool.length)];
    quiz.target = e.data.id; quiz.last = quiz.target; quiz.wrong = 0; quiz.locked = false;
    $('#qTitle').textContent = kind === 'bone' ? 'Tìm xương này trên mô hình' : 'Tìm cơ này trên mô hình';
    $('#qName').textContent = e.data.vi; $('#qLatin').textContent = e.data.la || '';
    updateQuizUI();
  }
  function updateQuizUI() { $('#qScore').textContent = quiz.score; $('#qTotal').textContent = quiz.total; $('#qStreak').textContent = quiz.streak; }
  function quizAnswer(id) {
    if (quiz.locked || !quiz.target) return;
    const now = performance.now();
    if (id === quiz.target) {
      quiz.locked = true; quiz.total++; quiz.score += quiz.wrong ? 0 : 1; quiz.streak = quiz.wrong ? 0 : quiz.streak + 1;
      quiz.flash = { id, color: green, until: now + 1100 };
      toast('✓ Chính xác! ' + byId[id].data.vi, 'ok'); updateQuizUI();
      setTimeout(nextQuestion, 1200);
    } else {
      quiz.wrong++; quiz.streak = 0; updateQuizUI();
      quiz.flash = { id, color: red, until: now + 600 };
      toast('✗ Đó là “' + byId[id].data.vi + '”. Thử lại nhé!', 'bad', 1800);
      if (quiz.wrong >= 2) giveHint();
    }
  }
  function giveHint() {
    if (!quiz.target) return;
    quiz.hintUntil = performance.now() + 3500;
    const d = byId[quiz.target].data;
    toast('💡 Gợi ý: thuộc nhóm “' + groupById[d.g].vi + '”', 'info', 2600);
    const c = byId[quiz.target].meshes[0].userData.center;
    goTo({ theta: Math.atan2(c.x * 0.5, c.z + (c.z >= 0 ? 0.02 : -0.02)), phi: 1.5, r: Math.min(cam.r, 2.6) }, 900);
  }
  $('#btnQuiz').onclick = () => (quiz.active ? exitQuiz() : startQuiz());
  $('#qExit').onclick = exitQuiz;
  $('#qHint').onclick = giveHint;
  $('#qSkip').onclick = () => {
    if (quiz.locked || !quiz.target) return;
    quiz.locked = true; quiz.total++; quiz.streak = 0; updateQuizUI();
    quiz.flash = { id: quiz.target, color: gold, until: performance.now() + 1700 };
    toast('Đáp án: ' + byId[quiz.target].data.vi, 'info', 1700);
    focusMuscle(quiz.target, 'L');
    setTimeout(nextQuestion, 1800);
  };

  /* ------------------------------ Hạt nền sinh động ------------------------------ */
  const fx = $('#fx'), fctx = fx.getContext('2d');
  const dots = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 1.8, s: 0.01 + Math.random() * 0.03, p: Math.random() * 6.28, c: Math.random() < 0.3 ? '255,120,140' : '140,170,255' }));
  function drawFx(t) {
    const w = fx.width = fx.clientWidth, h = fx.height = fx.clientHeight;
    fctx.clearRect(0, 0, w, h);
    for (const d of dots) {
      d.y -= d.s * 0.0016 * 16; if (d.y < -0.02) { d.y = 1.02; d.x = Math.random(); }
      const a = 0.25 + 0.25 * Math.sin(t * 0.001 + d.p);
      const x = d.x * w + Math.sin(t * 0.0004 + d.p) * 14, y = d.y * h;
      const g = fctx.createRadialGradient(x, y, 0, x, y, d.r * 5);
      g.addColorStop(0, `rgba(${d.c},${a})`); g.addColorStop(1, `rgba(${d.c},0)`);
      fctx.fillStyle = g; fctx.beginPath(); fctx.arc(x, y, d.r * 5, 0, 6.283); fctx.fill();
    }
  }

  /* ------------------------------ Vòng lặp ------------------------------ */
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    shiftTarget = panelShift(); applyShift();
  }
  window.addEventListener('resize', resize);
  let lastT = performance.now(), fxT = 0;
  function frame(t) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (t - lastT) / 1000); lastT = t;
    stepTween(t);
    if (!pointers.size && !tween) {
      cam.theta += cam.vt; cam.phi = clamp(cam.phi + cam.vp, 0.12, Math.PI - 0.12);
      cam.vt *= 0.92; cam.vp *= 0.92;
      if (Math.abs(cam.vt) < 1e-5) cam.vt = 0; if (Math.abs(cam.vp) < 1e-5) cam.vp = 0;
      if (state.autoRotate) cam.theta += dt * 0.35;
    }
    if (Math.abs(shift - shiftTarget) > 0.3) { shift += (shiftTarget - shift) * Math.min(1, dt * 8); applyShift(); }
    else if (shift !== shiftTarget) { shift = shiftTarget; applyShift(); }
    applyCamera(); camera.updateMatrixWorld();
    floorRings.forEach((r, i) => { r.material.opacity = r.userData.o * (0.7 + 0.3 * Math.sin(t * 0.0015 + i * 2)); r.rotation.z = t * 0.00008 * (i ? -1 : 1); });
    processHover(); updateEmissive(t);
    labelVisibilityStep(10); layoutLabels(); layoutSelLabel();
    renderer.render(scene, camera);
    if (t - fxT > 33) { fxT = t; drawFx(t); }
  }

  /* ------------------------------ Khởi động ------------------------------ */
  function applyUrlParams() {
    const show = params.get('show');
    if (show) { const set = new Set(show.split(',')); allGroups.forEach((g) => (state.group[g.id] = set.has(g.id) ? 'show' : 'hide')); }
    if (params.get('system')) setSystem(params.get('system'), true);
    if (params.get('base') === '0') { state.base = false; $('#optBase').checked = false; }
    if (params.get('style')) { state.style = params.get('style'); $$('#segStyle button').forEach((x) => x.classList.toggle('on', x.dataset.v === state.style)); }
    if (params.get('color')) { state.colorMode = params.get('color'); $$('#segColor button').forEach((x) => x.classList.toggle('on', x.dataset.v === state.colorMode)); }
    if (params.get('peel')) { state.peel = +params.get('peel'); $('#peel').value = state.peel; updatePeelText(); }
    if (params.get('tab')) setTab(params.get('tab'));
    if (params.get('panels') === '0') { setPanel('left', false); setPanel('right', false); }
    const v = params.get('view');
    const o = {};
    if (v) o.theta = { front: 0, back: Math.PI, left: Math.PI / 2, right: -Math.PI / 2, top: 0 }[v] || 0;
    if (v === 'top') o.phi = 0.35;
    ['tx:x', 'ty:y', 'tz:z', 'r:r', 'phi:phi', 'theta:theta'].forEach((s) => { const [k, n] = s.split(':'); if (params.get(k) !== null) o[n] = +params.get(k); });
    if (Object.keys(o).length) { Object.assign(cam, { x: 0 }); cam.target.set(o.x !== undefined ? o.x : 0, o.y !== undefined ? o.y : 0.93, o.z !== undefined ? o.z : 0); if (o.theta !== undefined) cam.theta = o.theta; if (o.phi !== undefined) cam.phi = o.phi; if (o.r !== undefined) cam.r = o.r; return true; }
    return false;
  }
  function init() {
    resize();
    buildGroupsUI();
    buildAll();
    setTab('muscle');
    applyAppearance();
    updatePeelText();
    cam.r = homeDist() * 1.25; cam.theta = 0.5;
    const custom = applyUrlParams();
    applyAppearance();
    shift = shiftTarget = panelShift(); applyShift();
    if (!custom) goTo({ theta: 0.0, phi: 1.5, r: homeDist() }, 1400);
    applyCamera();
    requestAnimationFrame(frame);
    document.body.classList.add('ready');
    setTimeout(() => $('#loader').classList.add('done'), 150);
    setTimeout(() => $('#loader').remove(), 900);
    if (params.get('sel') && byId[params.get('sel')]) { select(params.get('sel'), null); focusSelected(); }
    try { if (!localStorage.getItem('myo_seen2') && !custom && !params.get('show')) { localStorage.setItem('myo_seen2', '1'); setTimeout(() => $('#help').classList.remove('hidden'), 1200); } } catch (e) { }
  }
  window.__app = { state, select, deselect, setView, goTo, cam, ents, byId, THREE, scene, camera, renderer, startQuiz, applyAppearance, buildErrors };
  setTimeout(init, 60);
})();
