/* =====================================================================
 * body.js — Thân người nền: đầu, thân, tay (bàn tay + 5 ngón), chân (bàn chân + 5 ngón)
 * ===================================================================== */
(function () {
  'use strict';
  const AN = window.AN;
  const { V, hp } = AN.H;
  const { Sh, El, Wr, Hp, Kn, An, HC, HR } = AN.LM;
  const { HM, FM } = AN.FR;
  const q = AN.q;

  // [s, bán kính lõi, bán kính "da"]
  const PROFILES = {
    arm:     [[0, 0.04, 0.066], [0.3, 0.037, 0.06], [0.6, 0.035, 0.056], [1, 0.03, 0.046]],
    forearm: [[0, 0.031, 0.048], [0.25, 0.032, 0.052], [0.6, 0.024, 0.038], [1, 0.018, 0.028]],
    thigh:   [[0, 0.064, 0.11], [0.35, 0.062, 0.102], [0.7, 0.052, 0.086], [1, 0.042, 0.066]],
    shank:   [[0, 0.042, 0.066], [0.2, 0.043, 0.078], [0.55, 0.031, 0.056], [1, 0.025, 0.04]]
  };

  /* ---------- Bàn tay: lòng bàn tay + 4 ngón + ngón cái ---------- */
  function handGeometry(grow) {
    const g = grow || 0;
    const parts = [];
    // lòng bàn tay (dẹt, hướng ra trước)
    parts.push(AN.rod([
      q(HM(0.0, 0.0, 0.0), 0.026 + g, 0.013 + g), q(HM(0.03, 0.002, 0.0), 0.034 + g, 0.013 + g),
      q(HM(0.065, 0.0, 0.0), 0.04 + g, 0.012 + g), q(HM(0.097, -0.002, 0.0), 0.042 + g, 0.0105 + g)
    ], { round: false }));
    // mô cái (cơ ô mô cái)
    parts.push(AN.ellipsoid(HM(0.04, 0.014, 0.03).p.toArray(), [0.026 + g, 0.014 + g, 0.02 + g], { rot: [0, 0, -0.2] }));
    // các ngón: [lệch ngang, vị trí MCP (m), chiều dài (m), bán kính]
    const fingers = [[0.029, 0.097, 0.073, 0.0088], [0.0095, 0.099, 0.088, 0.009], [-0.0095, 0.095, 0.08, 0.0086], [-0.028, 0.089, 0.064, 0.0078]];
    const curl = [0.1, 0.32, 0.5]; // độ gập tích luỹ (rad) tại mỗi khớp
    fingers.forEach(([lt, a0, L, r], i) => {
      const segs = [0.45, 0.28, 0.27];
      let a = a0, fr = -0.002 + 0 * i, ang = 0.05;
      const pts = [q(HM(a, fr, lt), r + g, r * 0.9 + g)];
      segs.forEach((s, k) => {
        ang += curl[k] * 0.55;
        a += Math.cos(ang) * L * s; fr += Math.sin(ang) * L * s;
        const rr = r * (1 - 0.13 * (k + 1));
        pts.push(q(HM(a, fr, lt), rr + g, rr * 0.9 + g));
      });
      parts.push(AN.rod(pts, { round: true }));
    });
    // ngón cái
    parts.push(AN.rod([
      q(HM(0.022, 0.012, 0.022), 0.0125 + g, 0.011 + g), q(HM(0.058, 0.024, 0.042), 0.0115 + g, 0.0105 + g),
      q(HM(0.085, 0.034, 0.056), 0.0105 + g, 0.0098 + g), q(HM(0.106, 0.04, 0.062), 0.0088 + g, 0.0085 + g)
    ], { round: true }));
    return AN.mergeGeo(parts);
  }

  /* ---------- Bàn chân: gót, cung chân, 5 ngón ---------- */
  function footGeometry(grow) {
    const g = grow || 0;
    const parts = [];
    parts.push(AN.rod([
      q(FM(0.0, 0.034, 0.004), 0.029 + g, 0.031 + g, ), q(FM(0.03, 0.04, 0.004), 0.034 + g, 0.038 + g),
      q(FM(0.08, 0.034, 0.002), 0.036 + g, 0.033 + g), q(FM(0.14, 0.022, 0.0), 0.041 + g, 0.021 + g),
      q(FM(0.19, 0.0185, 0.0), 0.046 + g, 0.0175 + g)
    ].map((p) => { p[5] = 0; p[6] = 1; p[7] = 0; return p; })));
    // ngón chân: [lệch ngang, độ dài (m), bán kính]
    const toes = [[-0.03, 0.068, 0.0115], [-0.0115, 0.066, 0.0085], [0.005, 0.06, 0.0078], [0.02, 0.054, 0.0072], [0.034, 0.046, 0.0066]];
    toes.forEach(([lt, L, r]) => {
      const a0 = 0.19, pts = [
        [FM(a0, r + 0.003, lt), r], [FM(a0 + L * 0.5, r + 0.003, lt), r * 0.95], [FM(a0 + L, r * 0.95 + 0.002, lt), r * 0.8]
      ].map(([pt, rr]) => { const p = q(pt, rr + g, rr * 0.9 + g); p[5] = 0; p[6] = 1; p[7] = 0; return p; });
      parts.push(AN.rod(pts, { round: true }));
    });
    return AN.mergeGeo(parts);
  }

  AN.buildBody = function () {
    const coreGroup = new THREE.Group();
    const skinGroup = new THREE.Group();

    const coreMat = new THREE.MeshStandardMaterial({ color: 0x4b5675, roughness: 0.72, metalness: 0.05, envMapIntensity: 0.5 });
    const skinMat = new THREE.MeshPhysicalMaterial({
      color: 0xf0c9b0, roughness: 0.45, metalness: 0, transparent: true, opacity: 0.2, depthWrite: false, envMapIntensity: 0.8
    });
    const eyeMat = new THREE.MeshStandardMaterial({ color: 0xf2f2f2, roughness: 0.3 });
    const pupilMat = new THREE.MeshStandardMaterial({ color: 0x151a24, roughness: 0.2 });

    function put(group, geom, mat, mirror, isCore) {
      const make = (flip) => {
        const m = new THREE.Mesh(geom, mat);
        m.userData.base = !!isCore;
        if (!isCore) m.raycast = function () {};
        if (flip) m.scale.x = -1;
        group.add(m);
        return m;
      };
      const m = make(false);
      if (mirror) make(true);
      return m;
    }
    function sphere(group, mat, p, r, mirror, isCore, sx, sy, sz) {
      const g = new THREE.SphereGeometry(r, 24, 16);
      const m = new THREE.Mesh(g, mat);
      m.position.copy(p);
      m.scale.set(sx || 1, sy || 1, sz || 1);
      m.userData.base = !!isCore;
      if (!isCore) m.raycast = function () {};
      group.add(m);
      if (mirror) {
        const r2 = m.clone();
        r2.position.x *= -1;
        r2.userData.base = !!isCore;
        if (!isCore) r2.raycast = function () {};
        group.add(r2);
      }
      return m;
    }

    [[coreGroup, coreMat, false], [skinGroup, skinMat, true]].forEach(([grp, mat, skin]) => {
      const isCore = !skin;
      const k = skin ? 1.0 : 0.94;
      const inf = skin ? 0.026 : 0.0;
      put(grp, AN.buildFromRings(AN.torsoRings(0.76, 1.6, 48, k, inf, isCore)), mat, false, isCore);
      // đầu: sọ + hàm + mũi + tai
      const hs = skin ? 1.06 : 0.97;
      sphere(grp, mat, HC, 1, false, isCore, HR.x * hs, HR.y * hs, HR.z * hs);
      const nose = hp(0, -0.18, 1, 0.0).p;
      sphere(grp, mat, nose.clone().add(V(0, 0, skin ? 0.012 : 0.004)), skin ? 0.02 : 0.016, false, isCore, 0.8, 1.25, 1);
      sphere(grp, mat, V(HR.x * hs * 0.99, HC.y - 0.005, HC.z - 0.008), 0.026, true, isCore, 0.35, 1, 0.7);
      sphere(grp, mat, V(0, HC.y - 0.095, HC.z + 0.045), 0.045, false, isCore, 1.0, 0.7, 0.9);

      const idx = skin ? 2 : 1;
      const tube = (A, B, prof) => put(grp, AN.limbTube(A, B, prof, skin, 1), mat, true, isCore);
      tube(Sh, El, PROFILES.arm);
      tube(El, Wr, PROFILES.forearm);
      tube(Hp, Kn, PROFILES.thigh);
      tube(Kn, An, PROFILES.shank);
      put(grp, handGeometry(skin ? 0.004 : 0), mat, true, isCore);
      put(grp, footGeometry(skin ? 0.004 : 0), mat, true, isCore);
      sphere(grp, mat, Sh, PROFILES.arm[0][idx] * 1.02, true, isCore);
      sphere(grp, mat, El, PROFILES.arm[3][idx] * 1.02, true, isCore);
      sphere(grp, mat, Wr, PROFILES.forearm[3][idx] * 1.05, true, isCore);
      sphere(grp, mat, Hp, PROFILES.thigh[0][idx] * 1.02, true, isCore);
      sphere(grp, mat, Kn, PROFILES.thigh[3][idx] * 1.02, true, isCore);
      sphere(grp, mat, An, PROFILES.shank[3][idx] * 1.05, true, isCore);
    });

    // mắt (nhẹ nhàng, không chói trắng để mặt nhìn tự nhiên hơn)
    const eyeMat2 = new THREE.MeshStandardMaterial({ color: 0x9aa4bd, roughness: 0.45 });
    const pupilMat2 = new THREE.MeshStandardMaterial({ color: 0x262e42, roughness: 0.35 });
    [1, -1].forEach((sg) => {
      const e = hp(0.31 * sg, 0.12, 1, -0.012).p;
      const g = new THREE.Mesh(new THREE.SphereGeometry(0.009, 14, 10), eyeMat2);
      g.position.copy(e); g.userData.base = true; coreGroup.add(g);
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.0045, 10, 8), pupilMat2);
      p.position.copy(e).add(V(0, 0, 0.006)); p.userData.base = true; coreGroup.add(p);
    });

    return { core: coreGroup, skin: skinGroup, coreMat, skinMat };
  };
})();
