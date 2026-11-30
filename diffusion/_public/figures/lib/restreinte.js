// ===========================================================================
// restreinte.js — la physique de la diffusion restreinte, en un seul endroit.
// Chaque fonction correspond à une équation des chapitres « diffusion restreinte »
// (étiquette entre parenthèses). Unités : µm, ms, D en µm²/ms (= 10⁻³ mm²/s),
// G en mT/m, q en rad/µm, b en s/mm².
// Formules vérifiées par simulation de Monte-Carlo (voir le README).
// Fonctionne dans le navigateur (window.RES) et dans Node (module.exports).
// ===========================================================================
(function (racine) {
  "use strict";
  const RES = {};
  const GAMMA = 267.522;                         // rad·ms⁻¹·mT⁻¹ (proton)
  RES.GAMMA = GAMMA;
  RES.g = (G) => GAMMA * G * 1e-6;               // γG en rad·ms⁻¹·µm⁻¹
  RES.bPGSE = (G, d, Dl) => 1000 * RES.g(G) ** 2 * d * d * (Dl - d / 3);   // s/mm²

  // ------------------------------------------------ deux parois distantes de a
  // Fonction de corrélation de la position (r-eq-correlation) :
  //   C(τ) = Σ_{k impair} c_k e^{-β_k τ},  c_k = 8a²/(k⁴π⁴),  β_k = k²π²D/a²
  RES.modesPlans = function (D, a, n = 200) {
    const m = [];
    for (let k = 1; k <= 2 * n - 1; k += 2) m.push({ c: 8 * a * a / (k ** 4 * Math.PI ** 4), beta: k * k * Math.PI * Math.PI * D / (a * a) });
    return m;
  };
  // Déplacement quadratique moyen (r-eq-msd-plans) : ⟨Δx²⟩ = 2[C(0) − C(t)]
  RES.msdPlans = function (t, D, a) {
    let s = 0;
    for (const { c, beta } of RES.modesPlans(D, a)) s += c * (1 - Math.exp(-beta * t));
    return 2 * s;
  };
  RES.dPlans = (t, D, a) => (t <= 0 ? D : RES.msdPlans(t, D, a) / (2 * t));
  // Limite des temps courts (r-eq-court) : D(t)/D0 ≈ 1 − (4/(3√π d)) (S/V) √(D0 t), ici d = 1, S/V = 2/a
  RES.dCourt = (t, D, a) => D * (1 - (4 / (3 * Math.sqrt(Math.PI))) * (2 / a) * Math.sqrt(D * t));
  // Limite des temps longs (r-eq-long) : ⟨Δx²⟩ → a²/6, D(t) → a²/(12t)
  RES.dLong = (t, a) => a * a / (12 * t);

  // ------------------------------------------------ cylindre de rayon R (perpendiculaire)
  // Racines de J1'(x) = 0, utilisées par la formule de van Gelderen (r-eq-cylindre)
  RES.XM = [1.8411837813, 5.3314427735, 8.5363163663, 11.7060049026, 14.8635886339, 18.0155278626,
    21.1643698409, 24.3113268572, 27.4570505710, 30.6019229726, 33.7461377429, 36.8899147258,
    40.0334570627, 43.1768679898, 46.3201772768, 49.4634067207];

  // ------------------------------------------------ approximation de la phase gaussienne
  // Intégrale double ∫∫ g(t1) g(t2) e^{−β|t1−t2|} pour la séquence PGSE (G = 1) (r-eq-ipgse)
  RES.Ipgse = function (beta, d, Dl) {
    if (beta * d < 1e-4) return 2 * beta * d * d * (Dl - d / 3);   // développement pour β petit (pores très larges)
    return (4 / beta ** 2) * (beta * d - 1 + Math.exp(-beta * d))
      - (2 / beta ** 2) * (Math.exp(-beta * (Dl - d)) + Math.exp(-beta * (Dl + d)) - 2 * Math.exp(-beta * Dl));
  };
  // Parois (r-eq-gpa-plans) : ln E = −½ (γG)² Σ c_k I(β_k)
  RES.lnEplans = function (G, d, Dl, D, a) {
    let s = 0;
    for (const { c, beta } of RES.modesPlans(D, a)) s += c * RES.Ipgse(beta, d, Dl);
    return -0.5 * RES.g(G) ** 2 * s;
  };
  // Cylindre (r-eq-cylindre), van Gelderen et al. 1994
  RES.lnEcyl = function (G, d, Dl, D, R) {
    let s = 0;
    for (const x of RES.XM) {
      const al = x / R, b = D * al * al;
      s += (2 * d / b - (2 + Math.exp(-b * (Dl - d)) - 2 * Math.exp(-b * d) - 2 * Math.exp(-b * Dl) + Math.exp(-b * (Dl + d))) / (b * b))
        / (al * al * (R * R * al * al - 1));
    }
    return -2 * RES.g(G) ** 2 * s;
  };
  // ADC mesuré (r-eq-adc-gpa) : ADC = −ln E / b, indépendant de G dans cette approximation
  RES.adc = function (geom, d, Dl, D, taille) {
    const G = 10, b = RES.bPGSE(G, d, Dl) / 1000;   // b en ms/µm²
    const lnE = geom === "cyl" ? RES.lnEcyl(G, d, Dl, D, taille / 2) : RES.lnEplans(G, d, Dl, D, taille);
    return -lnE / b;
  };
  // Limites « gradients longs » (r-eq-neuman) : ln E ≈ −k γ²G²δ L⁴/D
  //   parois de largeur a : k = 1/60, L = a ; cylindre de rayon R : k = 7/48, L = R
  RES.lnElong = (geom, G, d, D, taille) => (geom === "cyl" ? -(7 / 48) * RES.g(G) ** 2 * d * (taille / 2) ** 4 / D : -(1 / 60) * RES.g(G) ** 2 * d * taille ** 4 / D);

  // ------------------------------------------------ espace des q, temps longs (r-eq-forme)
  // Bessel J1 (approximation rationnelle classique, erreur < 1e-7)
  RES.j1 = function (x) {
    const ax = Math.abs(x);
    if (ax < 8) {
      const y = x * x;
      const a1 = x * (72362614232.0 + y * (-7895059235.0 + y * (242396853.1 + y * (-2972611.439 + y * (15704.48260 + y * (-30.16036606))))));
      const a2 = 144725228442.0 + y * (2300535178.0 + y * (18583304.74 + y * (99447.43394 + y * (376.9991397 + y))));
      return a1 / a2;
    }
    const z = 8 / ax, y = z * z, xx = ax - 2.356194491;
    const a1 = 1 + y * (0.183105e-2 + y * (-0.3516396496e-4 + y * (0.2457520174e-5 + y * (-0.240337019e-6))));
    const a2 = 0.04687499995 + y * (-0.2002690873e-3 + y * (0.8449199096e-5 + y * (-0.88228987e-6 + y * 0.105787412e-6)));
    const r = Math.sqrt(0.636619772 / ax) * (Math.cos(xx) * a1 - z * Math.sin(xx) * a2);
    return x < 0 ? -r : r;
  };
  // E(q) aux temps longs = |transformée de Fourier de la forme du pore|²
  RES.eForme = function (geom, q, taille) {
    if (geom === "cyl") { const x = q * taille / 2; return x < 1e-6 ? 1 : (2 * RES.j1(x) / x) ** 2; }
    if (geom === "sph") { const x = q * taille / 2; return x < 1e-4 ? 1 : (3 * (Math.sin(x) - x * Math.cos(x)) / x ** 3) ** 2; }
    const x = q * taille / 2; return x < 1e-6 ? 1 : (Math.sin(x) / x) ** 2;
  };
  // Parois, impulsions étroites, temps fini (r-eq-diffraction-finie), Tanner et Stejskal 1968
  RES.ePlans = function (q, Dl, D, a) {
    let x = q * a;
    if (Math.abs(x) < 1e-6) return 1;
    let E = 2 * (1 - Math.cos(x)) / (x * x);
    for (let n = 1; n < 80; n++) {
      let den = x * x - n * n * Math.PI * Math.PI;
      if (Math.abs(den) < 1e-4) { x += 1e-3; den = x * x - n * n * Math.PI * Math.PI; }
      const sg = n % 2 ? -1 : 1;
      E += 4 * x * x * Math.exp(-n * n * Math.PI * Math.PI * D * Dl / (a * a)) * (1 - sg * Math.cos(x)) / (den * den);
    }
    return E;
  };

  // ------------------------------------------------ deux compartiments avec échange (Kärger)
  // dm/dt = A m, A = [[−q²D1 − k1, k2], [k1, −q²D2 − k2]], k1 = 1/τ1, k2 = 1/τ2, p1/τ1 = p2/τ2 (r-eq-karger)
  // Renvoie E(b, Δ) en impulsions étroites (b = q²Δ). τ1 = Infinity : pas d'échange.
  RES.eKarger = function (b, Dl, p1, D1, D2, tau1) {
    const q2 = (b / 1000) / Dl, p2 = 1 - p1;
    const k1 = isFinite(tau1) && p2 > 0 ? 1 / tau1 : 0, k2 = k1 > 0 ? (p1 / p2) * k1 : 0;
    const a11 = -q2 * D1 - k1, a12 = k2, a21 = k1, a22 = -q2 * D2 - k2;
    const tr = a11 + a22, det = a11 * a22 - a12 * a21, disc = Math.sqrt(Math.max(0, tr * tr / 4 - det));
    const lp = tr / 2 + disc, lm = tr / 2 - disc;
    if (disc < 1e-12) { const e = Math.exp(lp * Dl); return e * (p1 + p2) + e * Dl * ((a11 - lp) * p1 + a12 * p2 + a21 * p1 + (a22 - lp) * p2); }
    const ep = Math.exp(lp * Dl), em = Math.exp(lm * Dl);
    // exp(AΔ) = [e^{λ+Δ}(A − λ−I) − e^{λ−Δ}(A − λ+I)] / (λ+ − λ−)
    const m1 = (ep * ((a11 - lm) * p1 + a12 * p2) - em * ((a11 - lp) * p1 + a12 * p2)) / (lp - lm);
    const m2 = (ep * (a21 * p1 + (a22 - lm) * p2) - em * (a21 * p1 + (a22 - lp) * p2)) / (lp - lm);
    return m1 + m2;
  };
  // D et K apparents d'une courbe E(b) : ln E = −bD + b²D²K/6 + … (r-eq-kurtosis)
  RES.dk = function (lnE, h = 4) {
    const l1 = lnE(h), l2 = lnE(2 * h), c = (l2 - 2 * l1) / (2 * h * h), D = -(l1 - c * h * h) / h;
    return { D: 1000 * D, K: 6 * c / (D * D) };
  };

  // ------------------------------------------------ tissu 2D (cellules sur réseau hexagonal)
  // Même modèle que la figure « L'eau entre les cellules » : pas S = 10 µm, domaine périodique,
  // D = 3,0 entre les cellules, 1,0 dedans, membrane franchie avec la probabilité PERM par pas.
  RES.TISSU = { S: 10, NX: 6, NY: 6, D_EXT: 3.0, D_INT: 2.0, PERM: 0.04, DT: 0.05,
    rayons: { sain: 0.42, avc: 0.49, oedeme: 0.34 } };
  const T = RES.TISSU, ROWH = T.S * Math.sqrt(3) / 2;
  T.W = T.NX * T.S; T.H = T.NY * ROWH; T.ROWH = ROWH;
  const mod = (a, n) => ((a % n) + n) % n;
  RES.cellule = function (x, y, R) {
    const j0 = Math.round(y / ROWH);
    for (let j = j0 - 1; j <= j0 + 1; j++) {
      const off = mod(j, 2) ? T.S / 2 : 0, i = Math.round((x - off) / T.S);
      for (let ii = i - 1; ii <= i + 1; ii++) {
        const dx = x - (ii * T.S + off), dy = y - j * ROWH;
        if (dx * dx + dy * dy < R * R) return mod(j, T.NY) * T.NX + mod(ii, T.NX);
      }
    }
    return -1;
  };
  RES.pas = function (w, R, rnd) {
    const D = w.c >= 0 ? T.D_INT : T.D_EXT, st = Math.sqrt(2 * D * T.DT);
    const nx = w.x + st * rnd.gauss(), ny = w.y + st * rnd.gauss(), c2 = RES.cellule(nx, ny, R);
    if (c2 !== w.c && rnd() > T.PERM) return;
    w.x = nx; w.y = ny; w.c = c2;
  };
  // D(t) du tissu, mesuré aux temps `temps` (ms) sur N molécules ; renvoie aussi la fraction intracellulaire
  RES.dTissu = function (rFrac, temps, N, rnd) {
    const R = rFrac * T.S, tmax = Math.max(...temps), ns = Math.round(tmax / T.DT);
    const idx = temps.map((t) => Math.round(t / T.DT)), msd = temps.map(() => 0);
    let intra = 0;
    for (let n = 0; n < N; n++) {
      const w = { x: rnd() * T.W, y: rnd() * T.H, c: 0 }; w.c = RES.cellule(w.x, w.y, R);
      if (w.c >= 0) intra++;
      const x0 = w.x; let j = 0;
      for (let k = 1; k <= ns; k++) {
        RES.pas(w, R, rnd);
        while (j < idx.length && idx[j] === k) { msd[j] += (w.x - x0) ** 2; j++; }
      }
    }
    return { D: msd.map((m, i) => m / N / (2 * temps[i])), fIntra: intra / N };
  };

  if (typeof module !== "undefined" && module.exports) module.exports = RES; else racine.RES = RES;
})(typeof window !== "undefined" ? window : this);
