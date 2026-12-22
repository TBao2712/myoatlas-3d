/* =====================================================================
 * builder.js — Bộ dựng hình học 3D cho mô hình giải phẫu cơ
 * Mỗi cơ được tạo bằng cách "loft" (nội suy) các mặt cắt elip dọc theo
 * một đường dẫn: từ điểm bám đầu → bụng cơ → điểm bám tận (gân).
 * ===================================================================== */
(function () {
  'use strict';
  const AN = (window.AN = window.AN || {});
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const DEG = Math.PI / 180;
  const KR = 20; // số đỉnh trên mỗi mặt cắt của cơ

  /* ---------- Mốc xương (bên TRÁI của mô hình = +x) ---------- */
  const LM = {
    Sh: V(0.195, 1.43, 0), El: V(0.265, 1.16, -0.01), Wr: V(0.325, 0.915, 0.02), Hd: V(0.371, 0.731, 0.026),
    Hp: V(0.095, 0.93, 0), Kn: V(0.105, 0.5, 0.01), An: V(0.105, 0.085, -0.01),
    HC: V(0, 1.65, 0.005), HR: V(0.092, 0.115, 0.1) // tâm & bán kính đầu
  };
  AN.LM = LM;

  /* ---------- Thân mình: bảng tiết diện elip theo chiều cao ---------- */
  // [y, nửa rộng a, nửa sâu b, lệch z]
  const TBL = [
    [0.7, 0.135, 0.085, 0], [0.8, 0.16, 0.098, -0.002], [0.88, 0.172, 0.104, -0.004],
    [0.96, 0.168, 0.102, -0.002], [1.04, 0.15, 0.095, 0], [1.1, 0.142, 0.092, 0],
    [1.18, 0.15, 0.098, 0], [1.26, 0.162, 0.106, 0.003], [1.34, 0.168, 0.104, 0.002],
    [1.41, 0.165, 0.092, -0.004], [1.46, 0.145, 0.08, -0.008], [1.5, 0.095, 0.066, -0.01],
    [1.54, 0.058, 0.058, -0.008], [1.62, 0.052, 0.056, 0]
  ];
  function cr(p0, p1, p2, p3, t) {
    const t2 = t * t, t3 = t2 * t;
    return 0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
  }
  function torsoAt(y) {
    const n = TBL.length;
    if (y <= TBL[0][0]) return { a: TBL[0][1], b: TBL[0][2], z: TBL[0][3] };
    if (y >= TBL[n - 1][0]) return { a: TBL[n - 1][1], b: TBL[n - 1][2], z: TBL[n - 1][3] };
    let i = 0;
    while (i < n - 2 && y > TBL[i + 1][0]) i++;
    const t = (y - TBL[i][0]) / (TBL[i + 1][0] - TBL[i][0]);
    const g = (j) => TBL[Math.max(0, Math.min(n - 1, j))];
    const f = (c) => cr(g(i - 1)[c], g(i)[c], g(i + 1)[c], g(i + 2)[c], t);
    return { a: f(1), b: f(2), z: f(3) };
  }
  /** Điểm trên bề mặt thân. phi: 90 = chính giữa trước, -90 = chính giữa sau, 0 = bên TRÁI mô hình */
  function tp(phiDeg, y, off) {
    off = off || 0;
    const s = torsoAt(y), ph = phiDeg * DEG, c = Math.cos(ph), sn = Math.sin(ph);
    const n = V(c / s.a, 0, sn / s.b).normalize();
    const p = V(s.a * c, y, s.z + s.b * sn).addScaledVector(n, off);
    return { p, n };
  }
  /** Điểm trên bề mặt đầu theo hướng (dx,dy,dz) tính từ tâm đầu */
  function hp(dx, dy, dz, off) {
    off = off || 0;
    const { HC, HR } = LM;
    const d = V(dx, dy, dz);
    const k = 1 / Math.sqrt((d.x / HR.x) ** 2 + (d.y / HR.y) ** 2 + (d.z / HR.z) ** 2);
    const p = HC.clone().addScaledVector(d, k);
    const n = V((p.x - HC.x) / HR.x ** 2, (p.y - HC.y) / HR.y ** 2, (p.z - HC.z) / HR.z ** 2).normalize();
    p.addScaledVector(n, off);
    return { p, n };
  }
  /** Khung toạ độ cho một đoạn chi: s ∈ [0,1] dọc xương, fr = ra trước, lt = ra ngoài (bên) */
  function limb(A, B) {
    const d = B.clone().sub(A).normalize();
    const Z = V(0, 0, 1);
    const f = Z.clone().addScaledVector(d, -Z.dot(d)).normalize();
    const l = f.clone().cross(d).normalize();
    const AB = B.clone().sub(A);
    return function (s, fr, lt) {
      fr = fr || 0; lt = lt || 0;
      const off = f.clone().multiplyScalar(fr).addScaledVector(l, lt);
      const p = A.clone().addScaledVector(AB, s).add(off);
      const n = off.length() > 1e-5 ? off.clone().normalize() : f.clone();
      return { p, n };
    };
  }
  function P(x, y, z, nx, ny, nz) {
    return { p: V(x, y, z), n: V(nx || 0, ny || 0, nz === undefined ? 1 : nz).normalize() };
  }
  // điểm điều khiển
  const Tc = (phi, y, dphi, t, lift) => ({ k: 't', phi, y, dphi, t, lift });   // bề rộng theo chiều ngang thân
  const Tv = (phi, y, dy, t, lift) => ({ k: 't', phi, y, dy, t, lift });       // bề rộng theo chiều dọc thân
  const W = (pt, w, t) => ({ k: 'w', p: pt.p, n: pt.n, w, t });                // điểm trong không gian
  const path = (c, opt) => Object.assign({ c }, opt || {});

  AN.H = { V, limb, tp, hp, P, Tc, Tv, W, path };

  /* ---------- Dựng mặt cắt ---------- */
  function centerOf(c, defLift) {
    if (c.k === 'w') return c.p;
    return tp(c.phi, c.y, c.lift !== undefined ? c.lift : defLift).p;
  }
  function ringOf(c, T, defLift) {
    const out = [];
    if (c.k === 't') {
      const lift = c.lift !== undefined ? c.lift : defLift;
      for (let k = 0; k < KR; k++) {
        const th = (2 * Math.PI * k) / KR, cs = Math.cos(th), sn = Math.sin(th);
        let phi = c.phi, y = c.y;
        if (c.dy !== undefined) y = c.y - cs * c.dy; else phi = c.phi + cs * c.dphi;
        out.push(tp(phi, y, lift + c.t * sn).p);
      }
    } else {
      let N = c.n.clone().addScaledVector(T, -c.n.dot(T));
      if (N.lengthSq() < 1e-6) { N = Math.abs(T.y) < 0.9 ? V(0, 1, 0) : V(0, 0, 1); N.addScaledVector(T, -N.dot(T)); }
      N.normalize();
      const B = T.clone().cross(N).normalize();
      for (let k = 0; k < KR; k++) {
        const th = (2 * Math.PI * k) / KR;
        out.push(c.p.clone().addScaledVector(B, Math.cos(th) * c.w).addScaledVector(N, Math.sin(th) * c.t));
      }
    }
    return out;
  }
  function alignRing(r, ref) {
    const K = r.length;
    let best = 1e18, bs = 0, bf = false;
    for (let f = 0; f < 2; f++) {
      for (let s = 0; s < K; s++) {
        let cost = 0;
        for (let k = 0; k < K; k++) {
          const idx = f ? (((s - k) % K) + K) % K : (s + k) % K;
          cost += r[idx].distanceToSquared(ref[k]);
        }
        if (cost < best) { best = cost; bs = s; bf = !!f; }
      }
    }
    const out = new Array(K);
    for (let k = 0; k < K; k++) out[k] = r[bf ? (((bs - k) % K) + K) % K : (bs + k) % K];
    return out;
  }
  const sm = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const clamp01 = (x) => Math.max(0, Math.min(1, x));
  function centroid(ring) {
    const c = V(0, 0, 0);
    for (const v of ring) c.add(v);
    return c.multiplyScalar(1 / ring.length);
  }

  /** Nội suy các mặt cắt điều khiển → chuỗi mặt cắt mịn */
  function sampleRings(ctrls, defLift, opt) {
    const n = ctrls.length, closed = !!opt.closed;
    const centers = ctrls.map((c) => centerOf(c, defLift).clone());
    let rings = [];
    for (let i = 0; i < n; i++) {
      const a = closed ? centers[(i - 1 + n) % n] : centers[Math.max(i - 1, 0)];
      const b = closed ? centers[(i + 1) % n] : centers[Math.min(i + 1, n - 1)];
      const T = b.clone().sub(a);
      if (T.lengthSq() < 1e-10) T.set(0, -1, 0);
      T.normalize();
      rings.push(ringOf(ctrls[i], T, defLift));
    }
    for (let i = 1; i < n; i++) rings[i] = alignRing(rings[i], rings[i - 1]);
    // độ dài tích luỹ
    const cum = [0];
    const segCount = closed ? n : n - 1;
    for (let i = 0; i < segCount; i++) cum.push(cum[i] + centers[i].distanceTo(centers[(i + 1) % n]));
    const total = cum[segCount] || 1e-6;
    const gi = (i) => (closed ? ((i % n) + n) % n : Math.max(0, Math.min(n - 1, i)));
    const samples = [];
    for (let i = 0; i < segCount; i++) {
      const sub = Math.max(opt.minSub || 2, Math.min(12, Math.ceil((cum[i + 1] - cum[i]) / 0.014)));
      const last = i === segCount - 1 && !closed;
      for (let j = 0; j < (last ? sub + 1 : sub); j++) {
        const t = j / sub;
        const r0 = rings[gi(i - 1)], r1 = rings[gi(i)], r2 = rings[gi(i + 1)], r3 = rings[gi(i + 2)];
        const ring = new Array(KR);
        for (let k = 0; k < KR; k++) {
          ring[k] = V(
            cr(r0[k].x, r1[k].x, r2[k].x, r3[k].x, t),
            cr(r0[k].y, r1[k].y, r2[k].y, r3[k].y, t),
            cr(r0[k].z, r1[k].z, r2[k].z, r3[k].z, t)
          );
        }
        samples.push({ ring, f: (cum[i] + t * (cum[i + 1] - cum[i])) / total });
      }
    }
    return { samples, total };
  }

  /** Ghép chuỗi mặt cắt thành lưới tam giác, ghi vào bộ tích luỹ G */
  function assemble(samples, total, opt, G) {
    const M = samples.length, K = samples[0].ring.length;
    const closed = !!opt.closed;
    const t0 = opt.tend ? opt.tend[0] : 0.1, t1 = opt.tend ? opt.tend[1] : 0.1;
    const es = opt.es !== undefined ? opt.es : 0.3;
    const base = G.pos.length / 3;
    const centers = [];
    for (let m = 0; m < M; m++) {
      const s = samples[m], c = centroid(s.ring);
      centers.push(c);
      let sc = 1, tendon = 0;
      if (!closed) {
        const a = t0 > 0 && s.f < t0 ? sm(s.f / t0) : 1;
        const b = t1 > 0 && s.f > 1 - t1 ? sm((1 - s.f) / t1) : 1;
        if (!opt.flat) sc = es + (1 - es) * Math.min(a, b);
        if (!opt.flat && !opt.bone && (m === 0 || m === M - 1)) sc *= 0.25;
        tendon = Math.max(t0 > 0 && s.f < t0 ? 1 - a : 0, t1 > 0 && s.f > 1 - t1 ? 1 - b : 0);
      }
      for (let k = 0; k < K; k++) {
        const v = s.ring[k];
        G.pos.push(c.x + (v.x - c.x) * sc, c.y + (v.y - c.y) * sc, c.z + (v.z - c.z) * sc);
        G.tend.push(opt.noTendon ? 0 : tendon);
        const th = (2 * Math.PI * k) / K;
        G.ring.push(Math.cos(th), Math.sin(th));
        G.along.push(s.f * total);
      }
    }
    // xác định chiều mặt ngoài
    const P3 = (m, k) => V(G.pos[(base + m * K + k) * 3], G.pos[(base + m * K + k) * 3 + 1], G.pos[(base + m * K + k) * 3 + 2]);
    const mid = Math.floor(M / 2) % M, mid2 = Math.min(mid + 1, M - 1) === mid ? mid - 1 : Math.min(mid + 1, M - 1);
    const mA = Math.min(mid, mid2), mB = Math.max(mid, mid2);
    let score = 0;
    for (let k = 0; k < K; k++) {
      const a = P3(mA, k), b = P3(mA, (k + 1) % K), c = P3(mB, k);
      const nrm = c.clone().sub(a).cross(b.clone().sub(a));
      score += nrm.dot(a.clone().sub(centers[mA]));
    }
    const flip = score < 0;
    const tri = (x, y, z) => { if (flip) G.idx.push(x, z, y); else G.idx.push(x, y, z); };
    const mEnd = closed ? M : M - 1;
    for (let m = 0; m < mEnd; m++) {
      const m2 = (m + 1) % M;
      for (let k = 0; k < K; k++) {
        const k2 = (k + 1) % K;
        const a = base + m * K + k, b = base + m * K + k2, c = base + m2 * K + k, d = base + m2 * K + k2;
        tri(a, c, b); tri(b, c, d);
      }
    }
    if (!closed) {
      const cs = G.pos.length / 3;
      G.pos.push(centers[0].x, centers[0].y, centers[0].z); G.tend.push(G.tend[base] || 0); G.ring.push(0, 0); G.along.push(0);
      const ce = cs + 1, lb = base + (M - 1) * K;
      G.pos.push(centers[M - 1].x, centers[M - 1].y, centers[M - 1].z); G.tend.push(G.tend[lb] || 0); G.ring.push(0, 0); G.along.push(total);
      for (let k = 0; k < K; k++) {
        const k2 = (k + 1) % K;
        tri(cs, base + k, base + k2);
        tri(ce, lb + k2, lb + k);
      }
    }
  }

  function newAcc() { return { pos: [], idx: [], tend: [], ring: [], along: [] }; }
  function toGeometry(G) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(G.pos, 3));
    g.setAttribute('aTendon', new THREE.Float32BufferAttribute(G.tend, 1));
    g.setAttribute('aRing', new THREE.Float32BufferAttribute(G.ring, 2));
    g.setAttribute('aAlong', new THREE.Float32BufferAttribute(G.along, 1));
    g.setIndex(G.idx);
    g.computeVertexNormals();
    g.computeBoundingSphere();
    g.computeBoundingBox();
    return g;
  }

  /** Dựng hình học của một cơ từ danh sách đường dẫn */
  AN.buildMuscleGeometry = function (paths, layer, extraLift) {
    const defLift = ({ 1: 0.012, 2: 0.006, 3: 0.0 }[layer] || 0.006) + (extraLift || 0);
    const G = newAcc();
    for (const p of paths) {
      const { samples, total } = sampleRings(p.c, p.lift !== undefined ? p.lift : defLift, p);
      assemble(samples, total, p, G);
    }
    return toGeometry(G);
  };

  /** Dựng một ống từ các mặt cắt cho trước (dùng cho thân nền) */
  AN.buildFromRings = function (rings, opt) {
    const G = newAcc();
    const samples = rings.map((r, i) => ({ ring: r, f: i / (rings.length - 1) }));
    assemble(samples, 1, Object.assign({ flat: true, noTendon: true }, opt || {}), G);
    return toGeometry(G);
  };

  /** Mặt cắt thân nền (toàn vòng) */
  AN.torsoRings = function (y0, y1, steps, scale, inflate, shrinkLow) {
    const rings = [];
    const K = 48;
    for (let i = 0; i <= steps; i++) {
      const y = y0 + ((y1 - y0) * i) / steps;
      const s = torsoAt(y);
      // phần chậu của thân nền thu nhỏ lại để không che các cơ đùi / mông
      // đáy chậu bo tròn để không còn "khối hộp" lộ ra giữa hai đùi
      let q = 1;
      if (shrinkLow && y < 0.92) { const u = clamp01((y - 0.76) / 0.16); q = 0.12 + 0.88 * Math.sqrt(Math.max(0, 1 - (1 - u) * (1 - u))); }
      const ring = [];
      for (let k = 0; k < K; k++) {
        const ph = (2 * Math.PI * k) / K;
        ring.push(V((s.a * scale * q + inflate) * Math.cos(ph), y, s.z + (s.b * scale * q + inflate) * Math.sin(ph)));
      }
      rings.push(ring);
    }
    return rings;
  };

  /** Ống chi: profile = [[s, rLõi, rDa], ...] */
  AN.limbTube = function (A, B, profile, useSkin, aspect, ext) {
    const fr = limb(A, B);
    const ctrls = profile.map(([s, rc, rs]) => {
      const r = useSkin ? rs : rc;
      const pt = fr(s, 0, 0);
      return W(pt, r, r * (aspect || 1));
    });
    const G = newAcc();
    const { samples, total } = sampleRings(ctrls, 0, {});
    assemble(samples, total, { flat: true, noTendon: true }, G);
    return toGeometry(G);
  };

  AN.KR = KR;

  /* =====================================================================
   * Khung toạ độ dùng chung (bàn tay / bàn chân tính bằng MÉT)
   * ===================================================================== */
  const Z3 = V(0, 0, 1);
  // Bàn tay (bên trái, tư thế giải phẫu: lòng bàn tay hướng ra trước, ngón cái ra ngoài +x)
  const HD = V(0.24, -0.97, 0.03).normalize();
  const HF = Z3.clone().addScaledVector(HD, -Z3.dot(HD)).normalize();
  const HL = HF.clone().cross(HD).normalize();
  /** a = khoảng cách dọc bàn tay tính từ cổ tay (m), fr = ra phía lòng bàn tay, lt = ra phía ngón cái */
  function HM(a, fr, lt) {
    fr = fr || 0; lt = lt || 0;
    const off = HF.clone().multiplyScalar(fr).addScaledVector(HL, lt);
    const p = LM.Wr.clone().addScaledVector(HD, a).add(off);
    const n = off.length() > 1e-5 ? off.clone().normalize() : HF.clone();
    return { p, n };
  }
  // Bàn chân (bên trái): a = từ gót ra mũi chân (m), h = chiều cao so với mặt sàn, lt = ra ngoài (+x)
  const FO = V(0.1, 0, -0.07);
  const FD = V(0.08, 0, 1).normalize();
  const FL = V(FD.z, 0, -FD.x).normalize();
  function FM(a, h, lt) {
    h = h || 0; lt = lt || 0;
    const off = V(0, h, 0).addScaledVector(FL, lt);
    const p = FO.clone().addScaledVector(FD, a).add(off);
    const n = off.length() > 1e-5 ? off.clone().normalize() : V(0, 1, 0);
    return { p, n };
  }
  /** Độ cong cột sống: trả về z của tâm thân đốt sống tại độ cao y */
  const SPINE = [[1.6, -0.006], [1.585, -0.012], [1.55, -0.02], [1.49, -0.03], [1.47, -0.035], [1.4, -0.048], [1.35, -0.052],
    [1.27, -0.05], [1.19, -0.042], [1.17, -0.038], [1.08, -0.028], [1.0, -0.02], [0.95, -0.03], [0.88, -0.055], [0.84, -0.05]];
  function spineZ(y) {
    if (y >= SPINE[0][0]) return SPINE[0][1];
    for (let i = 0; i < SPINE.length - 1; i++) {
      if (y <= SPINE[i][0] && y >= SPINE[i + 1][0]) {
        const t = (SPINE[i][0] - y) / (SPINE[i][0] - SPINE[i + 1][0]);
        return SPINE[i][1] + (SPINE[i + 1][1] - SPINE[i][1]) * t;
      }
    }
    return SPINE[SPINE.length - 1][1];
  }
  AN.FR = {
    U: limb(LM.Sh, LM.El), F: limb(LM.El, LM.Wr), TH: limb(LM.Hp, LM.Kn), LG: limb(LM.Kn, LM.An),
    HA: limb(LM.Wr, LM.Hd), HM, FM, spineZ, torsoAt
  };
  LM.HD = HD;

  /* =====================================================================
   * Hàm dựng hình cho XƯƠNG
   * ===================================================================== */
  /** q(pt,w,t) → mảng điểm cho AN.rod từ kết quả của các hàm khung (U, HM, FM…) */
  AN.q = (pt, w, t) => [pt.p.x, pt.p.y, pt.p.z, w, t === undefined ? w : t, pt.n.x, pt.n.y, pt.n.z];
  /** Thanh/ống đi qua các điểm [x,y,z,w,t,nx,ny,nz] (w,t = bán trục elip; n = hướng "dày" t) */
  AN.rod = function (pts, opt) {
    opt = opt || {};
    const n0 = opt.n ? V(opt.n[0], opt.n[1], opt.n[2]).normalize() : V(0, 0, 1);
    const ctrls = pts.map((q) => {
      const nn = q[5] !== undefined ? V(q[5], q[6], q[7]) : n0.clone();
      return { k: 'w', p: V(q[0], q[1], q[2]), n: nn.normalize(), w: q[3], t: q[4] !== undefined ? q[4] : q[3] };
    });
    const G = newAcc();
    const { samples, total } = sampleRings(ctrls, 0, { closed: !!opt.closed, minSub: opt.round ? 5 : 2 });
    const o = Object.assign({ flat: true, noTendon: true, bone: true }, opt);
    if (opt.round) { o.flat = false; o.es = 0.72; o.tend = [0.2, 0.2]; }
    assemble(samples, total, o, G);
    const g = toGeometry(G);
    return g;
  };
  /** Mặt elipsoid (hoặc một mảnh của nó): centre=[x,y,z], radii=[rx,ry,rz]; opt: rot=[rx,ry,rz], phi=[bắt đầu,độ dài], theta=[bắt đầu,độ dài], seg=[w,h] */
  AN.ellipsoid = function (c, r, opt) {
    opt = opt || {};
    const phi = opt.phi || [0, Math.PI * 2], th = opt.theta || [0, Math.PI], seg = opt.seg || [20, 14];
    const g = new THREE.SphereGeometry(1, seg[0], seg[1], phi[0], phi[1], th[0], th[1]);
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(...(opt.rot || [0, 0, 0])));
    g.applyMatrix4(new THREE.Matrix4().compose(V(c[0], c[1], c[2]), q, V(r[0], r[1], r[2])));
    g.deleteAttribute('uv');
    g.computeVertexNormals();
    return g;
  };
  /** Gộp nhiều BufferGeometry (chỉ giữ position/normal/index) */
  AN.mergeGeo = function (list) {
    const pos = [], nor = [], idx = [];
    let off = 0;
    for (const g of list) {
      if (!g) continue;
      const p = g.attributes.position, n = g.attributes.normal;
      for (let i = 0; i < p.count; i++) {
        pos.push(p.getX(i), p.getY(i), p.getZ(i));
        if (n) nor.push(n.getX(i), n.getY(i), n.getZ(i)); else nor.push(0, 1, 0);
      }
      if (g.index) { for (let i = 0; i < g.index.count; i++) idx.push(g.index.getX(i) + off); }
      else { for (let i = 0; i < p.count; i++) idx.push(i + off); }
      off += p.count;
    }
    const out = new THREE.BufferGeometry();
    out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    out.setIndex(idx);
    out.computeBoundingSphere(); out.computeBoundingBox();
    return out;
  };
  AN.bones = AN.bones || [];
  AN.muscles = AN.muscles || [];
})();
