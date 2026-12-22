/* =====================================================================
 * muscles.js — Dữ liệu các nhóm cơ + hình học (đường dẫn 3D) của từng cơ
 * Chỉ khai báo bên TRÁI của mô hình (x > 0); bên phải được phản chiếu tự động.
 * layer: 1 = lớp nông, 2 = lớp giữa, 3 = lớp sâu (dùng cho chức năng "Bóc lớp")
 * ===================================================================== */
(function () {
  'use strict';
  const AN = window.AN;
  const { V, limb, tp, hp, P, Tc, Tv, W, path } = AN.H;
  const { Sh, El, Wr, Hd, Hp, Kn, An } = AN.LM;

  const U = limb(Sh, El);   // cánh tay
  const F = limb(El, Wr);   // cẳng tay
  const HA = limb(Wr, Hd);  // bàn tay
  const TH = limb(Hp, Kn);  // đùi
  const LG = limb(Kn, An);  // cẳng chân

  AN.groups = [
    { id: 'head',    vi: 'Đầu & Mặt',        color: '#ff9966' },
    { id: 'neck',    vi: 'Cổ',               color: '#ffd24d' },
    { id: 'chest',   vi: 'Ngực',             color: '#ff5d8f' },
    { id: 'abdomen', vi: 'Bụng',             color: '#3ddc97' },
    { id: 'back',    vi: 'Lưng',             color: '#4dabf7' },
    { id: 'shoulder',vi: 'Vai',              color: '#b197fc' },
    { id: 'arm',     vi: 'Cánh tay',         color: '#ff6b6b' },
    { id: 'forearm', vi: 'Cẳng tay',         color: '#f783ac' },
    { id: 'hand',    vi: 'Bàn tay',          color: '#f06595' },
    { id: 'hip',     vi: 'Hông & Mông',      color: '#20c997' },
    { id: 'thigh',   vi: 'Đùi',              color: '#ffa94d' },
    { id: 'leg',     vi: 'Cẳng chân',        color: '#a9e34b' },
    { id: 'foot',    vi: 'Bàn chân',         color: '#74c0fc' }
  ];

  const loop = (n, fn) => Array.from({ length: n }, (_, i) => fn((2 * Math.PI * i) / n));

  /* ---- một số đường dẫn dùng chung ---- */
  const rectusSeg = (ya, yb) => path([
    Tc(73, ya, 13, 0.011, 0.014), Tc(73, (ya + yb) / 2, 14, 0.016, 0.014), Tc(73, yb, 13, 0.011, 0.014)
  ], { tend: [0.22, 0.22], es: 0.7 });

  const latStrip = (pts) => path(
    pts.map(([phi, y]) => Tv(phi, y, 0.042, 0.007)).concat([W(P(0.19, 1.372, -0.012, -0.25, 0.1, -1), 0.02, 0.01)]),
    { tend: [0.04, 0.12], lift: 0.014, es: 0.45 }
  );

  AN.muscles.push(...[
  /* ============================ ĐẦU & MẶT ============================ */
  { id: 'frontalis', g: 'head', layer: 1, vi: 'Cơ trán', la: 'Occipitofrontalis (bụng trán)', en: 'Frontalis',
    o: 'Cân mũ sọ (galea aponeurotica)', i: 'Da vùng lông mày và gốc mũi',
    a: 'Nhướn lông mày, tạo nếp nhăn ngang trán (ngạc nhiên).', n: 'Thần kinh mặt (VII) – nhánh thái dương',
    paths: () => [path([
      W(hp(0.3, 1.1, 1, 0.003), 0.03, 0.004), W(hp(0.32, 0.65, 1, 0.003), 0.03, 0.004), W(hp(0.33, 0.28, 1, 0.003), 0.03, 0.004)
    ], { tend: [0.3, 0.05], es: 0.5, lift: 0 })] },

  { id: 'orb_oculi', g: 'head', layer: 1, vi: 'Cơ vòng mắt', la: 'Orbicularis oculi', en: 'Orbicularis oculi',
    o: 'Xương trán, xương hàm trên (quanh hốc mắt), dây chằng mi trong', i: 'Da quanh mi mắt và lông mày',
    a: 'Nhắm mắt (nhẹ và mạnh), chớp mắt, dẫn lưu nước mắt.', n: 'Thần kinh mặt (VII)',
    paths: () => [path(loop(12, (t) => W(hp(0.33 + 0.24 * Math.cos(t), 0.12 + 0.15 * Math.sin(t), 1, 0.002), 0.006, 0.004)), { closed: true, lift: 0 })] },

  { id: 'orb_oris', g: 'head', layer: 1, vi: 'Cơ vòng miệng', la: 'Orbicularis oris', en: 'Orbicularis oris', mid: true,
    o: 'Các cơ quanh miệng, xương hàm trên & hàm dưới (gần đường giữa)', i: 'Da và niêm mạc môi',
    a: 'Khép môi, chúm môi (huýt sáo, hôn), nói và ăn uống.', n: 'Thần kinh mặt (VII)',
    paths: () => [path(loop(14, (t) => W(hp(0.3 * Math.cos(t), -0.9 + 0.1 * Math.sin(t), 1, 0.002), 0.007, 0.006)), { closed: true, lift: 0 })] },

  { id: 'zygomaticus', g: 'head', layer: 1, vi: 'Cơ gò má lớn', la: 'Zygomaticus major', en: 'Zygomaticus major',
    o: 'Mặt ngoài xương gò má', i: 'Khóe miệng (hoà vào cơ vòng miệng)',
    a: 'Kéo khóe miệng lên trên và ra ngoài – cơ của nụ cười.', n: 'Thần kinh mặt (VII)',
    paths: () => [path([
      W(hp(0.85, 0.0, 0.75, 0.002), 0.006, 0.004), W(hp(0.6, -0.45, 0.95, 0.002), 0.007, 0.005), W(hp(0.31, -0.88, 1, 0.002), 0.006, 0.004)
    ], { tend: [0.08, 0.1], es: 0.6, lift: 0 })] },

  { id: 'masseter', g: 'head', layer: 1, vi: 'Cơ cắn', la: 'Masseter', en: 'Masseter',
    o: 'Cung gò má (xương gò má & xương thái dương)', i: 'Góc hàm và mặt ngoài ngành xương hàm dưới',
    a: 'Nâng hàm dưới – khép hàm khi nhai. Rất khỏe so với kích thước.', n: 'Thần kinh hàm dưới (V3)',
    paths: () => [path([
      W(hp(1, -0.05, 0.15, 0.003), 0.02, 0.006), W(hp(1, -0.4, 0.0, 0.003), 0.022, 0.007), W(hp(0.9, -0.78, -0.2, 0.003), 0.018, 0.006)
    ], { tend: [0.1, 0.08], es: 0.6, lift: 0 })] },

  { id: 'temporalis', g: 'head', layer: 2, vi: 'Cơ thái dương', la: 'Temporalis', en: 'Temporalis',
    o: 'Hố thái dương và mạc thái dương', i: 'Mỏm vẹt xương hàm dưới',
    a: 'Nâng hàm dưới, kéo hàm ra sau (cơ nhai).', n: 'Thần kinh hàm dưới (V3)',
    paths: () => [path([
      W(hp(0.7, 1.0, 0.05, 0.001), 0.034, 0.005), W(hp(1, 0.55, 0.1, 0.001), 0.03, 0.006), W(hp(1, 0.1, 0.15, 0.001), 0.022, 0.006), W(hp(1, -0.08, 0.15, 0.001), 0.01, 0.004)
    ], { tend: [0.08, 0.2], es: 0.5, lift: 0 })] },

  /* ============================ CỔ ============================ */
  { id: 'scm', g: 'neck', layer: 1, vi: 'Cơ ức đòn chũm', la: 'Sternocleidomastoideus', en: 'Sternocleidomastoid',
    o: 'Cán xương ức và 1/3 trong xương đòn', i: 'Mỏm chũm xương thái dương và 1/2 ngoài đường gáy trên',
    a: 'Một bên: nghiêng đầu cùng bên, quay mặt sang bên đối diện. Hai bên: gập cột sống cổ và ngửa đầu nhẹ, nâng xương ức khi hít sâu.', n: 'Thần kinh phụ (XI) & nhánh C2–C3',
    paths: () => [path([
      W(tp(78, 1.492, 0.012), 0.014, 0.008), W(tp(55, 1.54, 0.012), 0.013, 0.01), W(tp(35, 1.585, 0.012), 0.012, 0.009), W(hp(0.8, -0.35, -0.38, 0.006), 0.01, 0.006)
    ], { tend: [0.1, 0.12], es: 0.5 })] },

  { id: 'levator_scap', g: 'neck', layer: 2, vi: 'Cơ nâng vai', la: 'Levator scapulae', en: 'Levator scapulae',
    o: 'Mỏm ngang đốt sống cổ C1–C4', i: 'Góc trên xương vai',
    a: 'Nâng xương vai (nhún vai), xoay xương vai xuống dưới; nghiêng cổ cùng bên.', n: 'Thần kinh vai lưng (C5) & C3–C4',
    paths: () => [path([
      Tc(-68, 1.575, 11, 0.007, 0.006), Tc(-58, 1.515, 11, 0.008, 0.007), Tc(-52, 1.455, 10, 0.007, 0.008)
    ], { tend: [0.1, 0.1] })] },

  { id: 'sternohyoid', g: 'neck', layer: 2, vi: 'Cơ ức móng', la: 'Sternohyoideus', en: 'Sternohyoid',
    o: 'Mặt sau cán xương ức và đầu trong xương đòn', i: 'Thân xương móng',
    a: 'Hạ xương móng sau khi nuốt – nhóm cơ dưới móng.', n: 'Quai thần kinh cổ (C1–C3)',
    paths: () => [path([
      Tc(80, 1.497, 7, 0.004, 0.006), Tc(86, 1.532, 7, 0.004, 0.006), Tc(88, 1.563, 6, 0.004, 0.006)
    ], { tend: [0.1, 0.1] })] },

  { id: 'scalenes', g: 'neck', layer: 3, vi: 'Các cơ bậc thang (trước, giữa, sau)', la: 'Scalenus anterior, medius et posterior', en: 'Scalenes',
    o: 'Mỏm ngang đốt sống cổ C2–C7 (trước: C3–C6; giữa: C2–C7; sau: C5–C7)', i: 'Xương sườn I (cơ bậc thang trước & giữa) và xương sườn II (cơ bậc thang sau)',
    a: 'Nâng hai xương sườn trên khi hít vào (cơ hô hấp phụ), nghiêng cổ cùng bên.', n: 'Nhánh trước thần kinh cổ C3–C8',
    paths: () => [path([
      Tc(14, 1.57, 9, 0.006, 0.0), Tc(20, 1.525, 9, 0.007, 0.0), Tc(28, 1.487, 9, 0.006, 0.0)
    ], { tend: [0.1, 0.12] })] },

  /* ============================ NGỰC ============================ */
  { id: 'pec_major', g: 'chest', layer: 1, vi: 'Cơ ngực lớn', la: 'Pectoralis major', en: 'Pectoralis major',
    o: 'Phần đòn: 1/2 trong xương đòn. Phần ức–sườn: xương ức, sụn sườn 1–6, bao cơ thẳng bụng', i: 'Mép ngoài rãnh gian củ (rãnh nhị đầu) xương cánh tay',
    a: 'Khép, gập và xoay trong cánh tay. Phần đòn gập cánh tay; phần ức–sườn kéo cánh tay xuống (leo trèo, đẩy).', n: 'Thần kinh ngực ngoài và ngực trong (C5–T1)',
    paths: () => [
      path([Tv(84, 1.3, 0.075, 0.016), Tv(62, 1.325, 0.058, 0.018), Tv(38, 1.35, 0.04, 0.016), Tv(14, 1.37, 0.028, 0.014), W(U(0.13, 0.038, 0.012), 0.02, 0.013)], { tend: [0.03, 0.08], es: 0.5, lift: 0.016 }),
      path([Tv(80, 1.435, 0.022, 0.012), Tv(60, 1.428, 0.026, 0.013), Tv(38, 1.41, 0.026, 0.013), W(U(0.1, 0.036, 0.016), 0.02, 0.012)], { tend: [0.03, 0.08], es: 0.5, lift: 0.016 })
    ] },

  { id: 'pec_minor', g: 'chest', layer: 2, vi: 'Cơ ngực bé', la: 'Pectoralis minor', en: 'Pectoralis minor',
    o: 'Mặt ngoài xương sườn 3–5', i: 'Mỏm quạ xương vai',
    a: 'Kéo xương vai ra trước và xuống dưới; nâng xương sườn khi hít vào mạnh.', n: 'Thần kinh ngực trong (C8–T1)',
    paths: () => [path([
      Tc(64, 1.26, 0.03, 0.007, 0.004), Tc(46, 1.31, 0.025, 0.007, 0.004), Tc(33, 1.37, 0.02, 0.006, 0.004), W(P(0.13, 1.412, 0.05, 0.3, 0.3, 0.9), 0.012, 0.007)
    ], { tend: [0.06, 0.1] })] },

  { id: 'serratus', g: 'chest', layer: 2, vi: 'Cơ răng trước', la: 'Serratus anterior', en: 'Serratus anterior',
    o: 'Mặt ngoài 8–9 xương sườn đầu tiên (các răng cưa)', i: 'Bờ trong (bờ cột sống) xương vai',
    a: 'Kéo xương vai ra trước và áp vào lồng ngực (động tác đấm); xoay xương vai lên khi giơ tay quá đầu.', n: 'Thần kinh ngực dài (C5–C7)',
    paths: () => [0, 1, 2, 3].map((i) => path([
      Tv(-50, 1.405 - 0.03 * i, 0.014, 0.008, 0.008), Tv(-15, 1.375 - 0.035 * i, 0.014, 0.009, 0.008),
      Tv(15, 1.335 - 0.04 * i, 0.014, 0.009, 0.008), Tv(38, 1.3 - 0.045 * i, 0.013, 0.008, 0.008)
    ], { tend: [0.08, 0.1] })) },

  /* ============================ BỤNG ============================ */
  { id: 'rectus_abd', g: 'abdomen', layer: 1, vi: 'Cơ thẳng bụng', la: 'Rectus abdominis', en: 'Rectus abdominis',
    o: 'Xương mu (giữa khớp mu và củ mu)', i: 'Sụn sườn 5–7 và mỏm mũi kiếm xương ức',
    a: 'Gập thân (cúi người), kéo khung chậu lên, ép bụng. Các múi "6 múi" là do các vạch gân ngang.', n: 'Thần kinh gian sườn T7–T12',
    paths: () => [[1.265, 1.195], [1.188, 1.128], [1.121, 1.06], [1.053, 0.985], [0.978, 0.9]].map(([a, b]) => rectusSeg(a, b)) },

  { id: 'ext_oblique', g: 'abdomen', layer: 1, vi: 'Cơ chéo bụng ngoài', la: 'Obliquus externus abdominis', en: 'External oblique',
    o: 'Mặt ngoài xương sườn 5–12', i: 'Mào chậu, đường trắng (qua cân cơ)',
    a: 'Xoay thân sang bên đối diện, nghiêng thân cùng bên, gập thân khi co cả hai bên.', n: 'Thần kinh gian sườn dưới T7–T11 và thần kinh dưới sườn (T12)',
    paths: () => {
      const s = (pts, tend) => path(pts.map(([phi, y]) => Tv(phi, y, 0.032, 0.008, 0.01)), { tend: tend || [0.02, 0.3], es: 0.55 });
      return [
        s([[22, 1.29], [42, 1.22], [62, 1.14]]), s([[14, 1.22], [34, 1.13], [56, 1.04]]),
        s([[6, 1.15], [26, 1.05], [48, 0.97]]), s([[-6, 1.2], [-2, 1.1], [4, 1.0]], [0.05, 0.1])
      ];
    } },

  { id: 'int_oblique', g: 'abdomen', layer: 2, vi: 'Cơ chéo bụng trong', la: 'Obliquus internus abdominis', en: 'Internal oblique',
    o: 'Mào chậu, mạc ngực–thắt lưng, 2/3 ngoài dây chằng bẹn', i: 'Xương sườn 10–12, đường trắng',
    a: 'Xoay thân cùng bên, nghiêng thân, ép bụng. Sợi chạy vuông góc với cơ chéo ngoài.', n: 'Thần kinh gian sườn T7–T12, chậu–hạ vị, chậu–bẹn',
    paths: () => {
      const s = (pts) => path(pts.map(([phi, y]) => Tv(phi, y, 0.034, 0.007, 0.004)), { tend: [0.05, 0.25], es: 0.55 });
      return [s([[2, 1.0], [30, 1.07], [56, 1.13]]), s([[-5, 1.05], [22, 1.13], [50, 1.2]]), s([[10, 1.12], [38, 1.2], [60, 1.26]])];
    } },

  { id: 'transversus', g: 'abdomen', layer: 3, vi: 'Cơ ngang bụng', la: 'Transversus abdominis', en: 'Transversus abdominis',
    o: 'Mặt trong sụn sườn 7–12, mạc ngực–thắt lưng, mào chậu', i: 'Đường trắng, xương mu',
    a: 'Ép và giữ chặt các tạng bụng như một "đai bảo hộ", ổn định cột sống thắt lưng.', n: 'Thần kinh gian sườn T7–L1',
    paths: () => [path([
      Tv(-20, 1.1, 0.055, 0.006, 0.0), Tv(10, 1.1, 0.055, 0.006, 0.0), Tv(45, 1.09, 0.055, 0.006, 0.0), Tv(68, 1.08, 0.055, 0.006, 0.0)
    ], { tend: [0.05, 0.2], es: 0.6 })] },

  /* ============================ LƯNG ============================ */
  { id: 'trapezius', g: 'back', layer: 1, vi: 'Cơ thang', la: 'Trapezius', en: 'Trapezius',
    o: 'Xương chẩm, dây chằng gáy, gai sống C7–T12', i: '1/3 ngoài xương đòn, mỏm cùng vai và gai vai',
    a: 'Phần trên nâng vai; phần giữa kéo xương vai vào trong; phần dưới hạ xương vai. Giúp xoay xương vai khi giơ tay.', n: 'Thần kinh phụ (XI) và nhánh C3–C4',
    paths: () => [
      path([Tc(-86, 1.605, 13, 0.009), Tc(-70, 1.552, 15, 0.009), Tc(-40, 1.5, 18, 0.009), Tc(-14, 1.468, 16, 0.009), W(P(0.185, 1.488, -0.008, 0.3, 1, -0.2), 0.016, 0.009)], { lift: 0.02, tend: [0.08, 0.08], es: 0.5 }),
      path([Tv(-86, 1.41, 0.04, 0.009), Tv(-66, 1.42, 0.036, 0.009), Tv(-44, 1.44, 0.03, 0.009), Tv(-26, 1.45, 0.022, 0.009), W(P(0.165, 1.47, -0.03, 0.3, 0.8, -0.5), 0.016, 0.008)], { lift: 0.02, tend: [0.1, 0.08], es: 0.5 }),
      path([Tv(-86, 1.17, 0.025, 0.009), Tv(-76, 1.27, 0.03, 0.009), Tv(-58, 1.36, 0.032, 0.009), Tv(-40, 1.425, 0.026, 0.009)], { lift: 0.02, tend: [0.12, 0.06], es: 0.5 })
    ] },

  { id: 'latissimus', g: 'back', layer: 1, vi: 'Cơ lưng rộng', la: 'Latissimus dorsi', en: 'Latissimus dorsi',
    o: 'Gai sống T7–L5, mạc ngực–thắt lưng, mào chậu, xương sườn 10–12', i: 'Rãnh gian củ (rãnh nhị đầu) xương cánh tay',
    a: 'Duỗi, khép và xoay trong cánh tay (động tác kéo xà, bơi, chèo). Cơ rộng nhất của cơ thể.', n: 'Thần kinh ngực lưng (C6–C8)',
    paths: () => [
      latStrip([[-84, 1.31], [-50, 1.33], [-22, 1.35], [-4, 1.355]]),
      latStrip([[-84, 1.22], [-55, 1.26], [-25, 1.31], [-6, 1.34]]),
      latStrip([[-82, 1.12], [-55, 1.18], [-25, 1.27], [-8, 1.325]]),
      latStrip([[-70, 1.03], [-45, 1.11], [-20, 1.22], [-8, 1.3]])
    ] },

  { id: 'rhomboid', g: 'back', layer: 2, vi: 'Cơ trám', la: 'Rhomboideus major & minor', en: 'Rhomboids',
    o: 'Gai sống C7–T5', i: 'Bờ trong xương vai',
    a: 'Kéo xương vai vào trong và nâng lên (động tác "ưỡn ngực"), giữ xương vai áp vào lồng ngực.', n: 'Thần kinh vai lưng (C4–C5)',
    paths: () => [
      path([Tv(-85, 1.44, 0.016, 0.006, 0.008), Tv(-64, 1.38, 0.016, 0.006, 0.008)], { tend: [0.15, 0.15] }),
      path([Tv(-85, 1.375, 0.028, 0.007, 0.008), Tv(-66, 1.3, 0.028, 0.007, 0.008)], { tend: [0.15, 0.15] })
    ] },

  { id: 'erector', g: 'back', layer: 2, vi: 'Cơ dựng sống', la: 'Erector spinae', en: 'Erector spinae',
    o: 'Xương cùng, mào chậu, gai sống đốt sống thắt lưng', i: 'Xương sườn, mỏm ngang các đốt sống, xương chẩm',
    a: 'Duỗi và nghiêng cột sống, giữ thân người thẳng. Nhóm gồm cơ chậu sườn, cơ dài và cơ gai.', n: 'Nhánh sau của các thần kinh gai sống',
    paths: () => [path([
      Tc(-79, 0.93, 10, 0.01), Tc(-77, 1.05, 11, 0.014), Tc(-77, 1.2, 9, 0.013), Tc(-80, 1.33, 7, 0.011), Tc(-84, 1.45, 5, 0.008), Tc(-86, 1.52, 4, 0.006)
    ], { tend: [0.06, 0.06], es: 0.5 })] },

  { id: 'quad_lumb', g: 'back', layer: 3, vi: 'Cơ vuông thắt lưng', la: 'Quadratus lumborum', en: 'Quadratus lumborum',
    o: 'Mào chậu và dây chằng chậu–thắt lưng', i: 'Xương sườn 12 và mỏm ngang L1–L4',
    a: 'Nghiêng thân sang bên, hạ xương sườn 12 khi thở, ổn định cột sống thắt lưng.', n: 'Thần kinh T12–L4',
    paths: () => [path([Tc(-62, 0.99, 7, 0.006, 0.0), Tc(-62, 1.08, 8, 0.007, 0.0), Tc(-62, 1.17, 7, 0.006, 0.0)], { tend: [0.12, 0.12] })] },

  /* ============================ VAI ============================ */
  { id: 'delt_ant', g: 'shoulder', layer: 1, vi: 'Cơ delta – bó trước', la: 'Deltoideus (pars clavicularis)', en: 'Anterior deltoid',
    o: '1/3 ngoài xương đòn', i: 'Lồi củ delta xương cánh tay',
    a: 'Gập cánh tay (giơ ra trước) và xoay trong.', n: 'Thần kinh nách (C5–C6)',
    paths: () => [path([
      W(P(0.14, 1.478, 0.045, 0.2, 0.5, 1), 0.016, 0.01), W(P(0.205, 1.458, 0.045, 0.4, 0.4, 0.9), 0.024, 0.014), W(U(0.18, 0.042, 0.02), 0.026, 0.016), W(U(0.33, 0.036, 0.028), 0.01, 0.008)
    ], { tend: [0.05, 0.12], es: 0.5 })] },

  { id: 'delt_mid', g: 'shoulder', layer: 1, vi: 'Cơ delta – bó giữa', la: 'Deltoideus (pars acromialis)', en: 'Lateral deltoid',
    o: 'Mỏm cùng vai', i: 'Lồi củ delta xương cánh tay',
    a: 'Dạng cánh tay (giơ sang bên) từ 15° đến 90°.', n: 'Thần kinh nách (C5–C6)',
    paths: () => [path([
      W(P(0.195, 1.485, -0.004, 0.3, 1, 0), 0.02, 0.01), W(U(0.05, 0.0, 0.054), 0.03, 0.016), W(U(0.2, 0, 0.05), 0.03, 0.016), W(U(0.34, 0, 0.04), 0.01, 0.008)
    ], { tend: [0.05, 0.12], es: 0.5 })] },

  { id: 'delt_post', g: 'shoulder', layer: 1, vi: 'Cơ delta – bó sau', la: 'Deltoideus (pars spinalis)', en: 'Posterior deltoid',
    o: 'Gai xương vai', i: 'Lồi củ delta xương cánh tay',
    a: 'Duỗi cánh tay (đưa ra sau) và xoay ngoài.', n: 'Thần kinh nách (C5–C6)',
    paths: () => [path([
      W(P(0.1, 1.448, -0.075, 0, 0.5, -1), 0.018, 0.01), W(P(0.2, 1.462, -0.05, 0.4, 0.4, -0.9), 0.024, 0.014), W(U(0.12, -0.042, 0.02), 0.026, 0.016), W(U(0.34, -0.034, 0.03), 0.01, 0.008)
    ], { tend: [0.05, 0.12], es: 0.5 })] },

  { id: 'supraspinatus', g: 'shoulder', layer: 3, vi: 'Cơ trên gai', la: 'Supraspinatus', en: 'Supraspinatus',
    o: 'Hố trên gai xương vai', i: 'Củ lớn xương cánh tay (mặt trên)',
    a: 'Khởi động dạng cánh tay (0–15°), giữ chỏm xương cánh tay trong ổ chảo. Thuộc "chóp xoay"; hay bị rách.', n: 'Thần kinh trên vai (C5–C6)',
    paths: () => [path([
      W(tp(-62, 1.445, 0.006), 0.018, 0.009), W(tp(-35, 1.462, 0.005), 0.018, 0.009), W(P(0.19, 1.468, -0.01, 0.2, 1, 0), 0.012, 0.008)
    ], { tend: [0.05, 0.2] })] },

  { id: 'infraspinatus', g: 'shoulder', layer: 2, vi: 'Cơ dưới gai', la: 'Infraspinatus', en: 'Infraspinatus',
    o: 'Hố dưới gai xương vai', i: 'Củ lớn xương cánh tay (mặt giữa)',
    a: 'Xoay ngoài cánh tay. Một cơ của "chóp xoay".', n: 'Thần kinh trên vai (C5–C6)',
    paths: () => [path([
      Tv(-66, 1.35, 0.034, 0.008, 0.01), Tv(-42, 1.385, 0.03, 0.008, 0.01), W(P(0.185, 1.43, -0.04, 0.2, 0.2, -1), 0.016, 0.008)
    ], { tend: [0.04, 0.18], es: 0.5 })] },

  { id: 'teres_minor', g: 'shoulder', layer: 2, vi: 'Cơ tròn bé', la: 'Teres minor', en: 'Teres minor',
    o: 'Bờ ngoài xương vai', i: 'Củ lớn xương cánh tay (mặt dưới)',
    a: 'Xoay ngoài cánh tay. Một cơ của "chóp xoay".', n: 'Thần kinh nách (C5–C6)',
    paths: () => [path([
      Tv(-42, 1.36, 0.014, 0.007, 0.01), Tv(-26, 1.385, 0.014, 0.007, 0.01), W(P(0.19, 1.418, -0.036, 0.3, 0.1, -1), 0.012, 0.007)
    ], { tend: [0.06, 0.15] })] },

  { id: 'teres_major', g: 'shoulder', layer: 2, vi: 'Cơ tròn lớn', la: 'Teres major', en: 'Teres major',
    o: 'Góc dưới xương vai', i: 'Mép trong rãnh gian củ xương cánh tay',
    a: 'Khép, xoay trong và duỗi cánh tay ("trợ thủ nhỏ" của cơ lưng rộng).', n: 'Thần kinh dưới vai dưới (C5–C7)',
    paths: () => [path([
      Tv(-48, 1.29, 0.018, 0.01, 0.01), Tv(-24, 1.32, 0.018, 0.01, 0.01), W(P(0.19, 1.355, -0.035, 0.1, 0.1, -1), 0.015, 0.009), W(U(0.18, -0.01, -0.025), 0.01, 0.008)
    ], { tend: [0.04, 0.15] })] },

  /* ============================ CÁNH TAY ============================ */
  { id: 'biceps', g: 'arm', layer: 1, vi: 'Cơ nhị đầu cánh tay', la: 'Biceps brachii', en: 'Biceps brachii',
    o: 'Đầu dài: củ trên ổ chảo. Đầu ngắn: mỏm quạ xương vai', i: 'Lồi củ xương quay và cân cơ nhị đầu',
    a: 'Gập khuỷu và ngửa cẳng tay (xoay lòng bàn tay lên trên, như vặn vít). Yếu hơn khi cẳng tay sấp.', n: 'Thần kinh cơ bì (C5–C6)',
    paths: () => [
      path([W(U(0.04, 0.032, 0.012), 0.01, 0.009), W(U(0.25, 0.039, 0.01), 0.018, 0.016), W(U(0.58, 0.041, 0.006), 0.022, 0.02), W(U(0.86, 0.034, 0.002), 0.012, 0.01), W(F(0.06, 0.026, -0.004), 0.006, 0.006)], { tend: [0.08, 0.12], es: 0.5 }),
      path([W(U(0.04, 0.03, -0.012), 0.01, 0.009), W(U(0.25, 0.037, -0.005), 0.016, 0.015), W(U(0.58, 0.04, -0.008), 0.02, 0.018), W(U(0.86, 0.034, -0.004), 0.011, 0.01), W(F(0.06, 0.026, -0.004), 0.006, 0.006)], { tend: [0.08, 0.12], es: 0.5 })
    ] },

  { id: 'brachialis', g: 'arm', layer: 2, vi: 'Cơ cánh tay', la: 'Brachialis', en: 'Brachialis',
    o: 'Nửa dưới mặt trước xương cánh tay', i: 'Lồi củ xương trụ và mỏm vẹt',
    a: 'Gập khuỷu – "cơ kéo" chủ lực của khuỷu, hoạt động ở mọi tư thế cẳng tay.', n: 'Thần kinh cơ bì (C5–C6), một phần thần kinh quay',
    paths: () => [path([
      W(U(0.4, 0.03, 0.024), 0.018, 0.01), W(U(0.75, 0.034, 0.022), 0.02, 0.011), W(U(0.97, 0.03, 0.014), 0.012, 0.008), W(F(0.06, 0.022, 0.0), 0.006, 0.006)
    ], { tend: [0.1, 0.15], es: 0.5 })] },

  { id: 'coracobrachialis', g: 'arm', layer: 2, vi: 'Cơ quạ cánh tay', la: 'Coracobrachialis', en: 'Coracobrachialis',
    o: 'Mỏm quạ xương vai', i: 'Giữa mặt trong thân xương cánh tay',
    a: 'Gập và khép cánh tay.', n: 'Thần kinh cơ bì (C5–C7)',
    paths: () => [path([
      W(P(0.13, 1.41, 0.046, 0.3, 0, 1), 0.009, 0.007), W(U(0.25, 0.02, -0.022), 0.01, 0.008), W(U(0.55, 0.012, -0.034), 0.009, 0.007)
    ], { tend: [0.12, 0.15] })] },

  { id: 'triceps', g: 'arm', layer: 1, vi: 'Cơ tam đầu cánh tay', la: 'Triceps brachii', en: 'Triceps brachii',
    o: 'Đầu dài: củ dưới ổ chảo. Đầu ngoài & đầu trong: mặt sau thân xương cánh tay', i: 'Mỏm khuỷu xương trụ',
    a: 'Duỗi khuỷu (đẩy, chống đẩy). Đầu dài còn duỗi và khép cánh tay.', n: 'Thần kinh quay (C6–C8)',
    paths: () => [
      path([W(P(0.15, 1.4, -0.04, 0.1, 0.3, -1), 0.012, 0.01), W(U(0.2, -0.038, -0.008), 0.02, 0.015), W(U(0.55, -0.042, -0.01), 0.024, 0.018), W(U(0.88, -0.034, -0.008), 0.014, 0.01), W(F(-0.01, -0.03, -0.004), 0.01, 0.008)], { tend: [0.06, 0.15], es: 0.5 }),
      path([W(U(0.22, -0.03, 0.026), 0.012, 0.011), W(U(0.5, -0.037, 0.022), 0.019, 0.016), W(U(0.85, -0.034, 0.004), 0.012, 0.01), W(F(-0.01, -0.03, 0.0), 0.01, 0.008)], { tend: [0.05, 0.15], es: 0.5 })
    ] },

  /* ============================ CẲNG TAY ============================ */
  { id: 'brachioradialis', g: 'forearm', layer: 1, vi: 'Cơ cánh tay quay', la: 'Brachioradialis', en: 'Brachioradialis',
    o: 'Mào trên lồi cầu ngoài xương cánh tay', i: 'Mỏm trâm xương quay',
    a: 'Gập khuỷu, nhất là khi cẳng tay ở tư thế trung gian (như cầm cốc nước).', n: 'Thần kinh quay (C5–C6)',
    paths: () => [path([
      W(U(0.8, 0.015, 0.032), 0.011, 0.01), W(F(0.05, 0.016, 0.038), 0.018, 0.014), W(F(0.25, 0.018, 0.034), 0.02, 0.014), W(F(0.58, 0.012, 0.026), 0.008, 0.006), W(F(0.95, 0.004, 0.02), 0.004, 0.004)
    ], { tend: [0.05, 0.35], es: 0.5 })] },

  { id: 'pron_teres', g: 'forearm', layer: 2, vi: 'Cơ sấp tròn', la: 'Pronator teres', en: 'Pronator teres',
    o: 'Đầu cánh tay: mỏm trên lồi cầu trong xương cánh tay; đầu trụ: mỏm vẹt xương trụ', i: 'Mặt ngoài giữa thân xương quay',
    a: 'Sấp cẳng tay (xoay lòng bàn tay xuống) và gập khuỷu nhẹ.', n: 'Thần kinh giữa (C6–C7)',
    paths: () => [path([
      W(F(-0.02, 0.02, -0.024), 0.01, 0.008), W(F(0.15, 0.027, 0.0), 0.014, 0.01), W(F(0.4, 0.022, 0.02), 0.011, 0.008), W(F(0.52, 0.014, 0.03), 0.006, 0.005)
    ], { tend: [0.1, 0.2] })] },

  { id: 'fcr', g: 'forearm', layer: 1, vi: 'Cơ gấp cổ tay quay', la: 'Flexor carpi radialis', en: 'Flexor carpi radialis',
    o: 'Mỏm trên lồi cầu trong xương cánh tay', i: 'Nền xương đốt bàn tay II (và III)',
    a: 'Gập và nghiêng quay (về phía ngón cái) cổ tay.', n: 'Thần kinh giữa (C6–C7)',
    paths: () => [path([
      W(F(-0.02, 0.026, -0.018), 0.008, 0.007), W(F(0.22, 0.034, -0.004), 0.014, 0.01), W(F(0.45, 0.029, 0.008), 0.006, 0.005), W(F(0.95, 0.017, 0.006), 0.004, 0.004), W(HA(0.22, 0.012, 0.004), 0.004, 0.004)
    ], { tend: [0.06, 0.5], es: 0.6 })] },

  { id: 'palmaris', g: 'forearm', layer: 1, vi: 'Cơ gan tay dài', la: 'Palmaris longus', en: 'Palmaris longus',
    o: 'Mỏm trên lồi cầu trong xương cánh tay', i: 'Cân gan tay',
    a: 'Gập cổ tay, căng cân gan tay. (Khoảng 15% người không có cơ này.)', n: 'Thần kinh giữa (C7–C8)',
    paths: () => [path([
      W(F(-0.02, 0.026, -0.025), 0.006, 0.005), W(F(0.25, 0.03, -0.014), 0.008, 0.007), W(F(0.95, 0.015, -0.002), 0.003, 0.003), W(HA(0.3, 0.012, -0.002), 0.004, 0.003)
    ], { tend: [0.05, 0.6], es: 0.6 })] },

  { id: 'fcu', g: 'forearm', layer: 1, vi: 'Cơ gấp cổ tay trụ', la: 'Flexor carpi ulnaris', en: 'Flexor carpi ulnaris',
    o: 'Mỏm trên lồi cầu trong xương cánh tay, mỏm khuỷu và bờ sau xương trụ', i: 'Xương đậu, xương móc, nền xương đốt bàn V',
    a: 'Gập và nghiêng trụ (về phía ngón út) cổ tay.', n: 'Thần kinh trụ (C7–T1)',
    paths: () => [path([
      W(F(-0.02, 0.0, -0.032), 0.01, 0.008), W(F(0.3, 0.012, -0.036), 0.014, 0.01), W(F(0.75, 0.002, -0.021), 0.007, 0.006), W(F(1.0, 0.0, -0.018), 0.004, 0.004)
    ], { tend: [0.06, 0.25], es: 0.6 })] },

  { id: 'fds', g: 'forearm', layer: 2, vi: 'Cơ gấp các ngón tay nông', la: 'Flexor digitorum superficialis', en: 'Flexor digitorum superficialis',
    o: 'Đầu cánh tay–trụ: mỏm trên lồi cầu trong, mỏm vẹt xương trụ; đầu quay: nửa trên bờ trước xương quay', i: 'Đốt giữa của 4 ngón tay (II–V)',
    a: 'Gập khớp liên đốt gần của ngón II–V, hỗ trợ gập cổ tay (nắm tay).', n: 'Thần kinh giữa (C7–T1)',
    paths: () => [path([
      W(F(0.0, 0.02, -0.012), 0.012, 0.009), W(F(0.35, 0.026, -0.004), 0.016, 0.01), W(F(0.7, 0.019, 0.0), 0.009, 0.007), W(F(1.0, 0.012, 0.0), 0.006, 0.005), W(HA(0.62, 0.012, 0.0), 0.006, 0.004)
    ], { tend: [0.05, 0.4], es: 0.6 })] },

  { id: 'ecrl', g: 'forearm', layer: 1, vi: 'Cơ duỗi cổ tay quay dài', la: 'Extensor carpi radialis longus', en: 'Extensor carpi radialis longus',
    o: 'Mào trên lồi cầu ngoài xương cánh tay', i: 'Nền xương đốt bàn tay II',
    a: 'Duỗi và nghiêng quay cổ tay.', n: 'Thần kinh quay (C6–C7)',
    paths: () => [path([
      W(U(0.88, -0.006, 0.038), 0.009, 0.008), W(F(0.08, -0.008, 0.04), 0.012, 0.01), W(F(0.35, -0.012, 0.034), 0.012, 0.009), W(F(0.99, -0.012, 0.018), 0.004, 0.004), W(HA(0.28, -0.012, 0.01), 0.004, 0.003)
    ], { tend: [0.05, 0.4], es: 0.6 })] },

  { id: 'ext_dig', g: 'forearm', layer: 1, vi: 'Cơ duỗi các ngón tay', la: 'Extensor digitorum', en: 'Extensor digitorum',
    o: 'Mỏm trên lồi cầu ngoài xương cánh tay (gân duỗi chung)', i: 'Cân duỗi (mu tay) của ngón II–V',
    a: 'Duỗi 4 ngón tay (xòe tay) và hỗ trợ duỗi cổ tay.', n: 'Nhánh sâu thần kinh quay – thần kinh gian cốt sau (C7–C8)',
    paths: () => [path([
      W(F(-0.01, -0.018, 0.032), 0.01, 0.008), W(F(0.3, -0.028, 0.022), 0.017, 0.01), W(F(0.55, -0.03, 0.01), 0.011, 0.007), W(F(1.0, -0.018, 0.004), 0.006, 0.004), W(HA(0.7, -0.016, 0.0), 0.014, 0.003)
    ], { tend: [0.06, 0.4], es: 0.6 })] },

  { id: 'ecu', g: 'forearm', layer: 1, vi: 'Cơ duỗi cổ tay trụ', la: 'Extensor carpi ulnaris', en: 'Extensor carpi ulnaris',
    o: 'Mỏm trên lồi cầu ngoài xương cánh tay và bờ sau xương trụ', i: 'Nền xương đốt bàn tay V',
    a: 'Duỗi và nghiêng trụ cổ tay.', n: 'Nhánh sâu thần kinh quay – thần kinh gian cốt sau (C7–C8)',
    paths: () => [path([
      W(F(0.0, -0.026, -0.022), 0.008, 0.007), W(F(0.35, -0.032, -0.024), 0.012, 0.008), W(F(0.99, -0.014, -0.018), 0.004, 0.004), W(HA(0.28, -0.012, -0.014), 0.004, 0.003)
    ], { tend: [0.05, 0.35], es: 0.6 })] },

  /* ============================ HÔNG & MÔNG ============================ */
  { id: 'glut_max', g: 'hip', layer: 1, vi: 'Cơ mông lớn', la: 'Gluteus maximus', en: 'Gluteus maximus',
    o: 'Mặt mông cánh chậu sau đường mông sau, mào chậu, mặt sau xương cùng–cụt và dây chằng cùng–ụ ngồi', i: 'Lồi củ mông xương đùi và dải chậu chày',
    a: 'Duỗi và xoay ngoài đùi (đứng dậy, leo cầu thang, chạy nước rút). Cơ lớn nhất cơ thể.', n: 'Thần kinh mông dưới (L5–S2)',
    paths: () => [
      // tạo dáng 2 khối mông tròn đầy chạy chéo xuống dưới–ra ngoài tới mấu chuyển & mặt sau đùi trên
      path([
        W(P(0.026, 0.99, -0.088, 0, 0.2, -1), 0.034, 0.018),
        W(P(0.082, 0.945, -0.118, 0.2, 0, -1), 0.056, 0.032),
        W(P(0.135, 0.89, -0.105, 0.5, -0.2, -0.85), 0.052, 0.03),
        W(TH(0.15, -0.045, 0.058), 0.024, 0.016)
      ], { tend: [0.05, 0.14], es: 0.55 }),
      path([
        W(P(0.022, 0.91, -0.095, 0, 0, -1), 0.038, 0.024),
        W(P(0.078, 0.87, -0.125, 0.15, -0.15, -0.98), 0.058, 0.036),
        W(P(0.105, 0.822, -0.102, 0.2, -0.45, -0.88), 0.052, 0.03),
        W(TH(0.24, -0.055, 0.042), 0.022, 0.015)
      ], { tend: [0.05, 0.16], es: 0.55 })
    ] },

  { id: 'glut_med', g: 'hip', layer: 2, vi: 'Cơ mông nhỡ', la: 'Gluteus medius', en: 'Gluteus medius',
    o: 'Mặt ngoài cánh chậu (giữa đường mông trước và sau)', i: 'Mặt ngoài mấu chuyển lớn',
    a: 'Dạng đùi; giữ thăng bằng khung chậu khi đứng một chân và khi đi.', n: 'Thần kinh mông trên (L4–S1)',
    paths: () => [path([
      Tc(-40, 1.0, 13, 0.01, 0.006), Tc(-12, 0.985, 15, 0.011, 0.006), W(P(0.18, 0.93, 0.0, 1, 0.1, 0), 0.024, 0.012), W(TH(0.02, 0.0, 0.092), 0.012, 0.008)
    ], { tend: [0.05, 0.15], es: 0.5 })] },

  { id: 'glut_min', g: 'hip', layer: 3, vi: 'Cơ mông bé', la: 'Gluteus minimus', en: 'Gluteus minimus',
    o: 'Mặt ngoài cánh chậu (dưới cơ mông nhỡ)', i: 'Mặt trước mấu chuyển lớn',
    a: 'Dạng và xoay trong đùi; ổn định khớp háng.', n: 'Thần kinh mông trên (L4–S1)',
    paths: () => [path([
      Tc(-30, 0.99, 10, 0.007, 0.0), Tc(-8, 0.96, 10, 0.007, 0.0), W(TH(0.0, 0.015, 0.082), 0.01, 0.007)
    ], { tend: [0.05, 0.2] })] },

  { id: 'tfl', g: 'hip', layer: 1, vi: 'Cơ căng mạc đùi', la: 'Tensor fasciae latae', en: 'Tensor fasciae latae',
    o: 'Gai chậu trước trên', i: 'Dải chậu chày → lồi cầu ngoài xương chày',
    a: 'Căng dải chậu chày; gập, dạng và xoay trong đùi.', n: 'Thần kinh mông trên (L4–L5)',
    paths: () => [path([
      Tc(40, 0.985, 10, 0.009, 0.012), W(TH(0.0, 0.025, 0.084), 0.016, 0.011), W(TH(0.15, 0.015, 0.084), 0.018, 0.012), W(TH(0.35, 0.005, 0.088), 0.012, 0.006), W(TH(0.9, 0.0, 0.07), 0.01, 0.004)
    ], { tend: [0.05, 0.55], es: 0.6 })] },

  { id: 'iliopsoas', g: 'hip', layer: 3, vi: 'Cơ thắt lưng chậu', la: 'Iliopsoas (psoas major + iliacus)', en: 'Iliopsoas',
    o: 'Hố chậu, thân và mỏm ngang đốt sống T12–L5', i: 'Mấu chuyển bé xương đùi',
    a: 'Gập đùi tại khớp háng (cơ gập háng mạnh nhất); gập thân khi nằm ngửa ngồi dậy.', n: 'Thần kinh đùi và nhánh thắt lưng (L1–L3)',
    paths: () => [path([
      Tc(72, 1.14, 8, 0.01, 0.0), Tc(62, 1.0, 12, 0.012, 0.0), W(TH(0.0, 0.035, 0.02), 0.016, 0.012), W(TH(0.15, 0.028, -0.025), 0.008, 0.007)
    ], { tend: [0.05, 0.12], es: 0.5 })] },

  { id: 'piriformis', g: 'hip', layer: 3, vi: 'Cơ hình lê', la: 'Piriformis', en: 'Piriformis',
    o: 'Mặt trước xương cùng', i: 'Bờ trên mấu chuyển lớn',
    a: 'Xoay ngoài đùi khi duỗi, dạng đùi khi gập; thần kinh tọa chạy gần hoặc xuyên qua cơ này.', n: 'Nhánh thần kinh cùng S1–S2',
    paths: () => [path([
      Tc(-82, 0.935, 8, 0.008, 0.0), Tc(-56, 0.9, 8, 0.009, 0.0), W(P(0.15, 0.895, -0.03, 0.3, 0.2, -1), 0.008, 0.007), W(TH(0.0, -0.03, 0.075), 0.006, 0.006)
    ], { tend: [0.05, 0.2] })] },

  /* ============================ ĐÙI ============================ */
  { id: 'rect_fem', g: 'thigh', layer: 1, vi: 'Cơ thẳng đùi', la: 'Rectus femoris', en: 'Rectus femoris',
    o: 'Gai chậu trước dưới', i: 'Xương bánh chè → củ chày (qua gân bánh chè)',
    a: 'Duỗi gối và gập đùi (là cơ duy nhất của nhóm tứ đầu bắc qua khớp háng).', n: 'Thần kinh đùi (L2–L4)',
    paths: () => [path([
      W(P(0.12, 0.97, 0.065, 0, 0.4, 1), 0.012, 0.01), W(TH(0.05, 0.052, 0.014), 0.018, 0.014), W(TH(0.35, 0.058, 0.01), 0.028, 0.022), W(TH(0.7, 0.052, 0.005), 0.026, 0.02), W(TH(0.95, 0.042, 0.0), 0.01, 0.008), W(TH(1.02, 0.046, 0.0), 0.012, 0.008)
    ], { tend: [0.08, 0.12], es: 0.5 })] },

  { id: 'vast_lat', g: 'thigh', layer: 1, vi: 'Cơ rộng ngoài', la: 'Vastus lateralis', en: 'Vastus lateralis',
    o: 'Mấu chuyển lớn và môi ngoài đường ráp xương đùi', i: 'Bờ ngoài xương bánh chè → củ chày',
    a: 'Duỗi gối. Là cơ lớn nhất trong nhóm tứ đầu đùi.', n: 'Thần kinh đùi (L2–L4)',
    paths: () => [path([
      W(TH(0.08, 0.02, 0.075), 0.02, 0.015), W(TH(0.35, 0.02, 0.07), 0.034, 0.022), W(TH(0.7, 0.016, 0.06), 0.03, 0.02), W(TH(0.95, 0.03, 0.036), 0.014, 0.01)
    ], { tend: [0.06, 0.12], es: 0.5 })] },

  { id: 'vast_med', g: 'thigh', layer: 1, vi: 'Cơ rộng trong', la: 'Vastus medialis', en: 'Vastus medialis',
    o: 'Đường liên mấu chuyển và môi trong đường ráp', i: 'Bờ trong xương bánh chè → củ chày',
    a: 'Duỗi gối; các sợi dưới ("giọt nước") ổn định xương bánh chè.', n: 'Thần kinh đùi (L2–L4)',
    paths: () => [path([
      W(TH(0.3, 0.025, -0.045), 0.016, 0.012), W(TH(0.6, 0.04, -0.044), 0.026, 0.022), W(TH(0.9, 0.04, -0.03), 0.018, 0.016), W(TH(1.0, 0.04, -0.012), 0.01, 0.008)
    ], { tend: [0.08, 0.1], es: 0.5 })] },

  { id: 'vast_int', g: 'thigh', layer: 3, vi: 'Cơ rộng giữa', la: 'Vastus intermedius', en: 'Vastus intermedius',
    o: 'Mặt trước và mặt ngoài thân xương đùi', i: 'Xương bánh chè → củ chày',
    a: 'Duỗi gối. Nằm sâu dưới cơ thẳng đùi.', n: 'Thần kinh đùi (L2–L4)',
    paths: () => [path([
      W(TH(0.15, 0.04, 0.0), 0.02, 0.01), W(TH(0.5, 0.045, 0.0), 0.026, 0.014), W(TH(0.92, 0.036, 0.0), 0.014, 0.008)
    ], { tend: [0.08, 0.12], es: 0.5 })] },

  { id: 'sartorius', g: 'thigh', layer: 1, vi: 'Cơ may', la: 'Sartorius', en: 'Sartorius',
    o: 'Gai chậu trước trên', i: 'Mặt trong đầu trên xương chày (chân ngỗng)',
    a: 'Gập, dạng và xoay ngoài đùi; gập gối – tư thế "ngồi xếp bằng". Cơ dài nhất cơ thể.', n: 'Thần kinh đùi (L2–L3)',
    paths: () => [path([
      W(TH(0.05, 0.058, 0.03), 0.01, 0.008), W(TH(0.3, 0.062, -0.012), 0.012, 0.009), W(TH(0.6, 0.032, -0.055), 0.012, 0.009), W(TH(0.85, -0.005, -0.062), 0.01, 0.008), W(LG(0.08, 0.002, -0.05), 0.007, 0.006)
    ], { tend: [0.04, 0.08], es: 0.6 })] },

  { id: 'gracilis', g: 'thigh', layer: 1, vi: 'Cơ thon', la: 'Gracilis', en: 'Gracilis',
    o: 'Ngành dưới xương mu', i: 'Mặt trong đầu trên xương chày (chân ngỗng)',
    a: 'Khép đùi, gập gối và xoay trong cẳng chân.', n: 'Thần kinh bịt (L2–L3)',
    paths: () => [path([
      W(P(0.03, 0.87, 0.04, -0.7, 0, 0.7), 0.01, 0.008), W(TH(0.2, 0.0, -0.055), 0.012, 0.009), W(TH(0.6, 0.0, -0.059), 0.013, 0.01), W(TH(0.95, -0.01, -0.046), 0.008, 0.007), W(LG(0.1, -0.01, -0.048), 0.006, 0.006)
    ], { tend: [0.05, 0.12], es: 0.6 })] },

  { id: 'pectineus', g: 'thigh', layer: 2, vi: 'Cơ lược', la: 'Pectineus', en: 'Pectineus',
    o: 'Đường lược xương mu', i: 'Đường lược xương đùi (dưới mấu chuyển bé)',
    a: 'Gập và khép đùi.', n: 'Thần kinh đùi, bịt (L2–L4)',
    paths: () => [path([
      W(P(0.06, 0.9, 0.045, -0.2, 0, 1), 0.014, 0.01), W(TH(0.1, 0.03, -0.04), 0.014, 0.01), W(TH(0.23, 0.0, -0.045), 0.008, 0.007)
    ], { tend: [0.1, 0.15] })] },

  { id: 'add_longus', g: 'thigh', layer: 2, vi: 'Cơ khép dài', la: 'Adductor longus', en: 'Adductor longus',
    o: 'Thân xương mu (dưới củ mu)', i: '1/3 giữa đường ráp xương đùi',
    a: 'Khép và gập nhẹ đùi.', n: 'Thần kinh bịt (L2–L4)',
    paths: () => [path([
      W(P(0.045, 0.885, 0.05, -0.3, 0, 0.9), 0.01, 0.008), W(TH(0.15, 0.005, -0.048), 0.016, 0.012), W(TH(0.4, -0.012, -0.048), 0.022, 0.014), W(TH(0.55, -0.025, -0.04), 0.01, 0.008)
    ], { tend: [0.08, 0.15], es: 0.5 })] },

  { id: 'add_magnus', g: 'thigh', layer: 2, vi: 'Cơ khép lớn', la: 'Adductor magnus', en: 'Adductor magnus',
    o: 'Ngành ngồi–mu và ụ ngồi', i: 'Đường ráp và củ cơ khép xương đùi',
    a: 'Khép đùi mạnh; phần sau (kiểu cơ gân kheo) duỗi háng.', n: 'Thần kinh bịt và tọa (L2–L4)',
    paths: () => [path([
      W(P(0.065, 0.88, -0.06, 0, 0, -1), 0.014, 0.01), W(TH(0.2, -0.02, -0.055), 0.026, 0.02), W(TH(0.5, -0.03, -0.05), 0.03, 0.02), W(TH(0.9, -0.025, -0.05), 0.012, 0.01)
    ], { tend: [0.08, 0.2], es: 0.5 })] },

  { id: 'biceps_fem', g: 'thigh', layer: 1, vi: 'Cơ nhị đầu đùi', la: 'Biceps femoris', en: 'Biceps femoris',
    o: 'Đầu dài: ụ ngồi. Đầu ngắn: đường ráp xương đùi', i: 'Chỏm xương mác',
    a: 'Duỗi háng, gập gối và xoay ngoài cẳng chân (nhóm cơ gân kheo).', n: 'Thần kinh tọa – nhánh chày & mác chung (L5–S2)',
    paths: () => [path([
      W(P(0.075, 0.885, -0.06, 0, 0, -1), 0.014, 0.01), W(TH(0.2, -0.06, 0.025), 0.018, 0.015), W(TH(0.55, -0.062, 0.03), 0.022, 0.017), W(TH(0.85, -0.046, 0.034), 0.012, 0.01), W(LG(0.0, -0.016, 0.043), 0.007, 0.006)
    ], { tend: [0.06, 0.15], es: 0.5 })] },

  { id: 'semitend', g: 'thigh', layer: 1, vi: 'Cơ bán gân', la: 'Semitendinosus', en: 'Semitendinosus',
    o: 'Ụ ngồi', i: 'Mặt trong đầu trên xương chày (chân ngỗng)',
    a: 'Duỗi háng, gập gối và xoay trong cẳng chân.', n: 'Thần kinh chày (L5–S2)',
    paths: () => [path([
      W(P(0.07, 0.88, -0.065, 0, 0, -1), 0.012, 0.01), W(TH(0.25, -0.06, -0.015), 0.016, 0.014), W(TH(0.6, -0.058, -0.02), 0.014, 0.012), W(TH(0.92, -0.04, -0.035), 0.006, 0.005), W(LG(0.1, -0.02, -0.04), 0.005, 0.005)
    ], { tend: [0.05, 0.4], es: 0.6 })] },

  { id: 'semimemb', g: 'thigh', layer: 2, vi: 'Cơ bán màng', la: 'Semimembranosus', en: 'Semimembranosus',
    o: 'Ụ ngồi', i: 'Lồi cầu trong xương chày',
    a: 'Duỗi háng, gập gối và xoay trong cẳng chân.', n: 'Thần kinh chày (L5–S2)',
    paths: () => [path([
      W(P(0.07, 0.885, -0.065, 0, 0, -1), 0.012, 0.01), W(TH(0.3, -0.05, -0.035), 0.018, 0.014), W(TH(0.7, -0.048, -0.045), 0.022, 0.016), W(LG(0.03, -0.02, -0.042), 0.008, 0.007)
    ], { tend: [0.2, 0.15], es: 0.5 })] },

  /* ============================ CẲNG CHÂN ============================ */
  { id: 'tib_ant', g: 'leg', layer: 1, vi: 'Cơ chày trước', la: 'Tibialis anterior', en: 'Tibialis anterior',
    o: 'Lồi cầu ngoài và 2/3 trên mặt ngoài xương chày', i: 'Xương chêm trong và nền xương đốt bàn chân I',
    a: 'Gập mu bàn chân (kéo mũi chân lên) và lật trong bàn chân. Yếu cơ này gây "bàn chân rơi".', n: 'Thần kinh mác sâu (L4–L5)',
    paths: () => [path([
      W(LG(0.05, 0.028, 0.016), 0.012, 0.01), W(LG(0.3, 0.034, 0.004), 0.017, 0.012), W(LG(0.65, 0.03, -0.006), 0.01, 0.008), W(LG(0.9, 0.022, -0.01), 0.005, 0.004), W(P(0.1, 0.03, 0.055, 0, 0.6, 1), 0.005, 0.004)
    ], { tend: [0.05, 0.3], es: 0.6 })] },

  { id: 'edl', g: 'leg', layer: 2, vi: 'Cơ duỗi các ngón chân dài', la: 'Extensor digitorum longus', en: 'Extensor digitorum longus',
    o: 'Lồi cầu ngoài xương chày, 3/4 trên mặt trước xương mác và màng gian cốt', i: 'Mặt mu đốt giữa và đốt xa các ngón chân II–V (qua cân duỗi)',
    a: 'Duỗi các ngón chân và gập mu bàn chân.', n: 'Thần kinh mác sâu (L5–S1)',
    paths: () => [path([
      W(LG(0.05, 0.03, 0.04), 0.01, 0.008), W(LG(0.4, 0.028, 0.034), 0.012, 0.009), W(LG(0.9, 0.02, 0.016), 0.005, 0.004), W(P(0.115, 0.032, 0.09, 0, 1, 0.3), 0.01, 0.004), W(P(0.118, 0.022, 0.14, 0, 1, 0.3), 0.012, 0.003)
    ], { tend: [0.05, 0.4], es: 0.6 })] },

  { id: 'fib_long', g: 'leg', layer: 1, vi: 'Cơ mác dài', la: 'Fibularis (peroneus) longus', en: 'Fibularis longus',
    o: 'Chỏm và 2/3 trên thân xương mác', i: 'Xương chêm trong và nền xương đốt bàn chân I',
    a: 'Gập lòng bàn chân và lật ngoài bàn chân; giữ vòm bàn chân.', n: 'Thần kinh mác nông (L5–S1)',
    paths: () => [path([
      W(LG(0.04, 0.0, 0.046), 0.011, 0.009), W(LG(0.35, -0.005, 0.045), 0.016, 0.012), W(LG(0.7, -0.015, 0.036), 0.009, 0.007), W(LG(0.95, -0.02, 0.03), 0.005, 0.004), W(P(0.14, 0.03, 0.0, 1, 0, 0.1), 0.006, 0.004)
    ], { tend: [0.05, 0.3], es: 0.6 })] },

  { id: 'gastroc', g: 'leg', layer: 1, vi: 'Cơ bụng chân (cơ sinh đôi)', la: 'Gastrocnemius', en: 'Gastrocnemius',
    o: 'Hai lồi cầu xương đùi (mặt sau)', i: 'Xương gót, qua gân Achilles',
    a: 'Gập lòng bàn chân (kiễng chân, chạy, nhảy) và gập gối.', n: 'Thần kinh chày (S1–S2)',
    paths: () => [
      path([W(TH(0.98, -0.036, -0.02), 0.014, 0.012), W(LG(0.05, -0.04, -0.024), 0.02, 0.014), W(LG(0.22, -0.046, -0.02), 0.03, 0.022), W(LG(0.45, -0.036, -0.01), 0.018, 0.014), W(LG(0.62, -0.027, -0.004), 0.01, 0.007), W(LG(0.95, -0.02, 0.0), 0.006, 0.005), W(P(0.105, 0.035, -0.052, 0, 0, -1), 0.007, 0.005)], { tend: [0.04, 0.35], es: 0.6 }),
      path([W(TH(0.98, -0.036, 0.022), 0.014, 0.012), W(LG(0.05, -0.04, 0.024), 0.02, 0.014), W(LG(0.22, -0.046, 0.02), 0.028, 0.02), W(LG(0.45, -0.036, 0.01), 0.016, 0.013), W(LG(0.62, -0.027, 0.004), 0.01, 0.007), W(LG(0.95, -0.02, 0.0), 0.006, 0.005), W(P(0.105, 0.035, -0.052, 0, 0, -1), 0.007, 0.005)], { tend: [0.04, 0.35], es: 0.6 })
    ] },

  { id: 'soleus', g: 'leg', layer: 2, vi: 'Cơ dép', la: 'Soleus', en: 'Soleus',
    o: 'Chỏm xương mác và đường cơ dép xương chày', i: 'Xương gót, qua gân Achilles',
    a: 'Gập lòng bàn chân; giúp giữ thăng bằng khi đứng. Là "tim thứ hai" bơm máu tĩnh mạch từ chân về tim.', n: 'Thần kinh chày (S1–S2)',
    paths: () => [path([
      W(LG(0.1, -0.025, 0.014), 0.018, 0.012), W(LG(0.4, -0.036, 0.008), 0.028, 0.016), W(LG(0.65, -0.03, 0.002), 0.02, 0.012), W(LG(0.88, -0.022, 0.0), 0.008, 0.006), W(P(0.105, 0.04, -0.05, 0, 0, -1), 0.006, 0.005)
    ], { tend: [0.06, 0.3], es: 0.6 })] }
  ]);
})();
