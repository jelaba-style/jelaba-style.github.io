{
  const $ = (s) => document.querySelector(s);
  const NS = "http://www.w3.org/2000/svg";

  // Boutons de la robe
  for (let y = 246; y <= 474; y += 19) {
    const c = document.createElementNS(NS, "circle");
    c.setAttribute("cx", 300);
    c.setAttribute("cy", y);
    c.setAttribute("r", 5.5);
    $("#boutons").append(c);
  }

  // Variantes : le titre, le tissu et sa légende changent ensemble
  const variantes = {
    humain: ["Être humain", "Cinq tissus, une seule coupe. Dessin d’illustration."],
    kuba: ["aFricain", "Motif inspiré du velours kuba, Congo. Dessin d’illustration."],
    sadou: ["aRabe", "Motif inspiré du tissage sadou, péninsule Arabique. Dessin d’illustration."],
    asanoha: ["aSiatique", "Motif asanoha, la feuille de chanvre, Japon. Dessin d’illustration."],
    patchwork: ["aMéricain", "Motif inspiré des courtepointes en patchwork, États-Unis. Dessin d’illustration."],
    tartan: ["eUropéen", "Motif inspiré du tartan, Écosse. Dessin d’illustration."],
  };
  const pans = [...document.querySelectorAll(".pan")];
  const origine = pans.map((p) => p.getAttribute("fill"));
  const calme = matchMedia("(prefers-reduced-motion: reduce)");
  let minuteries = [];

  const choisir = (v) => {
    const [nom, legende] = variantes[v];
    $("#qui").textContent = nom;
    $("#tissu").textContent = legende;
    document.querySelectorAll(".choix button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.v === v));
    minuteries.forEach(clearTimeout);
    minuteries = pans.map((p, i) =>
      setTimeout(() => p.setAttribute("fill", v === "humain" ? origine[i] : `url(#t-${v})`), calme.matches ? 0 : i * 55)
    );
  };
  $(".choix").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) choisir(b.dataset.v);
  });

  // Maquette du partage des mesures
  $("#maisons").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const oui = b.getAttribute("aria-checked") !== "true";
    b.setAttribute("aria-checked", oui);
    b.querySelector("small").textContent = oui ? "Voit et met à jour vos mesures" : "Ne voit rien";
  });

  // Contact
  if (CONFIG.email) {
    const a = document.createElement("a");
    a.href = "mailto:" + CONFIG.email;
    a.textContent = CONFIG.email;
    $("#adresse").replaceChildren(a);
  }
}
