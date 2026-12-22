/* =====================================================================
 * bone_info.js — Thông tin giải phẫu cho đầy đủ 206 xương người trưởng thành
 * (117 mục chọn: xương lẻ + cặp xương đối xứng; 6 xương con tai giữa nằm
 *  trong hòm nhĩ của 2 xương thái dương).
 * Chuẩn thuật ngữ theo Giáo trình "Giải phẫu học" (NXB Y học / ĐH Y Hà Nội)
 * & Terminologia Anatomica.
 * ===================================================================== */
(function () {
  'use strict';
  const AN = (window.AN = window.AN || {});
  const INFO = (AN.boneInfo = {});
  const B = (id, vi, la, en, loc, feat, joints, muscles) => {
    INFO[id] = { vi, la, en, loc, feat, joints, muscles };
  };

  /* ---- SỌ NÃO & SỌ MẶT & MÓNG (29 xương kể cả 6 xương con tai giữa) ---- */
  B('skull_frontal', 'Xương trán', 'Os frontale', 'Frontal bone',
    'Xương lẻ, tạo nên trán, phần trước vòm sọ, trần ổ mắt và phần trước nền sọ.',
    'Gồm phần trai (ụ trán, cung mày, gian mày), phần ổ mắt (trần ổ mắt, khuyết/lỗ trên ổ mắt, hố tuyến lệ) và phần mũi; bên trong có xoang trán.',
    'Khớp vành (xương đỉnh); khớp với xương bướm, xương sàng, xương mũi, xương lệ, xương gò má và xương hàm trên.',
    'Cơ trán (qua cân mũ sọ), cơ cau mày, cơ vòng mắt, cơ tháp mũi, cơ thái dương');
  B('skull_parietal', 'Xương đỉnh', 'Os parietale', 'Parietal bone',
    'Xương đôi, dẹt, hình tứ giác, tạo nên phần giữa và hai bên vòm sọ.',
    'Mặt ngoài lồi có ụ đỉnh, đường thái dương trên và dưới; 4 bờ (trán, chẩm, dọc, vảy); mặt trong có rãnh động mạch màng não giữa và rãnh xoang tĩnh mạch.',
    'Khớp vành (xương trán), khớp dọc (xương đỉnh đối bên), khớp lambda (xương chẩm), khớp vảy (xương thái dương), cánh lớn xương bướm.',
    'Cơ thái dương (đường thái dương dưới), cân mũ sọ');
  B('skull_temporal', 'Xương thái dương', 'Os temporale', 'Temporal bone',
    'Xương đôi nằm ở hai bên và nền sọ, giữa xương bướm, xương đỉnh và xương chẩm.',
    'Gồm phần trai (mỏm gò má), phần nhĩ (ống tai ngoài), phần đá (tháp xương đá), phần chũm (mỏm chũm) và mỏm trâm. Bên trong hòm nhĩ chứa 3 xương con tai giữa (xương búa, xương đe, xương bàn đạp — 6 xương hai bên).',
    'Khớp thái dương–hàm (lồi cầu xương hàm dưới); khớp vảy (xương đỉnh); khớp với xương chẩm, xương bướm và xương gò má.',
    'Cơ ức đòn chũm, cơ gối đầu, cơ nhị thân (bụng sau), cơ trâm móng, cơ cắn, cơ thái dương');
  B('skull_occipital', 'Xương chẩm', 'Os occipitale', 'Occipital bone',
    'Xương lẻ tạo nên phần sau vòm sọ và phần sau nền sọ.',
    'Có lỗ chẩm (lỗ lớn) ở giữa; gồm phần nền, hai phần bên (lồi cầu chẩm) và phần vảy (ụ chẩm ngoài, đường gáy trên và dưới).',
    'Khớp đội–chẩm (lồi cầu chẩm với đốt đội C1); khớp lambda (xương đỉnh); khớp với xương thái dương và xương bướm.',
    'Cơ thang, cơ ức đòn chũm, cơ gối đầu, cơ bán gai đầu, cơ thẳng đầu sau lớn/bé, cơ chéo đầu trên, cơ chẩm');
  B('skull_sphenoid', 'Xương bướm', 'Os sphenoidale', 'Sphenoid bone',
    'Xương lẻ nằm ở trung tâm nền sọ, khớp với hầu hết các xương sọ khác.',
    'Gồm thân (hố yên chứa tuyến yên, xoang bướm), cánh nhỏ (ống thị giác), cánh lớn (lỗ tròn, lỗ bầu dục, lỗ gai) và mỏm chân bướm.',
    'Khớp với xương trán, xương sàng, xương đỉnh, xương thái dương, xương chẩm, xương gò má, xương khẩu cái và xương lá mía.',
    'Cơ chân bướm trong, cơ chân bướm ngoài, cơ thái dương, các cơ vận nhãn');
  B('skull_ethmoid', 'Xương sàng', 'Os ethmoidale', 'Ethmoid bone',
    'Xương lẻ nhẹ xốp ở phần trước nền sọ, giữa hai ổ mắt, tạo vách mũi và thành trong ổ mắt.',
    'Gồm mảnh thẳng (mào gà ở trên), mảnh sàng (lỗ sàng cho dây thần kinh khứu giác I) và hai mê đạo sàng (xoang sàng, cuốn mũi trên và giữa).',
    'Khớp với xương trán, xương bướm, xương hàm trên, xương lệ, xương khẩu cái, xương cuốn mũi dưới và xương lá mía.',
    'Không có cơ bám đáng kể (mào gà là nơi bám của liềm đại não)');
  B('skull_maxilla', 'Xương hàm trên', 'Maxilla', 'Maxilla',
    'Xương đôi tạo nên hàm trên, sàn ổ mắt, thành bên ổ mũi và phần trước vòm miệng cứng.',
    'Gồm thân (xoang hàm, lỗ dưới ổ mắt) và 4 mỏm: trán, gò má, khẩu cái, huyệt răng (mang 8 răng mỗi bên); có gai mũi trước.',
    'Khớp với xương trán, xương mũi, xương lệ, xương sàng, xương gò má, xương khẩu cái, xương cuốn mũi dưới, xương lá mía và xương hàm trên đối bên.',
    'Cơ nâng môi trên, cơ mũi, cơ mút, cơ vòng mắt');
  B('skull_zygomatic', 'Xương gò má', 'Os zygomaticum', 'Zygomatic bone',
    'Xương đôi nằm ở phần ngoài và dưới ổ mắt, tạo nên độ nhô của gò má.',
    'Hình tứ giác có mỏm trán và mỏm thái dương (cùng mỏm gò má xương thái dương tạo cung gò má); có lỗ gò má–mặt.',
    'Khớp với xương trán, xương hàm trên, cánh lớn xương bướm và xương thái dương.',
    'Cơ gò má lớn, cơ gò má bé, cơ cắn, cơ vòng mắt');
  B('skull_nasal', 'Xương mũi', 'Os nasale', 'Nasal bone',
    'Xương đôi nhỏ, hình chữ nhật, ghép với nhau tạo sống mũi.',
    'Mặt ngoài nhẵn, bờ trong khớp với xương mũi đối bên; mặt sau có rãnh sàng.',
    'Khớp với xương trán, xương hàm trên, xương mũi đối bên và mảnh thẳng xương sàng.',
    'Cơ tháp mũi, cơ mũi');
  B('skull_lacrimal', 'Xương lệ', 'Os lacrimale', 'Lacrimal bone',
    'Xương đôi nhỏ nhất của khối xương mặt, nằm ở thành trong ổ mắt.',
    'Mỏng như vảy, có mào lệ sau và rãnh lệ (cùng xương hàm trên tạo hố túi lệ).',
    'Khớp với xương trán, xương sàng, xương hàm trên và xương cuốn mũi dưới.',
    'Cơ vòng mắt (phần lệ)');
  B('skull_palatine', 'Xương khẩu cái', 'Os palatinum', 'Palatine bone',
    'Xương đôi hình chữ L nằm sau xương hàm trên, tạo phần sau vòm miệng cứng và thành bên ổ mũi.',
    'Gồm mảnh ngang (gai mũi sau), mảnh đứng và mỏm tháp; có lỗ khẩu cái lớn.',
    'Khớp với xương hàm trên, xương bướm, xương sàng, xương cuốn mũi dưới, xương lá mía và xương khẩu cái đối bên.',
    'Cơ chân bướm trong (mỏm tháp), cơ căng màng khẩu cái');
  B('skull_inf_concha', 'Xương cuốn mũi dưới', 'Concha nasalis inferior', 'Inferior nasal concha',
    'Xương đôi nằm ở thành ngoài ổ mũi, phía dưới cuốn mũi giữa.',
    'Bản xương mỏng cong cuộn, là xương mặt riêng biệt (khác cuốn mũi trên/giữa thuộc xương sàng).',
    'Khớp với xương hàm trên, xương khẩu cái, xương lệ và xương sàng.',
    'Không có cơ bám');
  B('skull_vomer', 'Xương lá mía', 'Vomer', 'Vomer',
    'Xương lẻ mỏng, tạo nên phần sau–dưới của vách ngăn mũi.',
    'Bờ trên có hai cánh lá mía ôm lấy thân xương bướm; bờ trước khớp với mảnh thẳng xương sàng và sụn vách mũi.',
    'Khớp với xương bướm, xương sàng, xương hàm trên và xương khẩu cái.',
    'Không có cơ bám');
  B('skull_mandible', 'Xương hàm dưới', 'Mandibula', 'Mandible',
    'Xương lẻ, xương duy nhất di động của hộp sọ, tạo nên hàm dưới.',
    'Gồm thân hàm (lồi cằm, lỗ cằm, đường chéo, huyệt răng) và hai ngành hàm (góc hàm, mỏm lồi cầu, mỏm vẹt, khuyết hàm).',
    'Khớp thái dương–hàm (lồi cầu hàm dưới với hố hàm xương thái dương, có đĩa khớp).',
    'Cơ cắn, cơ thái dương, cơ chân bướm trong/ngoài, cơ nhị thân, cơ hàm móng, cơ cằm, cơ mút, cơ hạ góc miệng, cơ hạ môi dưới');
  B('hyoid', 'Xương móng', 'Os hyoideum', 'Hyoid bone',
    'Xương lẻ hình chữ U ở vùng cổ trước, ngang đốt sống cổ C3, trên sụn giáp.',
    'Gồm thân, hai sừng lớn và hai sừng bé; là xương duy nhất không khớp trực tiếp với xương nào khác.',
    'Không khớp trực tiếp với xương nào; treo vào mỏm trâm bởi dây chằng trâm–móng.',
    'Cơ ức móng, cơ vai móng, cơ giáp móng, cơ nhị thân, cơ hàm móng, các cơ lưỡi');

  /* ---- CỘT SỐNG (26 xương) ---- */
  B('v_c1', 'Đốt sống cổ C1 (đốt đội)', 'Atlas (Vertebra cervicalis I)', 'Atlas (C1)',
    'Đốt sống cổ đầu tiên, trực tiếp nâng đỡ hộp sọ.',
    'Không có thân và mỏm gai; gồm cung trước (củ trước, hố răng), cung sau và hai khối bên có diện khớp trên lõm; có lỗ ngang.',
    'Khớp đội–chẩm (xương chẩm); khớp đội–trục giữa (mỏm răng C2) và khớp đội–trục bên.',
    'Cơ thẳng đầu sau bé, cơ chéo đầu trên, cơ chéo đầu dưới, cơ nâng vai');
  B('v_c2', 'Đốt sống cổ C2 (đốt trục)', 'Axis (Vertebra cervicalis II)', 'Axis (C2)',
    'Đốt sống cổ thứ hai, ngay dưới đốt đội.',
    'Đặc trưng bởi mỏm răng nhô lên từ thân làm trục xoay cho đốt đội; mỏm gai to, chẻ đôi.',
    'Khớp đội–trục (với C1); khớp gian thể đốt sống và khớp mỏm khớp với C3.',
    'Cơ thẳng đầu sau lớn, cơ chéo đầu dưới, cơ gối cổ, cơ nâng vai, cơ bậc thang');
  ['C3', 'C4', 'C5', 'C6'].forEach((n, idx) => {
    const r = ['III', 'IV', 'V', 'VI'][idx];
    const extra = idx === 3 ? ' Củ trước mỏm ngang rất lớn (củ cảnh / củ Chassaignac) liên quan động mạch cảnh chung.' : '';
    B('v_c' + (idx + 3), `Đốt sống cổ ${n}`, `Vertebra cervicalis ${r}`, `Cervical vertebra ${n}`,
      `Đốt sống cổ thứ ${idx + 3} trong đoạn cổ (C1–C7).`,
      `Đốt sống cổ điển hình: thân nhỏ có mỏm móc, lỗ đốt sống tam giác, mỏm ngang có lỗ ngang (cho động mạch đốt sống), mỏm gai ngắn chẻ đôi.${extra}`,
      `Khớp gian thể đốt sống (đĩa gian đốt) và khớp mỏm khớp với C${idx + 2} và C${idx + 4}.`,
      'Cơ bậc thang, cơ nâng vai, cơ gối đầu/cổ, cơ bán gai đầu, cơ dựng sống');
  });
  B('v_c7', 'Đốt sống cổ C7 (đốt lồi)', 'Vertebra prominens (Vertebra cervicalis VII)', 'Vertebra prominens (C7)',
    'Đốt sống cổ cuối cùng, chuyển tiếp cổ–ngực.',
    'Mỏm gai dài, không chẻ đôi, nhô rõ dưới da gáy (mốc giải phẫu quan trọng); lỗ ngang nhỏ.',
    'Khớp gian thể và khớp mỏm khớp với C6 và T1.',
    'Cơ thang, cơ trám bé, cơ gối đầu, cơ răng sau trên, cơ bậc thang');

  const TR = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
  for (let k = 1; k <= 12; k++) {
    let feat = 'Đốt sống ngực điển hình: thân hình tim có hai nửa hố sườn (trên, dưới), mỏm ngang có hố sườn, mỏm gai dài chúc xuống.';
    let jnt = `Khớp sườn–đốt sống (sườn ${TR[k - 1]} và ${TR[Math.min(11, k)]}); khớp sườn–mỏm ngang; khớp gian thể với ${k === 1 ? 'C7' : 'T' + (k - 1)} và ${k === 12 ? 'L1' : 'T' + (k + 1)}.`;
    if (k === 1) feat = 'Có hố sườn trên trọn vẹn (khớp sườn I) và nửa hố sườn dưới (sườn II); mỏm gai dài nằm ngang.';
    if (k === 10) { feat = 'Chỉ có một hố sườn trọn vẹn ở phần trên thân cho xương sườn X; mỏm ngang thường có hố sườn.'; jnt = 'Khớp sườn–đốt sống với sườn X; khớp sườn–mỏm ngang; khớp gian thể với T9 và T11.'; }
    if (k === 11) { feat = 'Có một hố sườn trọn vẹn ở cuống cho sườn XI; không có hố sườn mỏm ngang; mỏm gai ngắn dần.'; jnt = 'Khớp sườn–đốt sống với sườn XI; khớp gian thể với T10 và T12.'; }
    if (k === 12) { feat = 'Đốt chuyển tiếp ngực–thắt lưng: một hố sườn cho sườn XII, không có hố sườn mỏm ngang; mỏm khớp dưới quay ra ngoài như đốt thắt lưng.'; jnt = 'Khớp sườn–đốt sống với sườn XII; khớp gian thể với T11 và L1.'; }
    B('v_t' + k, `Đốt sống ngực T${k}`, `Vertebra thoracica ${TR[k - 1]}`, `Thoracic vertebra T${k}`,
      `Đốt sống ngực thứ ${k} (thuộc đoạn ngực T1–T12, tạo thành sau lồng ngực).`, feat, jnt,
      k <= 6 ? 'Cơ thang, cơ trám, cơ răng sau trên, cơ dựng sống, cơ nhiều chân' : 'Cơ thang, cơ lưng rộng, cơ răng sau dưới, cơ dựng sống, cơ nhiều chân');
  }
  for (let k = 1; k <= 5; k++) {
    const extra = k === 3 ? ' Mỏm ngang (mỏm sườn) dài nhất.' : k === 5 ? ' Thân to nhất, hình chêm tạo góc thắt lưng–cùng.' : '';
    B('v_l' + k, `Đốt sống thắt lưng L${k}`, `Vertebra lumbalis ${TR[k - 1]}`, `Lumbar vertebra L${k}`,
      `Đốt sống thắt lưng thứ ${k} (L1–L5, chịu trọng lực lớn nhất của thân trên).`,
      `Thân lớn hình thận, không có hố sườn và lỗ ngang; mỏm gai dày hình chữ nhật nằm ngang; mỏm khớp thẳng đứng có mỏm vú.${extra}`,
      `Khớp gian thể (đĩa gian đốt) và khớp mỏm khớp với ${k === 1 ? 'T12' : 'L' + (k - 1)} và ${k === 5 ? 'xương cùng (S1)' : 'L' + (k + 1)}.`,
      'Cơ thắt lưng chậu, cơ vuông thắt lưng, cơ dựng sống, cơ nhiều chân, cơ lưng rộng, trụ cơ hoành');
  }
  B('sacrum', 'Xương cùng', 'Os sacrum', 'Sacrum',
    'Xương lẻ hình tam giác do 5 đốt sống cùng (S1–S5) dính liền, nằm giữa hai xương chậu.',
    'Có đáy (mỏm nhô), cánh xương cùng, mặt chậu (4 đôi lỗ cùng trước), mặt lưng (mào cùng, lỗ cùng sau), mặt nhĩ và ống cùng.',
    'Khớp thắt lưng–cùng (L5); khớp cùng–chậu (hai xương chậu); khớp cùng–cụt (xương cụt).',
    'Cơ mông lớn, cơ hình lê, cơ dựng sống, cơ nhiều chân');
  B('coccyx', 'Xương cụt', 'Os coccygis', 'Coccyx',
    'Xương lẻ nhỏ dưới cùng cột sống, gồm 3–5 (thường 4) đốt cụt dính nhau.',
    'Hình tam giác nhỏ có đáy ở trên, sừng cụt và đỉnh hướng xuống dưới.',
    'Khớp cùng–cụt (dính với đỉnh xương cùng).',
    'Cơ mông lớn, các cơ đáy chậu (nâng hậu môn, cơ cụt)');

  /* ---- LỒNG NGỰC (25 xương) ---- */
  B('sternum', 'Xương ức', 'Sternum', 'Sternum',
    'Xương dẹt lẻ nằm ở chính giữa thành trước lồng ngực.',
    'Gồm 3 phần: cán ức (khuyết cảnh, khuyết đòn), thân ức (các khuyết sườn) và mỏm mũi kiếm; góc ức (góc Louis) ngang mức xương sườn II.',
    'Khớp ức–đòn (xương đòn); khớp ức–sườn (sụn sườn I–VII).',
    'Cơ ngực lớn, cơ ức đòn chũm, cơ ức móng, cơ thẳng bụng, cơ hoành');
  for (let k = 1; k <= 12; k++) {
    const kind = k <= 7 ? 'xương sườn thật (nối trực tiếp xương ức qua sụn sườn)' : k <= 10 ? 'xương sườn giả (sụn sườn nối vào sụn sườn trên tạo bờ sườn)' : 'xương sườn cụt (đầu trước tự do trong thành bụng)';
    let feat = 'Xương sườn điển hình: đầu (2 mặt khớp), cổ, củ sườn, thân cong dẹt, góc sườn và rãnh sườn chứa bó mạch–thần kinh gian sườn.';
    if (k === 1) feat = 'Ngắn, rộng và cong nhất, dẹt trên–dưới; có củ cơ bậc thang (củ Lisfranc) ngăn rãnh tĩnh mạch và động mạch dưới đòn; đầu 1 mặt khớp.';
    else if (k === 2) feat = 'Dài gần gấp đôi sườn I; mặt ngoài có lồi củ cơ răng trước.';
    else if (k === 10) feat = 'Đầu chỉ có một mặt khớp với T10; sụn sườn bám vào sụn sườn IX.';
    else if (k >= 11) feat = 'Ngắn, đầu có một mặt khớp; không có cổ, củ và góc sườn rõ; đầu trước nhọn tự do.';
    B('rib_' + k, `Xương sườn ${TR[k - 1]}`, `Costa ${TR[k - 1]}`, `Rib ${k}`,
      `Đôi xương sườn thứ ${k} — ${kind}.`, feat,
      k === 1 ? 'Khớp đầu sườn (T1), khớp sườn–mỏm ngang (T1) và khớp ức–sườn I.'
        : k <= 7 ? `Khớp đầu sườn (T${k - 1}–T${k}), khớp sườn–mỏm ngang (T${k}) và khớp ức–sườn ${TR[k - 1]}.`
        : k <= 10 ? `Khớp đầu sườn (${k === 10 ? 'T10' : 'T' + (k - 1) + '–T' + k}), khớp sườn–mỏm ngang (T${k}) và khớp gian sụn với sụn sườn ${TR[k - 2]}.`
        : `Chỉ khớp đầu sườn với thân T${k} (không có khớp sườn–mỏm ngang và không nối xương ức).`,
      k <= 2 ? 'Cơ bậc thang, cơ dưới đòn, cơ răng trước, cơ gian sườn, cơ ngực lớn' : k <= 9 ? 'Cơ gian sườn, cơ ngực lớn/bé, cơ răng trước, cơ chéo bụng ngoài, cơ hoành' : 'Cơ gian sườn, cơ hoành, cơ chéo bụng ngoài, cơ ngang bụng, cơ lưng rộng, cơ vuông thắt lưng');
  }

  /* ---- CHI TRÊN (64 xương = 32 × 2 bên) ---- */
  B('clavicle', 'Xương đòn', 'Clavicula', 'Clavicle',
    'Xương dài cong hình chữ S nằm ngang phía trước trên lồng ngực, nối thân với chi trên.',
    'Có đầu ức, thân cong chữ S, đầu cùng vai; mặt dưới có rãnh cơ dưới đòn, củ nón và đường thang.',
    'Khớp ức–đòn (cán ức) và khớp cùng vai–đòn (mỏm cùng vai xương vai).',
    'Cơ ức đòn chũm, cơ ngực lớn, cơ delta, cơ thang, cơ dưới đòn');
  B('scapula', 'Xương vai', 'Scapula', 'Scapula',
    'Xương dẹt hình tam giác nằm áp vào mặt sau trên lồng ngực (từ sườn II đến VII).',
    'Mặt sau có gai vai tận cùng bằng mỏm cùng vai, chia hố trên gai và dưới gai; mặt trước có hố dưới vai; góc ngoài có ổ chảo và mỏm quạ.',
    'Khớp vai (ổ chảo với chỏm xương cánh tay) và khớp cùng vai–đòn (xương đòn).',
    'Cơ delta, cơ thang, nhóm chóp xoay (trên gai, dưới gai, tròn bé, dưới vai), cơ tròn lớn, cơ trám, cơ nâng vai, cơ răng trước, cơ ngực bé, cơ nhị đầu, cơ tam đầu');
  B('humerus', 'Xương cánh tay', 'Humerus', 'Humerus',
    'Xương dài duy nhất của vùng cánh tay, nối vai với khuỷu.',
    'Đầu trên: chỏm, cổ giải phẫu, củ lớn, củ bé, rãnh gian củ, cổ phẫu thuật. Thân: lồi củ delta, rãnh thần kinh quay. Đầu dưới: chỏm con, ròng rọc, mỏm trên lồi cầu trong/ngoài, hố khuỷu và hố vẹt.',
    'Khớp vai (ổ chảo xương vai); khớp khuỷu (khớp cánh tay–trụ và cánh tay–quay).',
    'Cơ delta, cơ ngực lớn, cơ lưng rộng, nhóm chóp xoay, cơ tròn lớn, cơ cánh tay, cơ quạ cánh tay, cơ tam đầu, cơ cánh tay quay, các cơ gấp/duỗi cẳng tay');
  B('radius', 'Xương quay', 'Radius', 'Radius',
    'Xương ngoài (phía ngón cái) của cẳng tay.',
    'Đầu trên có chỏm quay, cổ quay, lồi củ quay; thân có bờ gian cốt; đầu dưới to có mỏm trâm quay, khuyết trụ và củ lưng (củ Lister).',
    'Khớp cánh tay–quay (khuỷu); khớp quay–trụ gần và xa; khớp quay–cổ tay (xương thuyền, xương nguyệt).',
    'Cơ nhị đầu cánh tay, cơ ngửa, cơ sấp tròn, cơ sấp vuông, cơ cánh tay quay, cơ gấp ngón cái dài, cơ gấp các ngón nông');
  B('ulna', 'Xương trụ', 'Ulna', 'Ulna',
    'Xương trong (phía ngón út) của cẳng tay, dài hơn xương quay.',
    'Đầu trên lớn có mỏm khuỷu, mỏm vẹt, khuyết ròng rọc, khuyết quay và lồi củ trụ; đầu dưới nhỏ có chỏm trụ và mỏm trâm trụ.',
    'Khớp cánh tay–trụ (khuỷu); khớp quay–trụ gần và xa (ngăn cách cổ tay bằng đĩa khớp).',
    'Cơ tam đầu cánh tay, cơ khuỷu, cơ cánh tay, cơ gấp/duỗi cổ tay trụ, cơ gấp các ngón sâu, cơ sấp vuông, cơ ngửa');

  // 8 xương cổ tay
  B('scaphoid', 'Xương thuyền', 'Os scaphoideum', 'Scaphoid', 'Hàng gần cổ tay, phía ngoài (phía quay).', 'Hình thuyền có củ xương thuyền; xương cổ tay hay gãy nhất, dễ chậm liền/hoại tử cực gần.', 'Khớp với xương quay, nguyệt, cả, thê và thang.', 'Cơ dạng ngón cái ngắn, mạc giữ gân gấp');
  B('lunate', 'Xương nguyệt', 'Os lunatum', 'Lunate', 'Hàng gần cổ tay, ở giữa.', 'Hình bán nguyệt lõm xuống khớp với chỏm xương cả; dễ trật.', 'Khớp với xương quay, thuyền, tháp và cả.', 'Không có cơ bám trực tiếp');
  B('triquetrum', 'Xương tháp', 'Os triquetrum', 'Triquetrum', 'Hàng gần cổ tay, phía trong (phía trụ).', 'Hình tháp ba mặt, mặt gan có diện khớp với xương đậu.', 'Khớp với xương nguyệt, đậu, móc và đĩa khớp cổ tay.', 'Không có cơ bám trực tiếp');
  B('pisiform', 'Xương đậu', 'Os pisiforme', 'Pisiform', 'Hàng gần cổ tay, nằm ở mặt gan trên xương tháp.', 'Nhỏ như hạt đậu, là xương vừng trong gân cơ gấp cổ tay trụ.', 'Chỉ khớp với xương tháp.', 'Cơ gấp cổ tay trụ, cơ dạng ngón út');
  B('trapezium', 'Xương thang', 'Os trapezium', 'Trapezium', 'Hàng xa cổ tay, ngoài cùng (phía ngón cái).', 'Có diện khớp hình yên ngựa giúp ngón cái đối chiếu linh hoạt.', 'Khớp với xương thuyền, thê, đốt bàn tay I và II.', 'Các cơ ô mô cái (dạng, gấp, đối ngón cái)');
  B('trapezoid', 'Xương thê', 'Os trapezoideum', 'Trapezoid', 'Hàng xa cổ tay, giữa xương thang và xương cả.', 'Nhỏ hình nêm, nhỏ nhất ở hàng xa cổ tay.', 'Khớp với xương thuyền, thang, cả và đốt bàn tay II.', 'Cơ gấp ngón cái ngắn (đầu sâu)');
  B('capitate', 'Xương cả', 'Os capitatum', 'Capitate', 'Hàng xa cổ tay, trung tâm cổ tay.', 'Xương cổ tay lớn nhất, có chỏm tròn ở đầu gần.', 'Khớp với xương nguyệt, thuyền, thê, móc và đốt bàn II–IV.', 'Cơ khép ngón cái (đầu chéo)');
  B('hamate', 'Xương móc', 'Os hamatum', 'Hamate', 'Hàng xa cổ tay, phía trong (phía ngón út).', 'Có móc xương móc nhô ra phía gan tay, tạo thành trong ống cổ tay.', 'Khớp với xương tháp, cả và đốt bàn tay IV, V.', 'Cơ gấp ngón út ngắn, cơ đối ngón út');

  // 5 xương đốt bàn tay
  const FN = ['ngón cái', 'ngón trỏ', 'ngón giữa', 'ngón nhẫn', 'ngón út'];
  const MCJ = ['xương thang (khớp yên ngựa)', 'xương thang, thê, cả', 'xương cả', 'xương cả và xương móc', 'xương móc'];
  const MCM = ['Cơ dạng ngón cái dài, cơ đối ngón cái, cơ gian cốt mu I', 'Cơ gấp/duỗi cổ tay quay dài, cơ gian cốt', 'Cơ duỗi cổ tay quay ngắn, cơ khép ngón cái, cơ gian cốt', 'Các cơ gian cốt mu và gan tay', 'Cơ duỗi cổ tay trụ, cơ đối ngón út, cơ gian cốt'];
  for (let k = 1; k <= 5; k++) {
    B('mc_' + k, `Xương đốt bàn tay ${TR[k - 1]} (${FN[k - 1]})`, `Os metacarpi ${TR[k - 1]}`, `Metacarpal ${k}`,
      `Xương đốt bàn tay thứ ${k}, nâng đỡ ${FN[k - 1]}.`,
      k === 1 ? 'Ngắn và to nhất, có diện khớp yên ngựa ở nền, xoay tự do.' : k === 2 ? 'Dài nhất trong các xương đốt bàn tay.' : 'Xương dài nhỏ gồm nền, thân hình lăng trụ và chỏm tròn.',
      `Khớp cổ tay–bàn tay với ${MCJ[k - 1]}; khớp bàn–ngón với đốt gần ${FN[k - 1]}.`, MCM[k - 1]);
  }
  // 14 đốt ngón tay
  B('ph_thumb_prox', 'Đốt gần ngón cái', 'Phalanx proximalis pollicis', 'Thumb proximal phalanx', 'Đốt gần của ngón cái (ngón cái chỉ có 2 đốt).', 'Ngắn và chắc; nền lõm, chỏm hình ròng rọc.', 'Khớp bàn–ngón cái (đốt bàn I) và khớp gian đốt (đốt xa).', 'Cơ dạng/gấp ngón cái ngắn, cơ khép ngón cái, cơ duỗi ngón cái ngắn');
  B('ph_thumb_dist', 'Đốt xa ngón cái', 'Phalanx distalis pollicis', 'Thumb distal phalanx', 'Đốt xa của ngón cái.', 'Đầu xa có lồi củ hình móng ngựa nâng đỡ móng tay.', 'Khớp gian đốt ngón cái (đốt gần).', 'Cơ gấp ngón cái dài, cơ duỗi ngón cái dài');
  for (let f = 2; f <= 5; f++) {
    const fn = FN[f - 1], rm = TR[f - 1];
    B(`ph_f${f}_prox`, `Đốt gần ${fn}`, `Phalanx proximalis digiti ${rm}`, `Finger ${f} proximal phalanx`, `Đốt gần của ${fn}.`, 'Dài nhất trong 3 đốt ngón; nền lõm, thân hơi cong ra mu tay, chỏm ròng rọc.', `Khớp bàn–ngón (đốt bàn ${rm}) và khớp gian đốt gần.`, 'Các cơ gian cốt, cơ giun, cân duỗi');
    B(`ph_f${f}_mid`, `Đốt giữa ${fn}`, `Phalanx media digiti ${rm}`, `Finger ${f} middle phalanx`, `Đốt giữa của ${fn}.`, 'Ngắn hơn đốt gần; nền có hai hõm khớp, chỏm ròng rọc.', 'Khớp gian đốt gần và khớp gian đốt xa.', 'Cơ gấp các ngón tay nông, gân cơ duỗi các ngón');
    B(`ph_f${f}_dist`, `Đốt xa ${fn}`, `Phalanx distalis digiti ${rm}`, `Finger ${f} distal phalanx`, `Đốt xa (đầu ngón) của ${fn}.`, 'Nhỏ nhất, đầu xa loe hình móng ngựa nâng đỡ móng.', 'Khớp gian đốt xa (đốt giữa).', 'Cơ gấp các ngón tay sâu, cân duỗi các ngón');
  }

  /* ---- CHI DƯỚI (62 xương = 31 × 2 bên) ---- */
  B('hip_bone', 'Xương chậu (xương hông)', 'Os coxae', 'Hip bone (pelvic bone)',
    'Xương dẹt lớn ở hai bên khung chậu, nối cột sống với chi dưới.',
    'Do 3 xương dính liền tại ổ cối: xương cánh chậu (mào chậu, gai chậu trước trên/dưới, hố chậu), xương ngồi (ụ ngồi, gai ngồi) và xương mu (khớp mu, lỗ bịt).',
    'Khớp cùng–chậu (xương cùng), khớp mu (xương chậu đối bên) và khớp háng (ổ cối với chỏm xương đùi).',
    'Các cơ mông, cơ thắt lưng chậu, cơ thẳng bụng, cơ chéo bụng, cơ thẳng đùi, cơ may, cơ thon, nhóm khép đùi, nhóm gân kheo');
  B('femur', 'Xương đùi', 'Femur', 'Femur',
    'Xương dài nhất, to và chắc nhất cơ thể, tạo khung vùng đùi.',
    'Đầu trên: chỏm đùi, cổ đùi (góc cổ–thân ~125°), mấu chuyển lớn và bé. Thân: đường ráp ở mặt sau. Đầu dưới: lồi cầu trong/ngoài, hố gian lồi cầu và diện bánh chè.',
    'Khớp háng (ổ cối xương chậu); khớp gối (xương chày và xương bánh chè).',
    'Nhóm tứ đầu đùi, nhóm khép đùi, cơ mông lớn/nhỡ/bé, cơ thắt lưng chậu, cơ hình lê, cơ nhị đầu đùi, cơ bụng chân');
  B('patella', 'Xương bánh chè', 'Patella', 'Patella (kneecap)',
    'Xương vừng lớn nhất cơ thể, nằm phía trước khớp gối trong gân cơ tứ đầu đùi.',
    'Hình tam giác đỉnh hướng xuống dưới; mặt sau có diện khớp trượt trên diện bánh chè xương đùi, tăng cánh tay đòn cho động tác duỗi gối.',
    'Khớp chè–đùi (một phần của khớp gối).',
    'Cơ tứ đầu đùi (gân cơ tứ đầu & dây chằng bánh chè)');
  B('tibia', 'Xương chày', 'Tibia', 'Tibia (shinbone)',
    'Xương lớn phía trong của cẳng chân, chịu phần lớn trọng lực từ đùi xuống bàn chân.',
    'Đầu trên có lồi cầu trong/ngoài, mâm chày và lồi củ chày; thân tam giác có bờ trước sắc ngay dưới da; đầu dưới có mắt cá trong.',
    'Khớp gối (xương đùi); khớp chày–mác trên và dưới; khớp cổ chân (xương sên).',
    'Cơ tứ đầu đùi (củ chày), cơ may, cơ thon, cơ bán gân, cơ bán màng, cơ chày trước, cơ chày sau, cơ dép, cơ khoeo');
  B('fibula', 'Xương mác', 'Fibula', 'Fibula',
    'Xương mảnh nằm ở phía ngoài cẳng chân, chủ yếu làm nơi bám cơ và ổn định cổ chân.',
    'Đầu trên có chỏm mác; thân mảnh nối với xương chày bằng màng gian cốt; đầu dưới tạo mắt cá ngoài (thấp hơn mắt cá trong).',
    'Khớp chày–mác trên và dưới; khớp cổ chân (mặt ngoài xương sên). Không tham gia khớp gối.',
    'Cơ nhị đầu đùi (chỏm mác), cơ mác dài/ngắn/ba, cơ dép, cơ duỗi các ngón chân dài, cơ gấp ngón cái dài, cơ chày sau');

  // 7 xương cổ chân
  B('talus', 'Xương sên', 'Talus', 'Talus', 'Xương cổ chân trên cùng, truyền toàn bộ sức nặng cơ thể từ xương chày xuống bàn chân.', 'Gồm chỏm, cổ và thân có ròng rọc sên; không có cơ nào bám trực tiếp.', 'Khớp cổ chân (xương chày, xương mác); khớp dưới sên (xương gót); khớp sên–ghe.', 'Không có cơ bám trực tiếp');
  B('calcaneus', 'Xương gót', 'Calcaneus', 'Calcaneus (heel bone)', 'Xương cổ chân lớn nhất, tạo nên gót chân.', 'Có củ xương gót ở sau (nơi bám gân Achilles) và mỏm chân đế sên ở mặt trong.', 'Khớp dưới sên (xương sên) và khớp gót–hộp (xương hộp).', 'Cơ bụng chân và cơ dép (qua gân Achilles), cơ gan chân, cơ dạng ngón cái, cơ gấp các ngón chân ngắn, cơ duỗi các ngón chân ngắn');
  B('navicular', 'Xương ghe', 'Os naviculare', 'Navicular', 'Phía trong cổ chân, nằm giữa xương sên và ba xương chêm.', 'Hình chiếc thuyền, phía trong có củ xương ghe dễ sờ thấy.', 'Khớp với xương sên, 3 xương chêm và xương hộp.', 'Cơ chày sau (củ xương ghe)');
  B('cuboid', 'Xương hộp', 'Os cuboideum', 'Cuboid', 'Phía ngoài cổ chân, trước xương gót.', 'Hình khối hộp, mặt dưới có rãnh cho gân cơ mác dài đi qua.', 'Khớp với xương gót, xương chêm ngoài, xương ghe và đốt bàn chân IV, V.', 'Cơ chày sau, cơ gấp ngón cái ngắn');
  B('cuneiform_1', 'Xương chêm trong (chêm I)', 'Os cuneiforme mediale', 'Medial cuneiform', 'Hàng trước cổ chân, phía trong cùng.', 'Lớn nhất trong 3 xương chêm, hình nêm.', 'Khớp với xương ghe, xương chêm giữa và đốt bàn chân I, II.', 'Cơ chày trước, cơ mác dài, cơ chày sau');
  B('cuneiform_2', 'Xương chêm giữa (chêm II)', 'Os cuneiforme intermedium', 'Intermediate cuneiform', 'Hàng trước cổ chân, giữa chêm trong và chêm ngoài.', 'Nhỏ nhất trong 3 xương chêm, tạo vòm ngang bàn chân.', 'Khớp với xương ghe, chêm trong, chêm ngoài và đốt bàn chân II.', 'Cơ chày sau');
  B('cuneiform_3', 'Xương chêm ngoài (chêm III)', 'Os cuneiforme laterale', 'Lateral cuneiform', 'Hàng trước cổ chân, giữa chêm giữa và xương hộp.', 'Hình nêm, góp phần giữ vững vòm ngang bàn chân.', 'Khớp với xương ghe, chêm giữa, xương hộp và đốt bàn chân II–IV.', 'Cơ chày sau, cơ gấp ngón cái ngắn, cơ khép ngón cái');

  // 5 xương đốt bàn chân & 14 đốt ngón chân
  const TN = ['ngón chân cái', 'ngón chân II', 'ngón chân III', 'ngón chân IV', 'ngón chân V (ngón út)'];
  const MTJ = ['xương chêm trong', 'ba xương chêm', 'xương chêm ngoài', 'xương hộp và chêm ngoài', 'xương hộp'];
  const MTM = ['Cơ chày trước, cơ mác dài, cơ gian cốt', 'Cơ gian cốt, cơ chày sau', 'Cơ gian cốt, cơ khép ngón cái', 'Cơ gian cốt, cơ khép ngón cái', 'Cơ mác ngắn, cơ mác ba, cơ gấp ngón út ngắn'];
  for (let k = 1; k <= 5; k++) {
    B('mt_' + k, `Xương đốt bàn chân ${TR[k - 1]} (${TN[k - 1]})`, `Os metatarsi ${TR[k - 1]}`, `Metatarsal ${k}`,
      `Xương đốt bàn chân thứ ${k}, nâng đỡ ${TN[k - 1]}.`,
      k === 1 ? 'Ngắn, to và chắc nhất, chịu lực chính khi bước đi; dưới chỏm có 2 xương vừng.' : k === 5 ? 'Nền phía ngoài có củ nền xương đốt bàn V (nơi bám cơ mác ngắn, dễ gãy).' : 'Xương dài mảnh gồm nền, thân và chỏm.',
      `Khớp cổ chân–bàn chân với ${MTJ[k - 1]}; khớp bàn–ngón với đốt gần ${TN[k - 1]}.`, MTM[k - 1]);
  }
  B('fph_hallux_prox', 'Đốt gần ngón chân cái', 'Phalanx proximalis hallucis', 'Hallux proximal phalanx', 'Đốt gần ngón chân cái (ngón cái chỉ có 2 đốt).', 'To và khỏe hơn các ngón khác.', 'Khớp bàn–ngón I và khớp gian đốt ngón cái.', 'Cơ dạng/khép ngón cái, cơ gấp ngón cái ngắn, cơ duỗi các ngón chân ngắn');
  B('fph_hallux_dist', 'Đốt xa ngón chân cái', 'Phalanx distalis hallucis', 'Hallux distal phalanx', 'Đốt xa ngón chân cái.', 'Rộng, có lồi củ đốt xa nâng đỡ móng chân.', 'Khớp gian đốt ngón cái.', 'Cơ gấp ngón cái dài, cơ duỗi ngón cái dài');
  for (let t = 2; t <= 5; t++) {
    const tn = TN[t - 1], rm = TR[t - 1];
    B(`fph_t${t}_prox`, `Đốt gần ${tn}`, `Phalanx proximalis digiti ${rm} pedis`, `Toe ${t} proximal phalanx`, `Đốt gần của ${tn}.`, 'Ngắn hơn đốt ngón tay, thân mảnh.', `Khớp bàn–ngón (đốt bàn ${rm}) và khớp gian đốt gần.`, 'Các cơ gian cốt, cơ giun bàn chân');
    B(`fph_t${t}_mid`, `Đốt giữa ${tn}`, `Phalanx media digiti ${rm} pedis`, `Toe ${t} middle phalanx`, `Đốt giữa của ${tn}.`, 'Rất ngắn và nhỏ (ngón V đôi khi dính với đốt xa).', 'Khớp gian đốt gần và khớp gian đốt xa.', 'Cơ gấp các ngón chân ngắn, cơ duỗi các ngón chân dài');
    B(`fph_t${t}_dist`, `Đốt xa ${tn}`, `Phalanx distalis digiti ${rm} pedis`, `Toe ${t} distal phalanx`, `Đốt xa của ${tn}.`, 'Nhỏ, có lồi củ đầu xa nâng đỡ móng.', 'Khớp gian đốt xa.', 'Cơ gấp các ngón chân dài, cơ duỗi các ngón chân dài');
  }
})();
