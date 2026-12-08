(function () {
  var WA = "573227671683";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function waLink(msg) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(msg); }
  var nav = $("#nav"), burger = $(".burger");
  burger.addEventListener("click", function () {
    var o = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", o);
    burger.setAttribute("aria-label", o ? "Cerrar menú" : "Abrir menú");
  });
  $$("#menu a").forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }); });
  var items = $$(".rv");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: 0.1 });
    items.forEach(function (el, i) { el.style.transitionDelay = (i % 3) * 70 + "ms"; io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add("in"); }); }
  $("#yr").textContent = new Date().getFullYear();

  var que = "", mapa = "";
  var fB = $("#fBarrio"), oMsg = $("#oMsg"), oE = $("#oEnviar"), geo = $("#geo"), est = $("#geoEstado");
  function mensaje() {
    var b = fB.value.trim();
    var m = "¡Hola! Los vi en Google (Cerrajería Luminex El Shusito, Bogotá). Necesito ayuda urgente.";
    m += "\n\nSe me quedó cerrado: " + (que || "(por definir)");
    if (b) m += "\nEstoy en: " + b;
    if (mapa) m += "\nMi ubicación: " + mapa;
    m += "\n\n¿Cuánto demoran en llegar y cuánto cuesta? Gracias.";
    return m;
  }
  function pintar() { var m = mensaje(); oMsg.textContent = m; oE.href = waLink(m); }
  $$(".tile").forEach(function (t) {
    t.addEventListener("click", function () {
      $$(".tile").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      t.setAttribute("aria-pressed", "true"); que = t.textContent.trim(); pintar();
    });
  });
  fB.addEventListener("input", pintar);
  geo.addEventListener("click", function () {
    if (!navigator.geolocation) { est.textContent = "Tu navegador no permite compartir la ubicación. Escribe el barrio."; return; }
    est.textContent = "Buscando tu ubicación…";
    navigator.geolocation.getCurrentPosition(function (p) {
      mapa = "https://maps.google.com/?q=" + p.coords.latitude.toFixed(5) + "," + p.coords.longitude.toFixed(5);
      est.textContent = "Listo, la ubicación va en el mensaje."; pintar();
    }, function () { est.textContent = "No pudimos obtener la ubicación. Escribe tu barrio."; }, { enableHighAccuracy: true, timeout: 10000 });
  });
  pintar();
})();
