/* =====================================================================
 * bones.js — Dựng hình 3D bộ xương người trưởng thành (117 mục chọn = 206 xương)
 * Khai báo bên TRÁI (+x) cho xương đôi; app.js tự động phản chiếu sang phải.
 * ===================================================================== */
(function () {
  'use strict';
  const AN = (window.AN = window.AN || {});
  const { V } = AN.H;
  const { Sh, El, Wr, Hp, Kn, An, HC, HR } = AN.LM;
  const { U, F, TH, LG, HM, FM, spineZ, torsoAt } = AN.FR;
  const q = AN.q, rod = AN.rod, ell = AN.ellipsoid, merge = AN.mergeGeo;

  AN.boneGroups = [
    { id: 'b_skull',  vi: 'Sọ, Mặt & Móng',  color: '#f5e6c8' },
    { id: 'b_spine',  vi: 'Cột sống',        color: '#e8d2a6' },
    { id: 'b_thorax', vi: 'Lồng ngực',       color: '#d9c5a0' },
    { id: 'b_upper',  vi: 'Chi trên & Bàn tay', color: '#f0cfa0' },
    { id: 'b_lower',  vi: 'Chi dưới & Bàn chân', color: '#e5be8a' }
  ];

  const add = (id, g, mid, build) => AN.bones.push({ id, g, mid: !!mid, build });

  /* ============================ SỌ, MẶT & MÓNG ============================ */
  const hx = HC.x, hy = HC.y, hz = HC.z;
  const P3 = (dx, dy, dz) => [hx + dx, hy + dy, hz + dz];
  const PI = Math.PI;

  // Xương trán (mảnh trước-trên hộp sọ + cung mày)
  add('skull_frontal', 'b_skull', true, () => merge([
    ell(P3(0, 0.012, 0.008), [0.082, 0.095, 0.092], { phi: [PI * 0.14, PI * 0.72], theta: [PI * 0.16, PI * 0.34], seg: [22, 12] }),
    rod([[-0.056, hy + 0.022, hz + 0.078, 0.008, 0.009], [0, hy + 0.028, hz + 0.095, 0.009, 0.009], [0.056, hy + 0.022, hz + 0.078, 0.008, 0.009]], { round: true })
  ]));
  // Xương đỉnh (đôi — khép kín đường khớp dọc giữa & khớp lambda)
  add('skull_parietal', 'b_skull', false, () =>
    ell(P3(0, 0.016, -0.004), [0.086, 0.098, 0.096], { phi: [-PI * 0.51, PI * 0.68], theta: [0.01, PI * 0.48], seg: [20, 12] }));
  // Xương thái dương (đôi: phần trai + mỏm chũm + cung gò má sau)
  add('skull_temporal', 'b_skull', false, () => merge([
    ell(P3(0.068, -0.006, -0.012), [0.018, 0.036, 0.044]),
    ell(P3(0.062, -0.046, -0.028), [0.014, 0.022, 0.016]), // mỏm chũm
    rod([[0.072, hy - 0.024, hz - 0.005, 0.006, 0.005], [0.074, hy - 0.024, hz + 0.022, 0.0055, 0.005], [0.068, hy - 0.024, hz + 0.045, 0.0055, 0.005]], { round: true })
  ]));
  // Xương chẩm
  add('skull_occipital', 'b_skull', true, () =>
    ell(P3(0, 0.004, -0.01), [0.084, 0.096, 0.095], { phi: [-PI * 0.88, PI * 0.76], theta: [PI * 0.34, PI * 0.48], seg: [22, 12] }));
  // Xương bướm (cánh lớn nhô 2 bên thái dương + thân giữa nền sọ)
  add('skull_sphenoid', 'b_skull', true, () => merge([
    ell(P3(0, -0.014, 0.018), [0.066, 0.024, 0.028]),
    ell(P3(0.056, -0.002, 0.036), [0.016, 0.024, 0.016]),
    ell(P3(-0.056, -0.002, 0.036), [0.016, 0.024, 0.016])
  ]));
  // Xương sàng (giữa 2 ổ mắt)
  add('skull_ethmoid', 'b_skull', true, () => ell(P3(0, -0.006, 0.058), [0.016, 0.022, 0.024]));
  // Xương hàm trên (đôi)
  add('skull_maxilla', 'b_skull', false, () => merge([
    ell(P3(0.024, -0.048, 0.074), [0.026, 0.024, 0.022]),
    rod([[0.003, hy - 0.066, hz + 0.088, 0.008, 0.009], [0.026, hy - 0.064, hz + 0.082, 0.008, 0.009], [0.044, hy - 0.06, hz + 0.058, 0.008, 0.009]], { round: true })
  ]));
  // Xương gò má (đôi)
  add('skull_zygomatic', 'b_skull', false, () => merge([
    ell(P3(0.052, -0.026, 0.064), [0.018, 0.02, 0.016]),
    rod([[0.056, hy - 0.002, hz + 0.066, 0.007, 0.006], [0.056, hy - 0.026, hz + 0.064, 0.01, 0.008], [0.068, hy - 0.025, hz + 0.042, 0.006, 0.006]], { round: true })
  ]));
  // Xương mũi (đôi)
  add('skull_nasal', 'b_skull', false, () =>
    rod([[0.005, hy + 0.018, hz + 0.094, 0.005, 0.004], [0.007, hy - 0.008, hz + 0.102, 0.006, 0.004]], { round: true }));
  // Xương lệ (đôi)
  add('skull_lacrimal', 'b_skull', false, () => ell(P3(0.016, -0.002, 0.076), [0.005, 0.009, 0.006]));
  // Xương khẩu cái (đôi)
  add('skull_palatine', 'b_skull', false, () => ell(P3(0.014, -0.055, 0.048), [0.014, 0.01, 0.014]));
  // Xương cuốn mũi dưới (đôi)
  add('skull_inf_concha', 'b_skull', false, () => ell(P3(0.011, -0.032, 0.072), [0.005, 0.008, 0.014]));
  // Xương lá mía
  add('skull_vomer', 'b_skull', true, () => ell(P3(0, -0.036, 0.062), [0.003, 0.016, 0.018]));
  // Xương hàm dưới (thân + 2 ngành hàm + mỏm lồi cầu)
  add('skull_mandible', 'b_skull', true, () => merge([
    rod([
      [-0.056, hy - 0.024, hz + 0.022, 0.007, 0.008], [-0.052, hy - 0.074, hz + 0.024, 0.009, 0.01],
      [-0.036, hy - 0.096, hz + 0.064, 0.009, 0.011], [0, hy - 0.103, hz + 0.088, 0.01, 0.012],
      [0.036, hy - 0.096, hz + 0.064, 0.009, 0.011], [0.052, hy - 0.074, hz + 0.024, 0.009, 0.01],
      [0.056, hy - 0.024, hz + 0.022, 0.007, 0.008]
    ], { round: true })
  ]));
  // Xương móng (hình chữ U ở cổ)
  add('hyoid', 'b_skull', true, () =>
    rod([[-0.022, 1.54, 0.018, 0.0035, 0.0035], [-0.014, 1.538, 0.04, 0.004, 0.0045], [0, 1.537, 0.046, 0.0045, 0.005], [0.014, 1.538, 0.04, 0.004, 0.0045], [0.022, 1.54, 0.018, 0.0035, 0.0035]], { round: true }));

  /* ============================ CỘT SỐNG ============================ */
  function vertebraGeo(y, rw, rh, rd, tp, sp, spDrop) {
    const z = spineZ(y);
    return merge([
      ell([0, y, z], [rw, rh, rd], { seg: [14, 10] }),                                                    // thân đốt
      rod([[-tp, y, z - rd * 0.9, rh * 0.45, rh * 0.45], [0, y, z - rd * 1.1, rh * 0.55, rh * 0.55], [tp, y, z - rd * 0.9, rh * 0.45, rh * 0.45]], { round: true }), // mỏm ngang
      rod([[0, y, z - rd * 0.9, rh * 0.45, rh * 0.45], [0, y - spDrop, z - rd - sp, rh * 0.38, rh * 0.35]], { round: true })                                          // mỏm gai
    ]);
  }
  const vY = (a, b, i, n) => a + ((b - a) * i) / (n - 1);
  // C1–C7
  for (let i = 0; i < 7; i++) {
    const y = vY(1.576, 1.482, i, 7);
    add('v_c' + (i + 1), 'b_spine', true, () => vertebraGeo(y, 0.016 + i * 0.0008, 0.006, 0.012, 0.025 + i * 0.001, i === 0 ? 0.006 : i === 6 ? 0.028 : 0.018, 0.004));
  }
  // T1–T12
  const tYs = [];
  for (let i = 0; i < 12; i++) {
    const y = vY(1.464, 1.196, i, 12); tYs.push(y);
    add('v_t' + (i + 1), 'b_spine', true, () => vertebraGeo(y, 0.019 + i * 0.0008, 0.0095, 0.015 + i * 0.0005, 0.032 - (i > 9 ? 0.008 : 0), 0.025, 0.014));
  }
  // L1–L5
  for (let i = 0; i < 5; i++) {
    const y = vY(1.168, 1.016, i, 5);
    add('v_l' + (i + 1), 'b_spine', true, () => vertebraGeo(y, 0.026 + i * 0.0015, 0.013, 0.021, 0.038 + (i === 2 ? 0.006 : 0), 0.026, 0.004));
  }
  // Xương cùng & xương cụt
  add('sacrum', 'b_spine', true, () =>
    rod([
      [0, 0.99, spineZ(0.99) - 0.004, 0.056, 0.019], [0, 0.955, spineZ(0.955) - 0.008, 0.052, 0.016],
      [0, 0.915, spineZ(0.915) - 0.006, 0.034, 0.012], [0, 0.875, spineZ(0.875), 0.016, 0.009]
    ], { round: true }));
  add('coccyx', 'b_spine', true, () =>
    rod([[0, 0.872, spineZ(0.872), 0.012, 0.007], [0, 0.848, spineZ(0.848) + 0.008, 0.006, 0.005]], { round: true }));

  /* ============================ LỒNG NGỰC ============================ */
  add('sternum', 'b_thorax', true, () => merge([
    // cán ức
    rod([[0, 1.468, 0.068, 0.028, 0.009], [0, 1.43, 0.086, 0.02, 0.008]], { round: true }),
    // thân ức + mỏm mũi kiếm
    rod([[0, 1.428, 0.087, 0.019, 0.0075], [0, 1.35, 0.097, 0.021, 0.0075], [0, 1.29, 0.094, 0.017, 0.007], [0, 1.26, 0.09, 0.008, 0.005]], { round: true })
  ]));
  // 12 đôi xương sườn
  for (let i = 0; i < 12; i++) {
    const num = i + 1;
    const yBack = tYs[i];
    add('rib_' + num, 'b_thorax', false, () => {
      const yMid = yBack - (0.012 + i * 0.0048);
      const yFront = num <= 7 ? 1.45 - (num - 1) * 0.027 : num <= 10 ? 1.275 - (num - 8) * 0.022 : yMid - 0.01;
      const frac = num <= 10 ? 1 : num === 11 ? 0.65 : 0.48;
      const pts = [];
      const steps = 8;
      for (let k = 0; k <= steps; k++) {
        const t = (k / steps) * frac;
        const ph = (-82 + t * 165) * (PI / 180);
        const y = t < 0.5 ? yBack + (yMid - yBack) * (t * 2) : yMid + (yFront - yMid) * ((t - 0.5) * 2);
        const s = torsoAt(y);
        const sc = num === 1 ? 0.68 : num === 2 ? 0.8 : 0.86;
        const x = Math.max(0.014, s.a * sc * Math.cos(ph));
        const z = s.z + s.b * sc * Math.sin(ph);
        pts.push([x, y, z, 0.0045, 0.007, 0, 1, 0]);
      }
      return rod(pts, { round: true });
    });
  }

  /* ============================ CHI TRÊN & BÀN TAY ============================ */
  add('clavicle', 'b_upper', false, () => rod([
    [0.02, 1.466, 0.072, 0.0085, 0.0085], [0.068, 1.474, 0.082, 0.0068, 0.007],
    [0.135, 1.476, 0.048, 0.007, 0.0065], [0.19, 1.472, 0.008, 0.009, 0.007]
  ], { round: true }));

  add('scapula', 'b_upper', false, () => merge([
    // thân xương vai dẹt hình tam giác
    rod([
      [0.075, 1.452, -0.078, 0.016, 0.006], [0.095, 1.405, -0.09, 0.046, 0.006],
      [0.105, 1.35, -0.096, 0.036, 0.006], [0.1, 1.298, -0.094, 0.014, 0.006]
    ], { round: true }),
    // gai vai → mỏm cùng vai
    rod([[0.068, 1.425, -0.096, 0.007, 0.01], [0.145, 1.448, -0.066, 0.009, 0.011], [0.195, 1.47, -0.012, 0.013, 0.008]], { round: true }),
    // ổ chảo & mỏm quạ
    ell([0.172, 1.432, -0.01], [0.015, 0.022, 0.018]),
    rod([[0.165, 1.444, 0.006, 0.007, 0.007], [0.142, 1.428, 0.042, 0.007, 0.007]], { round: true })
  ]));

  add('humerus', 'b_upper', false, () => merge([
    ell(U(0.0, 0, -0.006).p.toArray(), [0.023, 0.024, 0.023]), // chỏm
    rod([q(U(0.04, 0, 0), 0.016, 0.016), q(U(0.28, 0, 0), 0.012, 0.012), q(U(0.7, 0, 0), 0.012, 0.012), q(U(0.95, 0, 0), 0.026, 0.013)], { round: true }),
    ell(U(0.99, 0, 0).p.toArray(), [0.027, 0.013, 0.014])     // lồi cầu
  ]));

  add('radius', 'b_upper', false, () => merge([
    ell(F(0.03, 0.003, 0.014).p.toArray(), [0.011, 0.009, 0.011]),
    rod([q(F(0.04, 0.003, 0.014), 0.008, 0.008), q(F(0.45, 0.002, 0.016), 0.0075, 0.007), q(F(0.96, 0.002, 0.014), 0.014, 0.0095)], { round: true })
  ]));

  add('ulna', 'b_upper', false, () => merge([
    ell(F(-0.02, -0.014, -0.012).p.toArray(), [0.013, 0.016, 0.014]), // mỏm khuỷu
    rod([q(F(0.02, -0.004, -0.012), 0.011, 0.011), q(F(0.45, -0.004, -0.012), 0.007, 0.007), q(F(0.96, -0.003, -0.014), 0.0075, 0.0075)], { round: true })
  ]));

  // 8 xương cổ tay (2 hàng × 4)
  [
    ['scaphoid', 0.014, 0.001, 0.018, 0.0075], ['lunate', 0.013, 0.0, 0.005, 0.0065],
    ['triquetrum', 0.014, -0.001, -0.008, 0.0062], ['pisiform', 0.015, 0.008, -0.014, 0.0048],
    ['trapezium', 0.027, 0.003, 0.021, 0.0072], ['trapezoid', 0.027, 0.0, 0.01, 0.0058],
    ['capitate', 0.028, 0.0, -0.002, 0.008], ['hamate', 0.028, 0.001, -0.015, 0.0072]
  ].forEach(([id, a, fr, lt, r]) => add(id, 'b_upper', false, () => ell(HM(a, fr, lt).p.toArray(), [r, r * 0.9, r * 0.85], { seg: [12, 8] })));

  // 5 xương đốt bàn tay + 14 đốt ngón tay (khớp chính xác với bàn tay trong body.js)
  add('mc_1', 'b_upper', false, () => rod([q(HM(0.032, 0.01, 0.025), 0.007, 0.0065), q(HM(0.058, 0.022, 0.042), 0.0062, 0.006)], { round: true }));
  add('ph_thumb_prox', 'b_upper', false, () => rod([q(HM(0.06, 0.023, 0.043), 0.0058, 0.0055), q(HM(0.085, 0.033, 0.056), 0.0052, 0.005)], { round: true }));
  add('ph_thumb_dist', 'b_upper', false, () => rod([q(HM(0.087, 0.034, 0.057), 0.005, 0.0048), q(HM(0.106, 0.04, 0.062), 0.0042, 0.0038)], { round: true }));

  const FING = [[2, 0.029, 0.097, 0.073, 0.0052, 0.012], [3, 0.0095, 0.099, 0.088, 0.0054, 0.0], [4, -0.0095, 0.095, 0.08, 0.005, -0.01], [5, -0.028, 0.089, 0.064, 0.0045, -0.018]];
  const FCURL = [0.1, 0.32, 0.5];
  FING.forEach(([num, lt, a0, L, r, baseLt]) => {
    add('mc_' + num, 'b_upper', false, () => rod([q(HM(0.035, 0, baseLt), r * 1.15, r), q(HM(a0 - 0.003, -0.002, lt), r * 1.15, r)], { round: true }));
    const segs = [[0.45, 'prox'], [0.28, 'mid'], [0.27, 'dist']];
    let a = a0, fr = -0.002, ang = 0.05;
    segs.forEach(([s, tag], k) => {
      const aStart = a, fStart = fr;
      ang += FCURL[k] * 0.55;
      a += Math.cos(ang) * L * s; fr += Math.sin(ang) * L * s;
      const rr = r * (1 - 0.14 * k);
      add(`ph_f${num}_${tag}`, 'b_upper', false, () =>
        rod([q(HM(aStart + 0.001, fStart, lt), rr, rr * 0.9), q(HM(a - 0.001, fr, lt), rr * 0.88, rr * 0.8)], { round: true }));
    });
  });

  /* ============================ CHI DƯỚI & BÀN CHÂN ============================ */
  add('hip_bone', 'b_lower', false, () => merge([
    // cánh chậu cong hình quạt
    rod([
      [0.052, 0.96, -0.062, 0.028, 0.01], [0.105, 1.005, -0.036, 0.044, 0.011],
      [0.142, 1.01, 0.006, 0.042, 0.011], [0.132, 0.978, 0.058, 0.028, 0.01]
    ], { round: true }),
    // ổ cối + thân chậu
    ell([0.095, 0.93, 0.0], [0.028, 0.03, 0.028]),
    // ngành xương mu nối khớp mu
    rod([[0.09, 0.922, 0.018, 0.011, 0.01], [0.045, 0.896, 0.054, 0.01, 0.009], [0.007, 0.888, 0.058, 0.012, 0.01]], { round: true }),
    // xương ngồi + ụ ngồi (tạo vòng lỗ bịt)
    rod([[0.088, 0.916, -0.014, 0.013, 0.012], [0.068, 0.858, -0.03, 0.016, 0.014], [0.032, 0.866, 0.022, 0.009, 0.009], [0.008, 0.882, 0.054, 0.009, 0.009]], { round: true })
  ]));

  add('femur', 'b_lower', false, () => merge([
    ell(Hp.toArray(), [0.025, 0.025, 0.025]), // chỏm đùi
    rod([[Hp.x, Hp.y, Hp.z, 0.015, 0.015], [Hp.x + 0.052, Hp.y - 0.022, Hp.z - 0.006, 0.022, 0.019]], { round: true }), // cổ + mấu chuyển lớn
    rod([
      [Hp.x + 0.05, Hp.y - 0.026, Hp.z - 0.004, 0.022, 0.019],
      q(TH(0.2, 0, 0.02), 0.017, 0.017), q(TH(0.55, 0.004, 0.008), 0.016, 0.016),
      q(TH(0.88, 0.002, 0), 0.024, 0.018), q(TH(0.99, 0, 0), 0.036, 0.024)
    ], { round: true })
  ]));

  add('patella', 'b_lower', false, () => ell(TH(0.99, 0.044, 0.0).p.toArray(), [0.02, 0.022, 0.01], { seg: [14, 10] }));

  add('tibia', 'b_lower', false, () => merge([
    ell(LG(0.02, 0, -0.004).p.toArray(), [0.034, 0.018, 0.024]), // mâm chày
    rod([q(LG(0.04, 0, -0.004), 0.025, 0.02), q(LG(0.45, 0.004, -0.006), 0.014, 0.015), q(LG(0.95, 0, -0.006), 0.02, 0.018)], { round: true }),
    ell(LG(1.0, 0, -0.024).p.toArray(), [0.009, 0.014, 0.011])  // mắt cá trong
  ]));

  add('fibula', 'b_lower', false, () => merge([
    ell(LG(0.06, -0.01, 0.032).p.toArray(), [0.011, 0.013, 0.011]), // chỏm mác
    rod([q(LG(0.07, -0.01, 0.03), 0.0075, 0.0075), q(LG(0.5, -0.008, 0.024), 0.006, 0.006), q(LG(0.98, -0.005, 0.024), 0.009, 0.01)], { round: true })
  ]));

  // 7 xương cổ chân
  const fp = (a, h, lt) => FM(a, h, lt).p.toArray();
  add('talus', 'b_lower', false, () => ell(fp(0.056, 0.058, 0.0), [0.019, 0.016, 0.024]));
  add('calcaneus', 'b_lower', false, () => rod([
    [...fp(0.006, 0.03, 0.004), 0.019, 0.02, 0, 1, 0], [...fp(0.04, 0.032, 0.004), 0.02, 0.022, 0, 1, 0], [...fp(0.082, 0.034, 0.004), 0.018, 0.018, 0, 1, 0]
  ], { round: true }));
  add('navicular', 'b_lower', false, () => ell(fp(0.095, 0.044, -0.014), [0.016, 0.013, 0.01]));
  add('cuboid', 'b_lower', false, () => ell(fp(0.104, 0.03, 0.019), [0.014, 0.013, 0.016]));
  add('cuneiform_1', 'b_lower', false, () => ell(fp(0.114, 0.038, -0.022), [0.01, 0.013, 0.012]));
  add('cuneiform_2', 'b_lower', false, () => ell(fp(0.114, 0.038, -0.007), [0.008, 0.011, 0.01]));
  add('cuneiform_3', 'b_lower', false, () => ell(fp(0.115, 0.036, 0.005), [0.008, 0.011, 0.011]));

  // 5 xương đốt bàn chân + 14 đốt ngón chân (khớp với bàn chân trong body.js)
  const TOES = [[1, -0.03, 0.068, 0.008, -0.022], [2, -0.0115, 0.066, 0.0054, -0.008], [3, 0.005, 0.06, 0.005, 0.005], [4, 0.02, 0.054, 0.0046, 0.015], [5, 0.034, 0.046, 0.0044, 0.024]];
  TOES.forEach(([num, lt, L, r, baseLt]) => {
    const fpt = (a, h, l) => [...fp(a, h, l), r, r * 0.9, 0, 1, 0];
    add('mt_' + num, 'b_lower', false, () => rod([
      [...fp(0.125, 0.03, baseLt), r * 1.15, r * 1.1, 0, 1, 0], [...fp(0.188, 0.016, lt), r * 1.1, r, 0, 1, 0]
    ], { round: true }));
    if (num === 1) {
      add('fph_hallux_prox', 'b_lower', false, () => rod([fpt(0.192, 0.015, lt), fpt(0.228, 0.014, lt)], { round: true }));
      add('fph_hallux_dist', 'b_lower', false, () => rod([fpt(0.23, 0.014, lt), [...fp(0.258, 0.013, lt), r * 0.85, r * 0.75, 0, 1, 0]], { round: true }));
    } else {
      const a0 = 0.192, a1 = a0 + L * 0.45, a2 = a1 + L * 0.28, a3 = a0 + L;
      add(`fph_t${num}_prox`, 'b_lower', false, () => rod([fpt(a0, 0.013, lt), fpt(a1 - 0.001, 0.012, lt)], { round: true }));
      add(`fph_t${num}_mid`, 'b_lower', false, () => rod([fpt(a1 + 0.001, 0.012, lt), fpt(a2 - 0.001, 0.011, lt)], { round: true }));
      add(`fph_t${num}_dist`, 'b_lower', false, () => rod([fpt(a2 + 0.001, 0.011, lt), [...fp(a3, 0.01, lt), r * 0.75, r * 0.65, 0, 1, 0]], { round: true }));
    }
  });
})();
