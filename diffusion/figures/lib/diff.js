// ===========================================================================
// diff.js — la physique du livre de diffusion, en un seul endroit.
// Toutes les équations ici sont celles écrites dans les chapitres (mêmes
// étiquettes d'équation en commentaire).
// Unités : temps en ms, longueurs en µm, D en µm²/ms (= 10⁻³ mm²/s),
//          G en mT/m, b en s/mm². Donc b·D (sans unité) = b × D × 10⁻³.
// Dépend de ui.js et, pour les images, de data/cerveau.js.
// ===========================================================================
(function () {
  "use strict";
  const DIFF = {};
  DIFF.GAMMA = 267.522;                 // rad·ms⁻¹·mT⁻¹ (proton)
  const L = (fr, en) => ({ fr, en });

  // Valeurs typiques à 3 T. D = diffusivité moyenne (10⁻³ mm²/s), T2 en ms.
  // (ordres de grandeur : Pierpaoli 1996, Moseley 1990 ; voir le chapitre 1)
  DIFF.T = {
    sb:  { nom: L("Substance blanche", "White matter"), court: L("SB", "WM"),  T2: 80,   D: 0.70, DP: 0.70 },
    sg:  { nom: L("Substance grise", "Gray matter"),    court: L("SG", "GM"),  T2: 110,  D: 0.85, DP: 0.82 },
    lcr: { nom: L("LCR", "CSF"),                        court: L("LCR", "CSF"), T2: 2000, D: 3.00, DP: 1.00 },
    gr:  { nom: L("Graisse", "Fat"),                    court: L("Gr.", "Fat"), T2: 130,  D: 0.05, DP: 0.00 },   // supprimée (DP = 0)
    mu:  { nom: L("Muscle", "Muscle"),                  court: L("Mu.", "Mu."), T2: 32,   D: 1.50, DP: 0.75 },
    les: { nom: L("Lésion", "Lesion"),                  court: L("Lés.", "Les."), T2: 90, D: 0.40, DP: 0.72 },
  };
  DIFF.ids = ["sb", "sg", "lcr", "gr", "les", "mu"];
  // Trois natures possibles pour la lésion du cerveau simulé
  DIFF.LESIONS = {
    avc:   { nom: L("AVC aigu (œdème cytotoxique)", "Acute stroke (cytotoxic edema)"), T2: 90, D: 0.40, DP: 0.72 },
    oedeme: { nom: L("Œdème vasogénique", "Vasogenic edema"),                          T2: 220, D: 1.10, DP: 0.90 },
    aucune: { nom: L("Aucune lésion", "No lesion"),                                    T2: 80,  D: 0.70, DP: 0.70 },
  };
  DIFF.nom = (o) => o[UI.lang] || o.fr;

  // ---------------------------------------------------------------- valeur de b
  // (eq-q)  q = γ G δ                         [rad/µm]
  DIFF.q = (G, delta) => DIFF.GAMMA * G * 1e-6 * delta;
  // (eq-b)  b = γ² G² δ² (Δ − δ/3)            [s/mm²]
  DIFF.b = (G, delta, Delta) => { const q = DIFF.q(G, delta); return 1000 * q * q * (Delta - delta / 3); };
  // (eq-sb) S/S0 = exp(−b D)
  DIFF.att = (b, D) => Math.exp(-b * D * 1e-3);
  // (eq-dwi) S = DP · exp(−TE/T2) · exp(−b D)   (TR ≫ T1)
  DIFF.signal = (t, b, TE) => t.DP * Math.exp(-TE / t.T2) * DIFF.att(b, t.D);
  // (eq-adc2) ADC = ln(S0/Sb) / b              [10⁻³ mm²/s]
  DIFF.adc = (S0, Sb, b) => 1000 * Math.log(S0 / Sb) / b;

  // ------------------------------------------------------------------ tenseur
  // (eq-md) MD = (λ1+λ2+λ3)/3    (eq-fa) FA = sqrt(3/2) · |λ − MD| / |λ|
  DIFF.md = (l) => (l[0] + l[1] + l[2]) / 3;
  DIFF.fa = (l) => {
    const m = DIFF.md(l), n = l[0] * l[0] + l[1] * l[1] + l[2] * l[2];
    if (n <= 0) return 0;
    return Math.sqrt(1.5 * ((l[0] - m) ** 2 + (l[1] - m) ** 2 + (l[2] - m) ** 2) / n);
  };

  // ------------------------------------------------- diffusion entre deux plans
  // Déplacement quadratique moyen selon x entre deux parois distantes de a :
  // (eq-msd-plans) <Δx²> = a²/6 − (16a²/π⁴) Σ_{n impair} exp(−n²π²Dt/a²)/n⁴
  DIFF.msdPlans = function (t, D, a) {
    let s = 0;
    for (let n = 1; n < 60; n += 2) s += Math.exp(-n * n * Math.PI * Math.PI * D * t / (a * a)) / (n * n * n * n);
    return a * a / 6 - (16 * a * a / Math.pow(Math.PI, 4)) * s;
  };
  // Signal en impulsions étroites entre deux plans (Tanner et Stejskal 1968) :
  // (eq-diffraction) E = 2(1−cos qa)/(qa)² + 4(qa)² Σ e^{−n²π²DΔ/a²} [1−(−1)ⁿ cos qa]/[(qa)²−(nπ)²]²
  DIFF.ePlans = function (q, Delta, D, a) {
    let x = q * a;
    if (Math.abs(x) < 1e-6) return 1;
    let E = 2 * (1 - Math.cos(x)) / (x * x);
    for (let n = 1; n < 80; n++) {
      let den = x * x - n * n * Math.PI * Math.PI;
      if (Math.abs(den) < 1e-4) { x += 1e-3; den = x * x - n * n * Math.PI * Math.PI; }
      const sg = n % 2 ? -1 : 1;
      E += 4 * x * x * Math.exp(-n * n * Math.PI * Math.PI * D * Delta / (a * a)) * (1 - sg * Math.cos(x)) / (den * den);
    }
    return E;
  };

  // ---------------------------------------------------------------- hasard fixe
  // mulberry32 : même tirage à chaque chargement (les figures ne scintillent pas)
  DIFF.rng = function (seed) {
    let s = seed | 0;
    const rnd = () => { s = (s + 0x6D2B79F5) | 0; let r = Math.imul(s ^ (s >>> 15), 1 | s); r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r; return ((r ^ (r >>> 14)) >>> 0) / 4294967296; };
    rnd.gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(2 * Math.PI * rnd());
    return rnd;
  };

  // ------------------------------------------------------------ cerveau simulé 2D
  let _F = null;
  DIFF.cerveau = function () {
    if (_F) return _F;
    const src = window.CERVEAU;
    if (!src) throw new Error("data/cerveau.js non chargé");
    const n = src.w * src.h, F = { w: src.w, h: src.h, f: {} };
    for (const k of DIFF.ids) {
      const m = src.cartes[k], bin = atob(m.b64), a = new Float32Array(n);
      for (let i = 0; i < n; i++) a[i] = m.lo + (bin.charCodeAt(i) / 255) * (m.hi - m.lo);
      F.f[k] = a;
    }
    const rnd = DIFF.rng(2026);
    F.bruit = [];                       // 4 tirages complexes indépendants (une image = un tirage)
    for (let j = 0; j < 4; j++) {
      const nr = new Float32Array(n), ni = new Float32Array(n);
      for (let i = 0; i < n; i++) { nr[i] = rnd.gauss(); ni[i] = rnd.gauss(); }
      F.bruit.push([nr, ni]);
    }
    _F = F;
    return F;
  };
  // Image de magnitude pondérée en diffusion. p = {b, TE, lesion, bruit (écart-type), tirage}
  DIFF.simuler = function (p) {
    const F = DIFF.cerveau(), n = F.w * F.h, mag = new Float32Array(n), S = {};
    for (const k of DIFF.ids) {
      const t = k === "les" ? Object.assign({}, DIFF.T.les, DIFF.LESIONS[p.lesion || "avc"]) : DIFF.T[k];
      S[k] = DIFF.signal(t, p.b, p.TE);
    }
    const sig = p.bruit == null ? 0.004 : p.bruit, [nr, ni] = F.bruit[p.tirage || 0];
    for (let i = 0; i < n; i++) {
      let r = 0;
      for (const k of DIFF.ids) { const f = F.f[k][i]; if (f) r += f * S[k]; }
      mag[i] = Math.hypot(r + sig * nr[i], sig * ni[i]);
    }
    return { mag, S };
  };
  // Carte d'ADC à deux points (eq-adc2), masquée là où b = 0 n'a pas de signal
  DIFF.carteADC = function (S0, Sb, b, seuil) {
    const n = S0.length, out = new Float32Array(n);
    for (let i = 0; i < n; i++) out[i] = S0[i] > seuil && Sb[i] > 0 ? Math.max(0, DIFF.adc(S0[i], Sb[i], b)) : 0;
    return out;
  };
  DIFF.dessiner = function (ctx, data, rect, o = {}) {
    const F = DIFF.cerveau();
    const top = o.label ? 18 : 0, bot = o.sub ? 16 : 0;
    const r = UI.image(ctx, data, F.w, F.h, { x: rect.x, y: rect.y + top, w: rect.w, h: rect.h - top - bot }, o);
    if (o.label) UI.text(ctx, o.label, r.x + r.w / 2, rect.y + 8, { color: UI.css("--ink"), size: 12.5, weight: "600", align: "center" });
    if (o.sub) UI.text(ctx, o.sub, r.x + r.w / 2, r.y + r.h + 9, { color: UI.css("--ink2"), size: 11, align: "center" });
    return r;
  };

  window.DIFF = DIFF;
})();
