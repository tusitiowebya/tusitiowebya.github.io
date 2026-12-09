(function () {
  var WA = "573164215139";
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
  var S = [["Pregunta por revisión del sistema y de la carga del aire.", "el aire no enfría"], ["Puede ser carga, flujo de aire o componentes: lo define el taller al revisarlo.", "el aire enfría poco"], ["Conviene revisarlo pronto para que no se dañe más.", "el aire hace ruido al encenderlo"], ["Pide revisión del sistema que está detrás del tablero.", "sale mal olor por la ventilación"], ["Cuéntales el síntoma con tus palabras.", "tiene otro problema que quiero explicar"]], idx = 0;
  var fV = $("#fVeh"), oMsg = $("#oMsg"), oE = $("#oEnviar"), or = $("#orient");
  function pintar() {
    var v = fV.value.trim();
    var m = "¡Hola! Los vi en Google (TECNOAIRES, Cali). El aire acondicionado de mi vehículo " + S[idx][1] + ".";
    if (v) m += "\nMi vehículo: " + v + ".";
    m += "\n¿Cuándo puedo llevarlo y cuánto cuesta la revisión? Gracias.";
    or.textContent = S[idx][0]; oMsg.textContent = m; oE.href = waLink(m);
  }
  $$(".chip").forEach(function (t) {
    t.addEventListener("click", function () {
      idx = +t.getAttribute("data-i");
      $$(".chip").forEach(function (x) { x.setAttribute("aria-pressed", x === t ? "true" : "false"); });
      pintar();
    });
  });
  fV.addEventListener("input", pintar);
  pintar();
})();
