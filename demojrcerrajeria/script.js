(function () {
  var WA = "573104303411";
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
  var CASOS = ["Se me quedó cerrado mi carro", "Necesito revisar o cambiar la cerradura de mi puerta", "Quiero una cerradura digital instalada", "Necesito bisagras de piso para una puerta de vidrio"], idx = 0;
  var fB = $("#fBarrio"), oMsg = $("#oMsg"), oE = $("#oEnviar");
  function pintar() {
    var b = fB.value.trim();
    var m = "¡Hola! Los vi en Google (Cerrajería JR, Cali). " + CASOS[idx] + ".";
    if (b) m += "\nEstoy en: " + b + ", Cali.";
    m += "\n¿Cuánto cuesta y cuánto demoran en llegar? Gracias.";
    oMsg.textContent = m; oE.href = waLink(m);
  }
  $$(".tab").forEach(function (t) {
    t.addEventListener("click", function () {
      idx = +t.getAttribute("data-i");
      $$(".tab").forEach(function (x) { x.setAttribute("aria-selected", x === t ? "true" : "false"); });
      $$(".pane").forEach(function (p) { p.hidden = (+p.getAttribute("data-i") !== idx); });
      pintar();
    });
  });
  fB.addEventListener("input", pintar);
  pintar();
})();
