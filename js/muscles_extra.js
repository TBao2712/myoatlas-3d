/* =====================================================================
 * muscles_extra.js — Cơ bổ sung đầy đủ (Đầu–Mặt–Cổ–Ngực–Bụng–Lưng,
 * Vai–Cánh tay–Cẳng tay–Bàn tay, Hông–Đùi–Cẳng chân–Bàn chân)
 * Bổ sung thêm ~74 cơ chuẩn theo giáo trình Giải phẫu học, nâng tổng
 * hệ cơ lên ~129 mục cơ có thể chọn & bóc lớp chi tiết.
 * ===================================================================== */
(function () {
  'use strict';
  const AN = window.AN;
  const { V, tp, hp, P, Tc, Tv, W, path } = AN.H;
  const { U, F, TH, LG, HM, FM } = AN.FR;

  const M = (id, g, layer, vi, la, en, o, i, a, n, paths, mid) =>
    AN.muscles.push({ id, g, layer, vi, la, en, o, i, a, n, paths, mid: !!mid });

  /* ============================ ĐẦU & MẶT ============================ */
  M('occipitalis', 'head', 1, 'Cơ chẩm', 'Occipitofrontalis (bụng chẩm)', 'Occipitalis',
    'Đường gáy trên xương chẩm và mỏm chũm xương thái dương', 'Cân mũ sọ',
    'Kéo da đầu ra sau, phối hợp cơ trán làm di động da đầu.', 'Thần kinh mặt (VII) – nhánh tai sau',
    () => [path([W(hp(0.32, -0.3, -1, 0.003), 0.026, 0.004), W(hp(0.32, 0.12, -1, 0.003), 0.028, 0.004), W(hp(0.3, 0.48, -0.95, 0.003), 0.024, 0.003)], { tend: [0.1, 0.3], lift: 0 })]);

  M('procerus', 'head', 1, 'Cơ tháp mũi', 'Procerus', 'Procerus',
    'Xương mũi và phần trên sụn mũi bên', 'Da vùng gian mày',
    'Kéo đầu trong lông mày xuống, tạo nếp nhăn ngang gốc mũi.', 'Thần kinh mặt (VII)',
    () => [path([W(hp(0, 0.25, 1, 0.004), 0.008, 0.003), W(hp(0, 0.0, 1, 0.005), 0.007, 0.003)], { tend: [0.1, 0.1], lift: 0 })], true);

  M('corrugator', 'head', 2, 'Cơ cau mày', 'Corrugator supercilii', 'Corrugator supercilii',
    'Đầu trong cung mày xương trán', 'Da vùng giữa lông mày',
    'Kéo lông mày vào trong và xuống dưới, tạo nếp nhăn dọc gian mày.', 'Thần kinh mặt (VII) – nhánh thái dương',
    () => [path([W(hp(0.1, 0.28, 1, 0.002), 0.005, 0.003), W(hp(0.38, 0.34, 0.96, 0.002), 0.005, 0.003)], { lift: 0 })]);

  M('nasalis', 'head', 1, 'Cơ mũi', 'Nasalis', 'Nasalis',
    'Xương hàm trên (trên răng nanh)', 'Sụn cánh mũi và cân sống mũi',
    'Nở hoặc thu hẹp lỗ mũi.', 'Thần kinh mặt (VII)',
    () => [path([W(hp(0.24, -0.35, 1, 0.003), 0.006, 0.003), W(hp(0.1, -0.22, 1.04, 0.004), 0.007, 0.003)], { lift: 0 })]);

  M('lev_labii_sup', 'head', 2, 'Cơ nâng môi trên', 'Levator labii superioris', 'Levator labii superioris',
    'Bờ dưới ổ mắt xương hàm trên', 'Da và cơ vòng miệng môi trên',
    'Nâng môi trên, làm sâu rãnh mũi–má.', 'Thần kinh mặt (VII) – nhánh má',
    () => [path([W(hp(0.35, -0.14, 1, 0.002), 0.008, 0.003), W(hp(0.24, -0.68, 1, 0.002), 0.008, 0.003)], { lift: 0 })]);

  M('zygomaticus_minor', 'head', 1, 'Cơ gò má bé', 'Zygomaticus minor', 'Zygomaticus minor',
    'Mặt ngoài xương gò má (trước cơ gò má lớn)', 'Môi trên, phía trong khóe miệng',
    'Nâng môi trên, làm sâu rãnh mũi–má.', 'Thần kinh mặt (VII)',
    () => [path([W(hp(0.68, -0.12, 0.88, 0.003), 0.005, 0.003), W(hp(0.28, -0.72, 1, 0.003), 0.005, 0.003)], { lift: 0 })]);

  M('risorius', 'head', 1, 'Cơ cười', 'Risorius', 'Risorius',
    'Mạc tuyến mang tai và mạc cơ cắn', 'Da vùng khóe miệng',
    'Kéo khóe miệng sang bên khi cười.', 'Thần kinh mặt (VII) – nhánh má',
    () => [path([W(hp(0.88, -0.62, 0.52, 0.003), 0.005, 0.003), W(hp(0.36, -0.84, 0.98, 0.003), 0.005, 0.003)], { lift: 0 })]);

  M('dep_anguli_oris', 'head', 1, 'Cơ hạ góc miệng', 'Depressor anguli oris', 'Depressor anguli oris',
    'Đường chéo mặt ngoài xương hàm dưới', 'Khóe miệng và cơ vòng miệng',
    'Kéo khóe miệng xuống dưới và ra ngoài (biểu cảm buồn).', 'Thần kinh mặt (VII) – nhánh bờ hàm dưới',
    () => [path([W(hp(0.45, -1.16, 0.8, 0.003), 0.009, 0.003), W(hp(0.33, -0.88, 0.98, 0.003), 0.006, 0.003)], { lift: 0 })]);

  M('dep_labii_inf', 'head', 1, 'Cơ hạ môi dưới', 'Depressor labii inferioris', 'Depressor labii inferioris',
    'Đường chéo xương hàm dưới (giữa cằm và lỗ cằm)', 'Da và niêm mạc môi dưới',
    'Kéo môi dưới xuống dưới và ra ngoài.', 'Thần kinh mặt (VII) – nhánh bờ hàm dưới',
    () => [path([W(hp(0.24, -1.18, 0.92, 0.003), 0.008, 0.003), W(hp(0.16, -0.96, 1, 0.003), 0.008, 0.003)], { lift: 0 })]);

  M('mentalis', 'head', 2, 'Cơ cằm', 'Mentalis', 'Mentalis',
    'Hố răng cửa vùng cằm xương hàm dưới', 'Da cằm',
    'Nâng da cằm, đẩy môi dưới ra trước (bĩu môi).', 'Thần kinh mặt (VII) – nhánh bờ hàm dưới',
    () => [path([W(hp(0.08, -1.04, 0.98, 0.002), 0.006, 0.004), W(hp(0.08, -1.2, 0.94, 0.002), 0.006, 0.004)], { lift: 0 })]);

  M('buccinator', 'head', 2, 'Cơ mút', 'Buccinator', 'Buccinator',
    'Mỏm huyệt răng vùng răng hàm trên & dưới, dải chân bướm–hàm', 'Khóe miệng (hòa vào cơ vòng miệng)',
    'Ép má vào răng giữ thức ăn khi nhai, thổi (cơ thổi kèn).', 'Thần kinh mặt (VII) – nhánh má',
    () => [path([W(hp(0.84, -0.58, 0.45, -0.002), 0.016, 0.004), W(hp(0.58, -0.74, 0.82, -0.002), 0.014, 0.004), W(hp(0.32, -0.86, 0.96, -0.002), 0.009, 0.004)], { lift: 0 })]);

  /* ============================ CỔ ============================ */
  M('platysma', 'neck', 2, 'Cơ bám da cổ', 'Platysma', 'Platysma',
    'Da và mạc vùng ngực trên (dưới xương đòn)', 'Bờ dưới xương hàm dưới và da quanh khóe miệng',
    'Căng da cổ, kéo khóe miệng và môi dưới xuống.', 'Thần kinh mặt (VII) – nhánh cổ',
    () => [path([Tc(45, 1.46, 18, 0.003, 0.015), Tc(46, 1.52, 16, 0.003, 0.015), Tc(48, 1.57, 14, 0.003, 0.012)], { tend: [0.1, 0.1] })]);

  M('digastric', 'neck', 2, 'Cơ nhị thân', 'Digastricus', 'Digastric',
    'Bụng sau: khuyết chũm xương thái dương; bụng trước: hố nhị thân hàm dưới', 'Gân trung gian neo vào xương móng',
    'Hạ hàm dưới (mở miệng) và nâng xương móng khi nuốt.', 'Bụng trước: TK hàm móng (V3); bụng sau: TK mặt (VII)',
    () => [path([W(P(0.015, 1.555, 0.072, 0, -1, 0.3), 0.006, 0.005), W(P(0.022, 1.538, 0.038, 0, -1, 0), 0.005, 0.004), W(P(0.056, 1.588, -0.018, 0.5, -0.5, -0.5), 0.006, 0.005)], { tend: [0.08, 0.08] })]);

  M('mylohyoid', 'neck', 3, 'Cơ hàm móng', 'Mylohyoideus', 'Mylohyoid',
    'Đường hàm móng mặt trong xương hàm dưới', 'Đường giữa sàn miệng và thân xương móng',
    'Nâng sàn miệng và xương móng khi nuốt, hỗ trợ hạ hàm dưới.', 'Thần kinh hàm móng (nhánh V3)',
    () => [path([W(P(0.006, 1.542, 0.044, 0, -1, 0), 0.016, 0.004), W(P(0.036, 1.556, 0.054, 0.4, -0.8, 0.2), 0.015, 0.004)], { lift: 0 })]);

  M('omohyoid', 'neck', 2, 'Cơ vai móng', 'Omohyoideus', 'Omohyoid',
    'Bờ trên xương vai (gần khuyết vai)', 'Bờ dưới thân xương móng',
    'Hạ và cố định xương móng khi nuốt và phát âm.', 'Quai thần kinh cổ (C1–C3)',
    () => [path([Tc(76, 1.542, 5, 0.004, 0.007), Tc(42, 1.505, 6, 0.004, 0.007), Tc(8, 1.462, 6, 0.004, 0.007)], { tend: [0.1, 0.1] })]);

  /* ============================ NGỰC & BỤNG ============================ */
  M('subclavius', 'chest', 2, 'Cơ dưới đòn', 'Subclavius', 'Subclavius',
    'Chỗ nối xương sườn I với sụn sườn I', 'Rãnh cơ dưới đòn ở mặt dưới xương đòn',
    'Kéo xương đòn xuống và vào trong, giữ vững khớp ức–đòn.', 'Thần kinh dưới đòn (C5–C6)',
    () => [path([W(P(0.045, 1.456, 0.072, 0, 0, 1), 0.007, 0.005), W(P(0.135, 1.466, 0.046, 0.3, 0, 1), 0.007, 0.005)], { tend: [0.1, 0.1] })]);

  M('intercostal_ext', 'chest', 2, 'Các cơ gian sườn ngoài', 'Musculi intercostales externi', 'External intercostals',
    'Bờ dưới xương sườn trên', 'Bờ trên xương sườn dưới (sợi chạy chếch xuống–ra trước)',
    'Nâng xương sườn, mở rộng lồng ngực khi hít vào.', 'Thần kinh gian sườn (T1–T11)',
    () => [1.39, 1.35, 1.31, 1.27, 1.23].map((y) => path([Tv(-20, y, 0.011, 0.004, -0.006), Tv(20, y - 0.01, 0.011, 0.004, -0.006), Tv(60, y - 0.018, 0.011, 0.004, -0.006)], { tend: [0.05, 0.05] })));

  M('intercostal_int', 'chest', 3, 'Các cơ gian sườn trong', 'Musculi intercostales interni', 'Internal intercostals',
    'Bờ trên xương sườn dưới và sụn sườn', 'Bờ dưới xương sườn trên (sợi chếch xuống–ra sau)',
    'Hạ xương sườn, hỗ trợ thở ra gắng sức.', 'Thần kinh gian sườn (T1–T11)',
    () => [1.38, 1.33, 1.28, 1.23].map((y) => path([Tv(10, y - 0.01, 0.01, 0.0035, -0.012), Tv(48, y - 0.004, 0.01, 0.0035, -0.012), Tv(76, y, 0.01, 0.0035, -0.012)], { tend: [0.05, 0.05] })));

  M('diaphragm', 'chest', 3, 'Cơ hoành', 'Diaphragma', 'Diaphragm',
    'Mỏm mũi kiếm xương ức, mặt trong 6 sụn–xương sườn dưới (VII–XII) và cột sống thắt lưng L1–L3', 'Trung tâm gân của cơ hoành',
    'Cơ hô hấp chính: hạ vòm hoành làm tăng thể tích lồng ngực (hít vào) và tăng áp lực ổ bụng.', 'Thần kinh hoành (C3–C5, chủ yếu C4)',
    () => [path([
      W(P(-0.115, 1.195, 0.0, 0, 1, 0), 0.068, 0.006), W(P(-0.055, 1.245, 0.01, 0, 1, 0), 0.074, 0.007),
      W(P(0.0, 1.238, 0.015, 0, 1, 0), 0.072, 0.007), W(P(0.055, 1.252, 0.01, 0, 1, 0), 0.074, 0.007),
      W(P(0.115, 1.195, 0.0, 0, 1, 0), 0.068, 0.006)
    ], { tend: [0.04, 0.04], es: 0.7 })], true);

  M('pyramidalis', 'abdomen', 2, 'Cơ tháp', 'Pyramidalis', 'Pyramidalis',
    'Mặt trước xương mu, trước cơ thẳng bụng', 'Đường trắng (giữa xương mu và rốn)',
    'Căng đường trắng (cơ nhỏ, có thể không có ở một số người).', 'Thần kinh dưới sườn (T12)',
    () => [path([Tc(82, 0.905, 9, 0.005, 0.008), Tc(86, 0.945, 4, 0.004, 0.008)], { tend: [0.08, 0.15] })]);

  /* ============================ LƯNG ============================ */
  M('splenius_capitis', 'back', 2, 'Cơ gối đầu', 'Splenius capitis', 'Splenius capitis',
    'Nửa dưới dây chằng gáy và mỏm gai C7–T3', 'Mỏm chũm và 1/3 ngoài đường gáy trên xương chẩm',
    'Ngửa đầu cổ (hai bên); nghiêng và xoay đầu cùng bên (một bên).', 'Nhánh sau thần kinh cổ (C3–C4)',
    () => [path([Tc(-82, 1.445, 9, 0.007, 0.006), Tc(-72, 1.515, 10, 0.007, 0.007), W(hp(0.55, -0.35, -0.78, 0.004), 0.011, 0.006)], { tend: [0.1, 0.1] })]);

  M('splenius_cervicis', 'back', 2, 'Cơ gối cổ', 'Splenius cervicis', 'Splenius cervicis',
    'Mỏm gai T3–T6', 'Mỏm ngang C1–C3',
    'Ngửa cổ, nghiêng và xoay cổ cùng bên.', 'Nhánh sau thần kinh cổ thấp (C5–C8)',
    () => [path([Tc(-82, 1.385, 7, 0.006, 0.005), Tc(-68, 1.47, 7, 0.006, 0.005), Tc(-60, 1.555, 6, 0.005, 0.005)], { tend: [0.1, 0.1] })]);

  M('serratus_post_sup', 'back', 2, 'Cơ răng sau trên', 'Serratus posterior superior', 'Serratus posterior superior',
    'Phần dưới dây chằng gáy, mỏm gai C7–T3', 'Bờ trên xương sườn II–V',
    'Nâng các xương sườn trên khi hít vào.', 'Thần kinh gian sườn (T2–T5)',
    () => [path([Tv(-85, 1.445, 0.022, 0.004, 0.003), Tv(-54, 1.395, 0.024, 0.004, 0.003)], { tend: [0.25, 0.1] })]);

  M('serratus_post_inf', 'back', 2, 'Cơ răng sau dưới', 'Serratus posterior inferior', 'Serratus posterior inferior',
    'Mỏm gai T11–L2 (qua mạc ngực–thắt lưng)', 'Bờ dưới 4 xương sườn dưới (IX–XII)',
    'Hạ và cố định các xương sườn dưới khi thở ra.', 'Thần kinh gian sườn (T9–T12)',
    () => [path([Tv(-84, 1.135, 0.028, 0.005, 0.006), Tv(-46, 1.195, 0.03, 0.005, 0.006)], { tend: [0.25, 0.1] })]);

  M('semispinalis_capitis', 'back', 3, 'Cơ bán gai đầu', 'Semispinalis capitis', 'Semispinalis capitis',
    'Mỏm ngang C4–T6', 'Giữa đường gáy trên và dưới xương chẩm',
    'Ngửa đầu cổ, xoay đầu sang bên đối diện.', 'Nhánh sau thần kinh cổ (C1–C6)',
    () => [path([Tc(-80, 1.39, 8, 0.007, 0.0), Tc(-78, 1.49, 9, 0.008, 0.0), W(hp(0.28, -0.35, -0.94, 0.002), 0.012, 0.006)], { tend: [0.1, 0.1] })]);

  M('multifidus', 'back', 3, 'Cơ nhiều chân', 'Multifidus', 'Multifidus',
    'Mặt sau xương cùng, gai chậu sau trên, mỏm khớp L1–L5, mỏm ngang T1–T12, mỏm khớp C4–C7', 'Mỏm gai đốt sống phía trên (cách 2–4 đốt)',
    'Duỗi, xoay cột sống sang bên đối diện và ổn định từng đốt sống.', 'Nhánh sau các thần kinh gai sống',
    () => [path([Tc(-86, 0.94, 5, 0.007, -0.004), Tc(-86, 1.12, 5, 0.007, -0.004), Tc(-86, 1.32, 4, 0.006, -0.004), Tc(-86, 1.48, 4, 0.005, -0.004)], { tend: [0.06, 0.06] })]);

  M('rect_cap_post_major', 'back', 3, 'Cơ thẳng đầu sau lớn', 'Rectus capitis posterior major', 'Rectus capitis posterior major',
    'Mỏm gai đốt trục (C2)', '1/3 giữa đường gáy dưới xương chẩm',
    'Ngửa đầu và xoay đầu cùng bên (thuộc tam giác dưới chẩm).', 'Thần kinh dưới chẩm (nhánh sau C1)',
    () => [path([W(P(0.004, 1.56, -0.044, 0, 0, -1), 0.005, 0.004), W(P(0.024, 1.592, -0.068, 0, -0.3, -1), 0.007, 0.004)], { lift: 0 })]);

  M('obl_cap_inf', 'back', 3, 'Cơ chéo đầu dưới', 'Obliquus capitis inferior', 'Obliquus capitis inferior',
    'Mỏm gai đốt trục (C2)', 'Mỏm ngang đốt đội (C1)',
    'Xoay đốt đội (C1) và xoay đầu cùng bên.', 'Thần kinh dưới chẩm (nhánh sau C1)',
    () => [path([W(P(0.004, 1.56, -0.044, 0, 0, -1), 0.005, 0.004), W(P(0.028, 1.576, -0.036, 0.3, 0, -1), 0.005, 0.004)], { lift: 0 })]);

  M('obl_cap_sup', 'back', 3, 'Cơ chéo đầu trên', 'Obliquus capitis superior', 'Obliquus capitis superior',
    'Mỏm ngang đốt đội (C1)', 'Xương chẩm (giữa đường gáy trên và dưới)',
    'Ngửa và nghiêng đầu sang cùng bên.', 'Thần kinh dưới chẩm (nhánh sau C1)',
    () => [path([W(P(0.028, 1.576, -0.036, 0.3, 0, -1), 0.005, 0.004), W(P(0.036, 1.6, -0.062, 0.3, -0.2, -1), 0.006, 0.004)], { lift: 0 })]);

  /* ============================ VAI & CẲNG TAY BỔ SUNG ============================ */
  M('subscapularis', 'shoulder', 3, 'Cơ dưới vai', 'Subscapularis', 'Subscapularis',
    'Hố dưới vai (mặt sườn xương vai)', 'Củ bé xương cánh tay và bao khớp vai',
    'Xoay trong cánh tay; giữ chỏm xương cánh tay trong ổ chảo (thuộc chóp xoay).', 'Các thần kinh dưới vai trên và dưới (C5–C7)',
    () => [path([W(P(0.088, 1.365, -0.076, 0, 0, 1), 0.028, 0.007), W(P(0.135, 1.395, -0.052, 0.2, 0, 1), 0.024, 0.007), W(U(0.06, 0.018, -0.008), 0.012, 0.007)], { tend: [0.06, 0.2] })]);

  M('anconeus', 'forearm', 2, 'Cơ khuỷu', 'Anconeus', 'Anconeus',
    'Mặt sau mỏm trên lồi cầu ngoài xương cánh tay', 'Mặt ngoài mỏm khuỷu và 1/4 trên mặt sau xương trụ',
    'Phụ duỗi khuỷu, căng bao khớp khuỷu và ổn định xương trụ.', 'Thần kinh quay (C7–C8)',
    () => [path([W(F(-0.02, -0.022, 0.02), 0.008, 0.005), W(F(0.16, -0.025, -0.008), 0.011, 0.005)], { tend: [0.1, 0.1] })]);

  M('supinator', 'forearm', 3, 'Cơ ngửa', 'Supinator', 'Supinator',
    'Mỏm trên lồi cầu ngoài, dây chằng vòng quay và mào cơ ngửa xương trụ', '1/3 trên xương quay (quanh cổ xương quay)',
    'Ngửa cẳng tay (xoay lòng bàn tay lên trên), nhất là khi duỗi khuỷu.', 'Nhánh sâu thần kinh quay – thần kinh gian cốt sau (C5–C6)',
    () => [path([W(F(0.04, -0.012, -0.008), 0.012, 0.006), W(F(0.16, 0.0, 0.02), 0.014, 0.006), W(F(0.28, 0.012, 0.018), 0.011, 0.005)], { tend: [0.1, 0.1] })]);

  M('pron_quadratus', 'forearm', 3, 'Cơ sấp vuông', 'Pronator quadratus', 'Pronator quadratus',
    '1/4 dưới mặt trước xương trụ', '1/4 dưới mặt trước xương quay',
    'Sấp cẳng tay chủ yếu; giữ chặt hai xương cẳng tay sát nhau.', 'Thần kinh gian cốt trước – nhánh thần kinh giữa (C8–T1)',
    () => [path([W(F(0.84, 0.008, -0.016), 0.014, 0.005), W(F(0.84, 0.008, 0.016), 0.014, 0.005)], { tend: [0.1, 0.1] })]);

  M('fdp', 'forearm', 3, 'Cơ gấp các ngón tay sâu', 'Flexor digitorum profundus', 'Flexor digitorum profundus',
    '3/4 trên mặt trước–trong xương trụ, mỏm vẹt và màng gian cốt', 'Nền đốt xa các ngón tay II–V (mặt gan tay)',
    'Gấp khớp liên đốt xa (và gần) của ngón II–V, hỗ trợ gấp cổ tay.', 'Ngón II–III: TK gian cốt trước (TK giữa); ngón IV–V: TK trụ (C8–T1)',
    () => [path([W(F(0.12, 0.01, -0.01), 0.014, 0.009), W(F(0.5, 0.012, -0.004), 0.015, 0.009), W(F(0.96, 0.008, 0.0), 0.007, 0.004), W(HM(0.11, 0.008, 0.0), 0.008, 0.003)], { tend: [0.06, 0.45] })]);

  M('fpl', 'forearm', 3, 'Cơ gấp ngón cái dài', 'Flexor pollicis longus', 'Flexor pollicis longus',
    'Mặt trước thân xương quay và màng gian cốt', 'Nền đốt xa ngón cái (mặt gan tay)',
    'Gấp khớp liên đốt ngón cái, hỗ trợ gấp bàn–ngón và cổ tay.', 'Thần kinh gian cốt trước – nhánh thần kinh giữa (C8–T1)',
    () => [path([W(F(0.22, 0.012, 0.014), 0.01, 0.007), W(F(0.65, 0.012, 0.015), 0.008, 0.006), W(HM(0.04, 0.012, 0.025), 0.004, 0.003), W(HM(0.095, 0.038, 0.058), 0.0035, 0.003)], { tend: [0.06, 0.45] })]);

  M('ecrb', 'forearm', 2, 'Cơ duỗi cổ tay quay ngắn', 'Extensor carpi radialis brevis', 'Extensor carpi radialis brevis',
    'Mỏm trên lồi cầu ngoài xương cánh tay (gân duỗi chung)', 'Nền xương đốt bàn tay III (mặt mu)',
    'Duỗi và nghiêng quay cổ tay; cố định cổ tay khi nắm chặt.', 'Nhánh sâu thần kinh quay (C7–C8)',
    () => [path([W(F(0.02, -0.014, 0.03), 0.01, 0.007), W(F(0.4, -0.018, 0.024), 0.011, 0.007), W(F(0.98, -0.012, 0.008), 0.004, 0.003), W(HM(0.042, -0.011, 0.004), 0.004, 0.003)], { tend: [0.06, 0.45] })]);

  M('edm', 'forearm', 2, 'Cơ duỗi ngón út', 'Extensor digiti minimi', 'Extensor digiti minimi',
    'Mỏm trên lồi cầu ngoài xương cánh tay', 'Cân duỗi ngón út',
    'Duỗi riêng ngón út và hỗ trợ duỗi cổ tay.', 'Thần kinh gian cốt sau – nhánh sâu thần kinh quay (C7–C8)',
    () => [path([W(F(0.05, -0.022, -0.008), 0.007, 0.005), W(F(0.5, -0.024, -0.012), 0.006, 0.005), W(HM(0.06, -0.01, -0.022), 0.0035, 0.0025), W(HM(0.115, -0.005, -0.028), 0.003, 0.002)], { tend: [0.06, 0.5] })]);

  M('apl', 'forearm', 3, 'Cơ dạng ngón cái dài', 'Abductor pollicis longus', 'Abductor pollicis longus',
    'Mặt sau xương trụ, màng gian cốt và mặt sau xương quay', 'Mặt ngoài nền xương đốt bàn tay I',
    'Dạng ngón cái và nghiêng quay cổ tay.', 'Thần kinh gian cốt sau (C7–C8)',
    () => [path([W(F(0.36, -0.014, 0.002), 0.009, 0.006), W(F(0.75, -0.01, 0.02), 0.007, 0.005), W(HM(0.034, 0.008, 0.028), 0.004, 0.003)], { tend: [0.08, 0.35] })]);

  M('epb', 'forearm', 3, 'Cơ duỗi ngón cái ngắn', 'Extensor pollicis brevis', 'Extensor pollicis brevis',
    'Mặt sau xương quay và màng gian cốt', 'Nền đốt gần ngón cái (mặt mu)',
    'Duỗi đốt gần và hỗ trợ dạng ngón cái.', 'Thần kinh gian cốt sau (C7–C8)',
    () => [path([W(F(0.55, -0.012, 0.012), 0.007, 0.005), W(F(0.92, -0.006, 0.022), 0.004, 0.003), W(HM(0.066, 0.02, 0.048), 0.0035, 0.0025)], { tend: [0.08, 0.45] })]);

  M('epl', 'forearm', 3, 'Cơ duỗi ngón cái dài', 'Extensor pollicis longus', 'Extensor pollicis longus',
    '1/3 giữa mặt sau xương trụ và màng gian cốt', 'Nền đốt xa ngón cái (mặt mu)',
    'Duỗi đốt xa ngón cái, hỗ trợ duỗi và khép ngón cái.', 'Thần kinh gian cốt sau (C7–C8)',
    () => [path([W(F(0.45, -0.016, -0.006), 0.008, 0.005), W(F(0.95, -0.012, 0.01), 0.004, 0.003), W(HM(0.092, 0.03, 0.062), 0.003, 0.0025)], { tend: [0.08, 0.5] })]);

  M('ext_indicis', 'forearm', 3, 'Cơ duỗi ngón trỏ', 'Extensor indicis', 'Extensor indicis',
    'Phần dưới mặt sau xương trụ và màng gian cốt', 'Cân duỗi ngón trỏ',
    'Duỗi riêng ngón trỏ.', 'Thần kinh gian cốt sau (C7–C8)',
    () => [path([W(F(0.62, -0.014, -0.008), 0.007, 0.005), W(HM(0.04, -0.012, 0.016), 0.004, 0.0025), W(HM(0.115, -0.006, 0.029), 0.003, 0.002)], { tend: [0.08, 0.55] })]);

  /* ============================ BÀN TAY (nhóm hand) ============================ */
  M('apb', 'hand', 1, 'Cơ dạng ngón cái ngắn', 'Abductor pollicis brevis', 'Abductor pollicis brevis',
    'Mạc giữ gân gấp, củ xương thuyền và củ xương thang', 'Mặt ngoài nền đốt gần ngón cái',
    'Dạng ngón cái (đưa ngón cái ra trước vuông góc lòng bàn tay).', 'Thần kinh giữa – nhánh quặt ngược (C8–T1)',
    () => [path([W(HM(0.022, 0.015, 0.018), 0.009, 0.006), W(HM(0.044, 0.022, 0.036), 0.01, 0.007), W(HM(0.064, 0.026, 0.047), 0.006, 0.004)], { tend: [0.1, 0.15] })]);

  M('fpb', 'hand', 2, 'Cơ gấp ngón cái ngắn', 'Flexor pollicis brevis', 'Flexor pollicis brevis',
    'Mạc giữ gân gấp, xương thang, xương thê và xương cả', 'Nền đốt gần ngón cái (qua xương vừng)',
    'Gấp khớp bàn–ngón của ngón cái.', 'Đầu nông: TK giữa; đầu sâu: nhánh sâu TK trụ (C8–T1)',
    () => [path([W(HM(0.028, 0.014, 0.012), 0.008, 0.005), W(HM(0.062, 0.025, 0.041), 0.006, 0.004)], { tend: [0.1, 0.15] })]);

  M('opponens_pollicis', 'hand', 3, 'Cơ đối ngón cái', 'Opponens pollicis', 'Opponens pollicis',
    'Củ xương thang và mạc giữ gân gấp', 'Bờ ngoài (bờ quay) xương đốt bàn tay I',
    'Đối ngón cái (đưa ngón cái chạm vào đầu các ngón khác).', 'Thần kinh giữa – nhánh quặt ngược (C8–T1)',
    () => [path([W(HM(0.025, 0.011, 0.018), 0.008, 0.005), W(HM(0.052, 0.018, 0.038), 0.007, 0.005)], { tend: [0.1, 0.1] })]);

  M('adductor_pollicis', 'hand', 3, 'Cơ khép ngón cái', 'Adductor pollicis', 'Adductor pollicis',
    'Đầu chéo: xương cả, nền đốt bàn II–III; đầu ngang: mặt trước xương đốt bàn III', 'Mặt trong nền đốt gần ngón cái',
    'Khép mạnh ngón cái khi kẹp và cầm nắm.', 'Nhánh sâu thần kinh trụ (C8–T1)',
    () => [path([W(HM(0.056, 0.01, 0.006), 0.014, 0.005), W(HM(0.064, 0.02, 0.036), 0.007, 0.004)], { tend: [0.08, 0.15] })]);

  M('palmaris_brevis', 'hand', 1, 'Cơ gan tay ngắn', 'Palmaris brevis', 'Palmaris brevis',
    'Mạc giữ gân gấp và cân gan tay', 'Da bờ trong (bờ trụ) lòng bàn tay',
    'Làm nhăn da bờ trụ và sâu lòng bàn tay khi nắm.', 'Nhánh nông thần kinh trụ (C8)',
    () => [path([W(HM(0.032, 0.016, -0.012), 0.009, 0.003), W(HM(0.032, 0.015, -0.032), 0.009, 0.003)], { lift: 0 })]);

  M('adm', 'hand', 1, 'Cơ dạng ngón út', 'Abductor digiti minimi', 'Abductor digiti minimi',
    'Xương đậu và gân cơ gấp cổ tay trụ', 'Mặt trong nền đốt gần ngón út',
    'Dạng ngón út.', 'Nhánh sâu thần kinh trụ (C8–T1)',
    () => [path([W(HM(0.022, 0.012, -0.022), 0.007, 0.006), W(HM(0.056, 0.011, -0.034), 0.008, 0.006), W(HM(0.09, 0.004, -0.031), 0.005, 0.004)], { tend: [0.1, 0.15] })]);

  M('fdmb', 'hand', 2, 'Cơ gấp ngón út ngắn', 'Flexor digiti minimi brevis', 'Flexor digiti minimi brevis',
    'Móc xương móc và mạc giữ gân gấp', 'Mặt trong nền đốt gần ngón út',
    'Gấp khớp bàn–ngón út.', 'Nhánh sâu thần kinh trụ (C8–T1)',
    () => [path([W(HM(0.032, 0.012, -0.018), 0.006, 0.005), W(HM(0.088, 0.005, -0.027), 0.005, 0.004)], { tend: [0.1, 0.15] })]);

  M('odm', 'hand', 3, 'Cơ đối ngón út', 'Opponens digiti minimi', 'Opponens digiti minimi',
    'Móc xương móc và mạc giữ gân gấp', 'Bờ trong xương đốt bàn tay V',
    'Đối ngón út (kéo đốt bàn V ra trước làm khum lòng bàn tay).', 'Nhánh sâu thần kinh trụ (C8–T1)',
    () => [path([W(HM(0.03, 0.009, -0.018), 0.006, 0.004), W(HM(0.072, 0.006, -0.026), 0.006, 0.004)], { tend: [0.1, 0.1] })]);

  M('lumbricals', 'hand', 2, 'Các cơ giun bàn tay (4 cơ)', 'Musculi lumbricales', 'Lumbricals of hand',
    'Các gân cơ gấp các ngón tay sâu', 'Bờ ngoài cân duỗi các ngón tay II–V',
    'Gấp khớp bàn–ngón đồng thời duỗi các khớp gian đốt ngón II–V.', 'Cơ giun I–II: TK giữa; cơ giun III–IV: nhánh sâu TK trụ (C8–T1)',
    () => [0.022, 0.004, -0.012, -0.024].map((lt) => path([W(HM(0.058, 0.011, lt), 0.0035, 0.003), W(HM(0.098, 0.006, lt), 0.003, 0.0025)], { tend: [0.1, 0.2] })));

  M('dorsal_interossei', 'hand', 2, 'Các cơ gian cốt mu tay (4 cơ)', 'Musculi interossei dorsales', 'Dorsal interossei of hand',
    'Hai mặt đối diện của hai xương đốt bàn tay kề nhau', 'Nền đốt gần và cân duỗi các ngón II–IV',
    'Dạng các ngón II–IV xa trục ngón giữa; gấp bàn–ngón, duỗi gian đốt.', 'Nhánh sâu thần kinh trụ (C8–T1)',
    () => [[0.034, 0.034], [0.019, 0.019], [0.0, 0.0], [-0.018, -0.018]].map(([a, b]) =>
      path([W(HM(0.044, -0.009, a), 0.005, 0.0035), W(HM(0.094, -0.008, b), 0.004, 0.003)], { tend: [0.1, 0.15] })));

  M('palmar_interossei', 'hand', 3, 'Các cơ gian cốt gan tay (3 cơ)', 'Musculi interossei palmares', 'Palmar interossei of hand',
    'Mặt hướng về ngón giữa của xương đốt bàn tay II, IV, V', 'Nền đốt gần và cân duỗi ngón II, IV, V',
    'Khép các ngón II, IV, V về phía ngón giữa.', 'Nhánh sâu thần kinh trụ (C8–T1)',
    () => [0.02, -0.005, -0.02].map((lt) => path([W(HM(0.046, 0.005, lt), 0.004, 0.003), W(HM(0.092, 0.003, lt), 0.0035, 0.0025)], { tend: [0.1, 0.15] })));

  /* ============================ HÔNG, ĐÙI, CẲNG CHÂN BỔ SUNG ============================ */
  M('obt_int', 'hip', 3, 'Cơ bịt trong', 'Obturator internus', 'Obturator internus',
    'Mặt trong màng bịt và bờ xương quanh lỗ bịt', 'Hố mấu chuyển lớn xương đùi',
    'Xoay ngoài đùi khi duỗi; dạng đùi khi háng gập.', 'Thần kinh bịt trong (L5–S2)',
    () => [path([W(P(0.068, 0.875, -0.042, 0, 0, -1), 0.009, 0.007), W(P(0.145, 0.902, -0.025, 0.3, 0, -1), 0.008, 0.006)], { tend: [0.1, 0.2] })]);

  M('gemellus_sup', 'hip', 3, 'Cơ sinh đôi trên', 'Gemellus superior', 'Gemellus superior',
    'Gai ngồi', 'Mặt trong mấu chuyển lớn (cùng gân cơ bịt trong)',
    'Xoay ngoài đùi và ổn định khớp háng.', 'Thần kinh cho cơ bịt trong (L5–S1)',
    () => [path([W(P(0.072, 0.888, -0.04, 0, 0, -1), 0.006, 0.005), W(P(0.142, 0.906, -0.022, 0.3, 0, -1), 0.006, 0.005)], { tend: [0.1, 0.2] })]);

  M('gemellus_inf', 'hip', 3, 'Cơ sinh đôi dưới', 'Gemellus inferior', 'Gemellus inferior',
    'Bờ trên ụ ngồi', 'Mặt trong mấu chuyển lớn (cùng gân cơ bịt trong)',
    'Xoay ngoài đùi và ổn định khớp háng.', 'Thần kinh cho cơ vuông đùi (L4–S1)',
    () => [path([W(P(0.072, 0.864, -0.042, 0, 0, -1), 0.006, 0.005), W(P(0.142, 0.896, -0.022, 0.3, 0, -1), 0.006, 0.005)], { tend: [0.1, 0.2] })]);

  M('quad_fem', 'hip', 3, 'Cơ vuông đùi', 'Quadratus femoris', 'Quadratus femoris',
    'Bờ ngoài ụ ngồi', 'Đường liên mấu chuyển và củ vuông xương đùi',
    'Xoay ngoài và khép đùi.', 'Thần kinh cho cơ vuông đùi (L4–S1)',
    () => [path([W(P(0.075, 0.848, -0.042, 0, 0, -1), 0.011, 0.007), W(P(0.145, 0.865, -0.022, 0.3, 0, -1), 0.011, 0.007)], { tend: [0.1, 0.15] })]);

  M('add_brevis', 'thigh', 3, 'Cơ khép ngắn', 'Adductor brevis', 'Adductor brevis',
    'Thân và ngành dưới xương mu', 'Đường lược và phần trên đường ráp xương đùi',
    'Khép và gập nhẹ đùi.', 'Thần kinh bịt (L2–L4)',
    () => [path([W(P(0.04, 0.875, 0.036, 0, 0, 1), 0.012, 0.008), W(TH(0.28, -0.008, -0.024), 0.016, 0.01)], { tend: [0.1, 0.15] })]);

  M('popliteus', 'leg', 3, 'Cơ khoeo', 'Popliteus', 'Popliteus',
    'Mặt ngoài lồi cầu ngoài xương đùi và sừng sau sụn chêm ngoài', 'Mặt sau xương chày (trên đường cơ dép)',
    'Mở khóa gối (xoay trong cẳng chân / xoay ngoài đùi) để bắt đầu gập gối.', 'Thần kinh chày (L4–S1)',
    () => [path([W(LG(0.0, -0.022, 0.028), 0.008, 0.006), W(LG(0.16, -0.022, -0.016), 0.015, 0.007)], { tend: [0.15, 0.1] })]);

  M('tib_post', 'leg', 3, 'Cơ chày sau', 'Tibialis posterior', 'Tibialis posterior',
    'Mặt sau màng gian cốt, xương chày (dưới đường cơ dép) và xương mác', 'Củ xương ghe, các xương chêm, xương hộp và đốt bàn chân II–IV',
    'Gấp lòng và lật trong bàn chân; giữ vòm dọc trong.', 'Thần kinh chày (L4–L5)',
    () => [path([W(LG(0.16, -0.018, 0.006), 0.014, 0.009), W(LG(0.55, -0.018, -0.002), 0.012, 0.008), W(LG(0.96, -0.014, -0.02), 0.005, 0.004), W(FM(0.095, 0.036, -0.018), 0.005, 0.004)], { tend: [0.06, 0.35] })]);

  M('fdl', 'leg', 3, 'Cơ gấp các ngón chân dài', 'Flexor digitorum longus', 'Flexor digitorum longus',
    'Mặt sau xương chày (dưới đường cơ dép)', 'Nền đốt xa các ngón chân II–V',
    'Gấp các ngón II–V, gấp lòng và giữ vòm bàn chân.', 'Thần kinh chày (L5–S2)',
    () => [path([W(LG(0.24, -0.02, -0.014), 0.011, 0.008), W(LG(0.65, -0.018, -0.016), 0.009, 0.007), W(LG(0.98, -0.018, -0.022), 0.004, 0.003), W(FM(0.15, 0.012, 0.0), 0.006, 0.003)], { tend: [0.06, 0.4] })]);

  M('fhl', 'leg', 3, 'Cơ gấp ngón chân cái dài', 'Flexor hallucis longus', 'Flexor hallucis longus',
    '2/3 dưới mặt sau xương mác và màng gian cốt', 'Nền đốt xa ngón chân cái',
    'Gấp ngón chân cái (tạo lực đẩy khi bước đi), gấp lòng bàn chân.', 'Thần kinh chày (S2–S3)',
    () => [path([W(LG(0.32, -0.022, 0.022), 0.012, 0.009), W(LG(0.75, -0.02, 0.008), 0.01, 0.007), W(LG(0.98, -0.018, -0.012), 0.004, 0.003), W(FM(0.2, 0.009, -0.028), 0.004, 0.003)], { tend: [0.06, 0.4] })]);

  M('plantaris', 'leg', 2, 'Cơ gan chân', 'Plantaris', 'Plantaris',
    'Đường trên lồi cầu ngoài xương đùi', 'Xương gót (bờ trong gân Achilles)',
    'Hỗ trợ gấp lòng bàn chân và gập gối (yếu; bụng cơ rất ngắn, gân dài).', 'Thần kinh chày (S1–S2)',
    () => [path([W(TH(0.96, -0.032, 0.026), 0.008, 0.007), W(LG(0.18, -0.032, 0.014), 0.008, 0.006), W(LG(0.9, -0.022, -0.006), 0.003, 0.003), W(FM(0.01, 0.034, -0.006), 0.003, 0.003)], { tend: [0.06, 0.72] })]);

  M('fib_brevis', 'leg', 2, 'Cơ mác ngắn', 'Fibularis (peroneus) brevis', 'Fibularis brevis',
    '1/2 dưới mặt ngoài xương mác', 'Củ nền xương đốt bàn chân V',
    'Gấp lòng và lật ngoài bàn chân.', 'Thần kinh mác nông (L5–S2)',
    () => [path([W(LG(0.42, -0.006, 0.038), 0.011, 0.008), W(LG(0.78, -0.012, 0.032), 0.008, 0.006), W(LG(0.98, -0.012, 0.028), 0.004, 0.003), W(FM(0.125, 0.026, 0.028), 0.004, 0.003)], { tend: [0.06, 0.35] })]);

  M('fib_tertius', 'leg', 2, 'Cơ mác ba', 'Fibularis (peroneus) tertius', 'Fibularis tertius',
    '1/3 dưới mặt trước xương mác và màng gian cốt', 'Mặt mu nền xương đốt bàn chân V',
    'Gập mu bàn chân và lật ngoài bàn chân.', 'Thần kinh mác sâu (L5–S1)',
    () => [path([W(LG(0.66, 0.016, 0.028), 0.008, 0.006), W(LG(0.96, 0.018, 0.02), 0.004, 0.003), W(FM(0.13, 0.03, 0.026), 0.004, 0.003)], { tend: [0.08, 0.4] })]);

  M('ehl', 'leg', 2, 'Cơ duỗi ngón chân cái dài', 'Extensor hallucis longus', 'Extensor hallucis longus',
    '1/2 giữa mặt trong xương mác và màng gian cốt', 'Mặt mu nền đốt xa ngón chân cái',
    'Duỗi ngón chân cái và gập mu bàn chân.', 'Thần kinh mác sâu (L5–S1)',
    () => [path([W(LG(0.36, 0.022, 0.018), 0.009, 0.006), W(LG(0.86, 0.022, 0.004), 0.005, 0.004), W(FM(0.14, 0.032, -0.02), 0.004, 0.003), W(FM(0.23, 0.02, -0.03), 0.0035, 0.0025)], { tend: [0.06, 0.45] })]);

  /* ============================ BÀN CHÂN (nhóm foot) ============================ */
  const fpt = (a, h, lt, w, t) => { const pt = FM(a, h, lt); pt.n = V(0, 1, 0); return W(pt, w, t); };

  M('edb', 'foot', 1, 'Cơ duỗi các ngón chân ngắn', 'Extensor digitorum brevis', 'Extensor digitorum brevis',
    'Mặt trên–ngoài xương gót', 'Gân duỗi các ngón II–IV và đốt gần ngón cái',
    'Duỗi các ngón chân I–IV.', 'Thần kinh mác sâu (L5–S1)',
    () => [path([fpt(0.08, 0.044, 0.02, 0.014, 0.006), fpt(0.145, 0.034, 0.005, 0.02, 0.005), fpt(0.195, 0.022, -0.004, 0.018, 0.003)], { tend: [0.1, 0.35] })]);

  M('abd_hallucis', 'foot', 1, 'Cơ dạng ngón chân cái', 'Abductor hallucis', 'Abductor hallucis',
    'Mỏm trong củ xương gót và cân gan chân', 'Mặt trong nền đốt gần ngón chân cái',
    'Dạng và gấp ngón cái; nâng đỡ vòm dọc trong bàn chân.', 'Thần kinh gan chân trong (S1–S2)',
    () => [path([fpt(0.045, 0.014, -0.024, 0.008, 0.007), fpt(0.12, 0.015, -0.032, 0.01, 0.008), fpt(0.195, 0.012, -0.034, 0.006, 0.005)], { tend: [0.1, 0.2] })]);

  M('fdb', 'foot', 1, 'Cơ gấp các ngón chân ngắn', 'Flexor digitorum brevis', 'Flexor digitorum brevis',
    'Mỏm trong củ xương gót và cân gan chân', 'Hai bên đốt giữa các ngón chân II–V',
    'Gấp đốt giữa các ngón II–V; nâng đỡ vòm bàn chân.', 'Thần kinh gan chân trong (S1–S2)',
    () => [path([fpt(0.05, 0.01, 0.0, 0.013, 0.006), fpt(0.13, 0.009, 0.004, 0.018, 0.006), fpt(0.205, 0.008, 0.005, 0.016, 0.003)], { tend: [0.1, 0.3] })]);

  M('abd_dig_minimi_foot', 'foot', 1, 'Cơ dạng ngón chân út', 'Abductor digiti minimi pedis', 'Abductor digiti minimi of foot',
    'Củ xương gót và cân gan chân', 'Mặt ngoài nền đốt gần ngón chân út',
    'Dạng và gấp ngón út; nâng đỡ vòm dọc ngoài.', 'Thần kinh gan chân ngoài (S1–S3)',
    () => [path([fpt(0.048, 0.013, 0.024, 0.008, 0.006), fpt(0.125, 0.013, 0.034, 0.009, 0.006), fpt(0.192, 0.01, 0.036, 0.005, 0.004)], { tend: [0.1, 0.2] })]);

  M('quad_plantae', 'foot', 2, 'Cơ vuông gan chân', 'Quadratus plantae', 'Quadratus plantae',
    'Mặt trong và bờ ngoài mặt dưới xương gót', 'Bờ ngoài gân cơ gấp các ngón chân dài',
    'Chỉnh hướng kéo của gân gấp các ngón dài, hỗ trợ gấp ngón II–V.', 'Thần kinh gan chân ngoài (S2–S3)',
    () => [path([fpt(0.06, 0.016, 0.004, 0.014, 0.005), fpt(0.125, 0.015, 0.004, 0.014, 0.005)], { tend: [0.1, 0.15] })]);

  M('lumbricals_foot', 'foot', 2, 'Các cơ giun bàn chân (4 cơ)', 'Musculi lumbricales pedis', 'Lumbricals of foot',
    'Các gân cơ gấp các ngón chân dài', 'Mặt trong nền đốt gần các ngón II–V và cân duỗi',
    'Gấp khớp bàn–ngón, duỗi các khớp gian đốt ngón chân II–V.', 'Cơ I: TK gan chân trong; cơ II–IV: TK gan chân ngoài (S2–S3)',
    () => [-0.012, 0.002, 0.015, 0.027].map((lt) => path([fpt(0.135, 0.012, lt, 0.0035, 0.003), fpt(0.192, 0.01, lt, 0.003, 0.0025)], { tend: [0.1, 0.2] })));

  M('fhb', 'foot', 3, 'Cơ gấp ngón chân cái ngắn', 'Flexor hallucis brevis', 'Flexor hallucis brevis',
    'Xương hộp, xương chêm ngoài và gân cơ chày sau', 'Hai bên nền đốt gần ngón chân cái (qua 2 xương vừng)',
    'Gấp khớp bàn–ngón chân cái.', 'Thần kinh gan chân trong (S1–S2)',
    () => [path([fpt(0.115, 0.018, -0.014, 0.008, 0.005), fpt(0.188, 0.012, -0.028, 0.008, 0.005)], { tend: [0.1, 0.15] })]);

  M('add_hallucis', 'foot', 3, 'Cơ khép ngón chân cái', 'Adductor hallucis', 'Adductor hallucis',
    'Đầu chéo: đốt bàn II–IV, xương hộp; đầu ngang: dây chằng các khớp bàn–ngón III–V', 'Mặt ngoài nền đốt gần ngón chân cái',
    'Khép ngón cái và duy trì vòm ngang bàn chân.', 'Thần kinh gan chân ngoài (S2–S3)',
    () => [
      path([fpt(0.13, 0.017, 0.008, 0.008, 0.005), fpt(0.188, 0.013, -0.022, 0.006, 0.004)], { tend: [0.1, 0.15] }),
      path([fpt(0.186, 0.012, 0.022, 0.005, 0.004), fpt(0.188, 0.012, -0.022, 0.005, 0.004)], { tend: [0.1, 0.1] })
    ]);

  M('fdmb_foot', 'foot', 3, 'Cơ gấp ngón chân út ngắn', 'Flexor digiti minimi brevis pedis', 'Flexor digiti minimi brevis of foot',
    'Nền xương đốt bàn chân V', 'Nền đốt gần ngón chân út',
    'Gấp khớp bàn–ngón chân út.', 'Thần kinh gan chân ngoài (S2–S3)',
    () => [path([fpt(0.13, 0.016, 0.026, 0.006, 0.004), fpt(0.19, 0.011, 0.032, 0.005, 0.004)], { tend: [0.1, 0.15] })]);

  M('dorsal_interossei_foot', 'foot', 3, 'Các cơ gian cốt mu chân (4 cơ)', 'Musculi interossei dorsales pedis', 'Dorsal interossei of foot',
    'Hai mặt đối diện của các xương đốt bàn chân kề nhau', 'Nền đốt gần ngón II–IV và cân duỗi',
    'Dạng các ngón chân xa trục ngón II, gấp khớp bàn–ngón.', 'Thần kinh gan chân ngoài (S2–S3)',
    () => [-0.019, -0.003, 0.012, 0.025].map((lt) => path([fpt(0.132, 0.024, lt, 0.0042, 0.0035), fpt(0.188, 0.016, lt, 0.0036, 0.003)], { tend: [0.1, 0.15] })));

  M('plantar_interossei_foot', 'foot', 3, 'Các cơ gian cốt gan chân (3 cơ)', 'Musculi interossei plantares pedis', 'Plantar interossei of foot',
    'Mặt trong thân xương đốt bàn chân III, IV, V', 'Mặt trong nền đốt gần các ngón III, IV, V',
    'Khép các ngón III–V về phía ngón II.', 'Thần kinh gan chân ngoài (S2–S3)',
    () => [0.004, 0.018, 0.03].map((lt) => path([fpt(0.135, 0.017, lt, 0.0038, 0.003), fpt(0.188, 0.013, lt, 0.0032, 0.0025)], { tend: [0.1, 0.15] })));
})();
