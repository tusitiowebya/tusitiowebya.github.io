(function () {
  var WA = "573016458778";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function waLink(msg) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(msg); }

  var nav = $("#nav"), burger = $(".burger");
  burger.addEventListener("click", function () {
    var o = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", o);
    burger.setAttribute("aria-label", o ? "Cerrar menú" : "Abrir menú");
  });
  $$("#menu a").forEach(function (a) {
    a.addEventListener("click", function () { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); });
  });

  var items = $$(".rv");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    items.forEach(function (el, i) { el.style.transitionDelay = (i % 3) * 60 + "ms"; io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add("in"); }); }

  $("#yr").textContent = new Date().getFullYear();

  // orden de servicio
  var st = { caso: "", cuando: "", puerta: "" };
  var fDir = $("#fDir"), fNom = $("#fNom");
  function dd(id, v, vacio) { var el = $(id); el.textContent = v || vacio; el.classList.toggle("vacio", !v); }
  function mensaje() {
    var n = fNom.value.trim();
    var m = "Hola, soy " + (n || "un cliente") + ", los encontré en Google (Cerrajería ALFA).";
    m += "\n\nMi solicitud:";
    m += "\n• Caso: " + (st.caso || "a definir");
    if (st.cuando) m += "\n• Para cuándo: " + st.cuando;
    if (fDir.value.trim()) m += "\n• Dónde estoy: " + fDir.value.trim() + ", Bogotá";
    if (st.puerta) m += "\n• Puerta: " + st.puerta;
    m += "\n\n¿Me confirman el valor y cuánto demoran en llegar? Gracias.";
    return m;
  }
  function pintar() {
    dd("#oCaso", st.caso, "Elige qué pasó");
    dd("#oCuando", st.cuando, "A definir");
    dd("#oDir", fDir.value.trim(), "Barrio o dirección");
    dd("#oPuerta", st.puerta, "Tipo de puerta");
    dd("#oNom", fNom.value.trim(), "Tu nombre");
    $("#oEnviar").href = waLink(mensaje());
  }
  $$(".opts[data-k]").forEach(function (g) {
    g.addEventListener("click", function (e) {
      var b = e.target.closest(".opt");
      if (!b) return;
      var k = g.getAttribute("data-k"), on = b.getAttribute("aria-pressed") === "true";
      $$(".opt", g).forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      st[k] = on ? "" : b.textContent;
      if (!on) b.setAttribute("aria-pressed", "true");
      pintar();
    });
  });
  [fDir, fNom].forEach(function (i) { i.addEventListener("input", pintar); });
  pintar();

  $("#contactoForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var n = $("#cNombre").value.trim(), t = $("#cMsg").value.trim(), er = $("#cErr");
    if (!n || t.length < 5) { er.textContent = "Completa tu nombre y cuenta brevemente qué necesitas."; return; }
    er.textContent = "";
    window.open(waLink("Hola, soy " + n + ", los encontré en Google (Cerrajería ALFA). " + t), "_blank", "noopener");
  });

  $$("a[data-wa]").forEach(function (a) {
    a.addEventListener("click", function () { a.href = waLink(a.getAttribute("data-wa")); });
  });
})();
