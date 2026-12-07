(function () {
  var WA = "5491127341098";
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

  // placa de datos
  var st = { equipo: "", necesito: "", donde: "" };
  var fMod = $("#fModelo"), fFalla = $("#fFalla"), fNom = $("#fNombre");
  function dd(id, v, vacio) { var el = $(id); el.textContent = v || vacio; el.classList.toggle("vacio", !v); }
  function mensaje() {
    var n = fNom.value.trim();
    var m = "Hola! Soy " + (n || "un cliente") + ", los vi en Google (Multiservicios Frío Calor, Castelar).";
    m += "\n\nMi consulta:";
    m += "\n• Equipo: " + (st.equipo || "a definir");
    m += "\n• Necesito: " + (st.necesito || "a definir");
    if (st.donde) m += "\n• Dónde: " + st.donde;
    if (fMod.value.trim()) m += "\n• Marca y modelo: " + fMod.value.trim();
    if (fFalla.value.trim()) m += "\n• Qué le pasa: " + fFalla.value.trim();
    m += "\n\nMe pasan precio y coordinamos? Gracias!";
    return m;
  }
  function pintar() {
    dd("#oEquipo", st.equipo, "Elegí un equipo");
    dd("#oNecesito", st.necesito, "Elegí qué necesitás");
    dd("#oDonde", st.donde, "A definir");
    dd("#oModelo", fMod.value.trim(), "Marca y modelo");
    dd("#oFalla", fFalla.value.trim(), "Contá qué le pasa");
    dd("#oNombre", fNom.value.trim(), "Tu nombre");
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
  [fMod, fFalla, fNom].forEach(function (i) { i.addEventListener("input", pintar); });
  pintar();

  $("#contactoForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var n = $("#cNombre").value.trim(), t = $("#cMsg").value.trim(), er = $("#cErr");
    if (!n || t.length < 5) { er.textContent = "Completá tu nombre y contá brevemente qué necesitás."; return; }
    er.textContent = "";
    window.open(waLink("Hola! Soy " + n + ", los vi en Google (Multiservicios Frío Calor). " + t), "_blank", "noopener");
  });

  $$("a[data-wa]").forEach(function (a) {
    a.addEventListener("click", function () { a.href = waLink(a.getAttribute("data-wa")); });
  });
})();
