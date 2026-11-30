// ===========================================================================
// defi.js — briques communes des figures-exercices (« défis ») : générateur
// pseudo-aléatoire reproductible, champ de réponse vérifié, question à choix,
// solution repliée. Dépend de ui.js (UI.el, UI.t, UI.fmt).
// ===========================================================================
(function () {
  "use strict";
  const DEFI = {};
  const t = UI.t;
  const REG = { rep: [], choix: [], sol: [] };

  // Générateur reproductible (mulberry32) ; r() uniforme dans [0, 1), r.gauss() normale centrée réduite
  DEFI.rng = function (seed) {
    let s = (seed >>> 0) || 1;
    const r = () => { s += 0x6D2B79F5; let x = Math.imul(s ^ (s >>> 15), 1 | s); x ^= x + Math.imul(x ^ (x >>> 7), 61 | x); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
    r.gauss = () => { let u = 0; while (u === 0) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); };
    r.entre = (a, b) => a + (b - a) * r();
    return r;
  };

  // Lit un nombre écrit à la française ou à l'anglaise (« 10,5 » ou « 10.5 »)
  DEFI.nombre = (s) => { const v = parseFloat(String(s).trim().replace(/\s/g, "").replace(",", ".")); return isFinite(v) ? v : NaN; };

  // Champ de réponse : {label, unit, verifier(v) -> {ok, msg}} ; renvoie {el, reset()}
  DEFI.reponse = function (parent, o) {
    const inp = UI.el("input", { type: "text", inputmode: "decimal", class: "defi-in", "aria-label": o.label.replace(/<[^>]+>/g, "") });
    const btn = UI.el("button", { type: "button", class: "btn primary", html: t("Vérifier", "Check") });
    const fb = UI.el("div", { class: "defi-fb" });
    const row = UI.el("div", { class: "defi-rep" }, [UI.el("label", { html: o.label }), inp, o.unit ? UI.el("span", { class: "unit", html: o.unit }) : null, btn]);
    const box = UI.el("div", { class: "defi-bloc" }, [row, fb]);
    (typeof parent === "string" ? document.querySelector(parent) : parent).appendChild(box);
    const go = () => {
      const v = DEFI.nombre(inp.value);
      if (!isFinite(v)) { fb.className = "defi-fb ko"; fb.innerHTML = t("Entrez un nombre.", "Enter a number."); return; }
      const r = o.verifier(v);
      fb.className = "defi-fb " + (r.ok ? "ok" : "ko");
      fb.innerHTML = (r.ok ? "✓ " : "✗ ") + r.msg;
      if (o.onVerifie) o.onVerifie(r.ok, v);
    };
    btn.addEventListener("click", go);
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
    const api = { el: box, input: inp, go, reset() { inp.value = ""; fb.className = "defi-fb"; fb.innerHTML = ""; } };
    REG.rep.push(api);
    return api;
  };

  // Question à choix : {question, options: [[valeur, texte]], bonne, explication(valeur) -> html, onChoix}
  DEFI.choix = function (parent, o) {
    const fb = UI.el("div", { class: "defi-fb" });
    const btns = UI.el("div", { class: "defi-opts" });
    const box = UI.el("div", { class: "defi-bloc" }, [o.question ? UI.el("div", { class: "defi-q", html: o.question }) : null, btns, fb]);
    (typeof parent === "string" ? document.querySelector(parent) : parent).appendChild(box);
    const liste = o.options.map(([v, txt]) => {
      const b = UI.el("button", { type: "button", class: "btn", html: txt });
      b.addEventListener("click", () => api.choisir(v));
      btns.appendChild(b);
      return [v, b];
    });
    const api = {
      el: box, valeur: null,
      choisir(v, silencieux) {
        api.valeur = v;
        liste.forEach(([bv, b]) => { b.classList.toggle("on", bv === v); });
        if (o.bonne !== undefined) {
          const ok = v === o.bonne;
          fb.className = "defi-fb " + (ok ? "ok" : "ko");
          fb.innerHTML = (ok ? "✓ " : "✗ ") + (o.explication ? o.explication(v, ok) : "");
        }
        if (!silencieux && o.onChoix) o.onChoix(v);
      },
      reset() { api.valeur = null; liste.forEach(([, b]) => b.classList.remove("on")); fb.className = "defi-fb"; fb.innerHTML = ""; },
      options: o.options, bonne: o.bonne,
    };
    REG.choix.push(api);
    return api;
  };

  // Solution repliée : un bouton qui affiche ou cache un bloc de texte (html ou fonction -> html)
  DEFI.solution = function (parent, contenu, onOuvre) {
    const div = UI.el("div", { class: "defi-sol", style: "display:none" });
    const b = UI.el("button", { type: "button", class: "btn", html: t("Voir la solution", "Show the solution") });
    b.addEventListener("click", () => {
      const ouvert = div.style.display !== "none";
      div.style.display = ouvert ? "none" : "";
      b.innerHTML = ouvert ? t("Voir la solution", "Show the solution") : t("Cacher la solution", "Hide the solution");
      if (!ouvert) { div.innerHTML = typeof contenu === "function" ? contenu() : contenu; if (onOuvre) onOuvre(); }
    });
    const box = UI.el("div", { class: "defi-bloc" }, [b, div]);
    (typeof parent === "string" ? document.querySelector(parent) : parent).appendChild(box);
    const api = { el: box, ouvrir() { if (div.style.display === "none") b.click(); }, fermer() { div.style.display = "none"; b.innerHTML = t("Voir la solution", "Show the solution"); }, ouvert: () => div.style.display !== "none" };
    REG.sol.push(api);
    return api;
  };

  // Écart relatif en pour cent, pour les messages
  DEFI.ecart = (v, vrai) => Math.round(100 * Math.abs(v - vrai) / Math.abs(vrai));

  // Mode « ouvert » (adresse ...?ouvert=1) : toutes les réponses reçoivent un retour (la mauvaise
  // réponse, au message le plus long) et toutes les solutions sont dépliées. Sert à mesurer la
  // hauteur maximale de la figure (outils/hauteurs.py), pour que l'iframe du livre ne soit jamais
  // trop courte une fois l'exercice fait.
  DEFI.ouvrirTout = function () {
    REG.choix.forEach((c) => { const faux = c.options.find(([v]) => v !== c.bonne) || c.options[0]; c.choisir(faux[0]); });
    REG.rep.forEach((r) => { r.input.value = "123456"; r.go(); });
    REG.sol.forEach((s) => s.ouvrir());
  };
  if (UI.param("ouvert")) window.addEventListener("load", () => setTimeout(DEFI.ouvrirTout, 50));

  window.DEFI = DEFI;
})();
