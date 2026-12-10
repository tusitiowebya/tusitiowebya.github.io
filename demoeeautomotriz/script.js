(function () {
  var WA = "51959639662", BASE = "Hola, los vi en Google (E&E Automotriz Aire Acondicionado, Arequipa). ";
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
  var hb = $("#hora");
  function hora() { try { hb.textContent = new Date().toLocaleTimeString("es-PE", { timeZone: "America/Lima", hour: "2-digit", minute: "2-digit", hour12: true }); } catch (e) {} }
  hora(); setInterval(hora, 30000);

  var V = [["auto o camioneta", "Mi vehículo es un auto o camioneta."], ["van o combi", "Mi vehículo es una van o combi."], ["camión", "Mi vehículo es un camión."], ["maquinaria", "Es una máquina pesada."]];
  var S = [
    ["No enfría: pregunta por revisión del sistema y de la carga del aire.", "el aire acondicionado no enfría", -70],
    ["Enfría poco: puede ser carga, flujo de aire o componentes. Lo define el taller al revisarlo.", "el aire enfría poco", -25],
    ["Ruido: conviene revisarlo pronto para que no se dañe más.", "el aire hace ruido al encenderlo", 10],
    ["Mal olor: pide revisión del sistema que está detrás del tablero.", "sale mal olor por la ventilación", 40],
    ["Cuéntales el síntoma con tus palabras.", "tiene otro problema que quiero explicar", 0]
  ];
  var iv = 0, is = 0;
  var fV = $("#fVeh"), oM = $("#oMsg"), oE = $("#oEnviar"), or = $("#orient"), nd = $("#needle");
  function pintar() {
    var v = fV.value.trim();
    var m = "Hola, el aire acondicionado de mi vehículo: " + S[is][1] + ". " + V[iv][1];
    if (v) m += "\nMarca, modelo y año: " + v + ".";
    m += "\n¿Cuándo puedo llevarlo y cuánto cuesta la revisión? Gracias.";
    or.textContent = S[is][0]; oM.textContent = m; oE.href = waLink(m);
    nd.style.transform = "rotate(" + S[is][2] + "deg)";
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
  grupo("#gVeh", function (i) { iv = i; });
  grupo("#gSin", function (i) { is = i; });
  fV.addEventListener("input", pintar); pintar();

  $("#form").addEventListener("submit", function (e) {
    e.preventDefault();
    var n = $("#cN").value.trim(), v = $("#cV").value.trim(), t = $("#cM").value.trim();
    var m = "Hola" + (n ? ", soy " + n : "") + ". " + (t || "Quisiera hacer una consulta sobre el aire acondicionado de mi vehículo.") + (v ? "\nMi vehículo: " + v + "." : "") + "\n¿Pueden ayudarme? Gracias.";
    window.open(waLink(m), "_blank", "noopener");
  });

  var w = $("#words");
  if (w) {
    var hl = /^(aire|no|enfría|taller)/i;
    w.innerHTML = w.textContent.split(" ").map(function (p, k) { return '<i class="' + (k >= 2 && k <= 4 ? "hl" : "") + '">' + p + "</i>"; }).join(" ");
    var ws = $$("i", w), rm = document.documentElement.classList.contains("rm");
    var tick = function () {
      var r = w.getBoundingClientRect(), h = window.innerHeight;
      var pr = Math.min(1, Math.max(0, (h * 0.85 - r.top) / (h * 0.6 + r.height * 0.4)));
      var n = Math.round(pr * ws.length);
      ws.forEach(function (x, i) { x.classList.toggle("on", i < n); });
    };
    if (rm) ws.forEach(function (x) { x.classList.add("on"); });
    else { window.addEventListener("scroll", tick, { passive: true }); window.addEventListener("resize", tick); tick(); }
  }
})();
