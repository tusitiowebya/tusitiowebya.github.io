(function () {
  var WA = "51957555387", BASE = "Hola, los vi en Google (Fumigación y control de plagas, Lima). ";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function waLink(msg) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(BASE + msg); }
  var nav = $("#nav"), burger = $(".burger");
  burger.addEventListener("click", function () {
    var o = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", o);
    burger.setAttribute("aria-label", o ? "Cerrar menú" : "Abrir menú");
  });
  $$("#menu a").forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }); });
  $("#yr").textContent = new Date().getFullYear();

  // hora en Lima
  var hb = $("#hora");
  function hora() {
    try { hb.textContent = new Date().toLocaleTimeString("es-PE", { timeZone: "America/Lima", hour: "2-digit", minute: "2-digit", hour12: true }).replace(/\s/g, " "); } catch (e) {}
  }
  hora(); setInterval(hora, 30000);

  // selector de plaga y lugar
  var P = [
    ["Chinches de cama", "una clienta cuenta en Google que se las solucionaron en una sola visita.", "veo chinches de cama"],
    ["Pulgas", "una clienta los recomienda en Google para fumigación de pulgas.", "tengo pulgas"],
    ["Garrapatas", "una clienta cuenta en Google que exterminaron las garrapatas de su vivienda.", "tengo garrapatas"],
    ["Ratas", "una clienta los recomienda en Google para limpieza y control de ratas.", "tengo ratas o ratones"],
    ["Otra plaga", "cuéntales con tus palabras qué ves y dónde.", "tengo una plaga que quiero consultar"]
  ];
  var L = ["en mi casa", "en mi departamento", "en mi local o negocio", "en mi jardín o patio"];
  var ip = 0, il = 0;
  var fD = $("#fDis"), oM = $("#oMsg"), oE = $("#oEnviar"), or = $("#orient");
  function pintar() {
    var d = fD.value.trim();
    var m = "Hola, " + P[ip][2] + " " + L[il] + (d ? ", en el distrito de " + d : "") + ".\n¿Pueden ayudarme? ¿Cómo coordinamos la visita y cuánto cuesta? Gracias.";
    or.textContent = P[ip][0] + ": " + P[ip][1];
    oM.textContent = m; oE.href = waLink(m);
  }
  function grupo(sel, set) {
    $$(sel + " .chip").forEach(function (t) {
      t.addEventListener("click", function () {
        set(+t.getAttribute("data-i"));
        $$(sel + " .chip").forEach(function (x) { x.setAttribute("aria-pressed", x === t ? "true" : "false"); });
        pintar();
      });
    });
  }
  grupo("#gPlaga", function (i) { ip = i; });
  grupo("#gLugar", function (i) { il = i; });
  fD.addEventListener("input", pintar); pintar();

  // filtro de la galería
  $$(".filtros .chip").forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.getAttribute("data-f");
      $$(".filtros .chip").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      $$(".g").forEach(function (g) { g.classList.toggle("hide", f !== "todo" && g.getAttribute("data-t") !== f); });
    });
  });

  // formulario de contacto
  $("#form").addEventListener("submit", function (e) {
    e.preventDefault();
    var n = $("#cN").value.trim(), d = $("#cD").value.trim(), t = $("#cM").value.trim();
    var m = "Hola" + (n ? ", soy " + n : "") + (d ? " y estoy en " + d : "") + ". " + (t || "Quisiera consultar por un servicio de fumigación.") + "\n¿Pueden ayudarme? Gracias.";
    window.open(waLink(m), "_blank", "noopener");
  });

  // palabras que se encienden con el scroll
  var w = $("#words");
  if (w) {
    var txt = w.textContent, hl = /^(Chinches|pulgas|garrapatas|ratas)/i;
    w.innerHTML = txt.split(" ").map(function (p) { return '<i class="' + (hl.test(p) ? "hl" : "") + '">' + p + "</i>"; }).join(" ");
    var ws = $$("i", w);
    var rm = document.documentElement.classList.contains("rm");
    function tick() {
      var r = w.getBoundingClientRect(), h = window.innerHeight;
      var pr = Math.min(1, Math.max(0, (h * 0.85 - r.top) / (h * 0.6 + r.height * 0.4)));
      var n = Math.round(pr * ws.length);
      ws.forEach(function (x, i) { x.classList.toggle("on", i < n); });
    }
    if (rm) ws.forEach(function (x) { x.classList.add("on"); });
    else { window.addEventListener("scroll", tick, { passive: true }); window.addEventListener("resize", tick); tick(); }
  }
})();
