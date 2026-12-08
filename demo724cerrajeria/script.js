(function () {
  var WA = "573204929502";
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

  var st = { donde: "", que: "", cuando: "" };
  var oD = $("#oDonde"), oQ = $("#oQue"), oC = $("#oCuando"), oN = $("#oNombre"), oB = $("#oBarrio"), oE = $("#oEnviar");
  var fN = $("#fNombre"), fB = $("#fBarrio");
  function setDd(el, v, vacio) { el.textContent = v || vacio; el.classList.toggle("vacio", !v); }
  function mensaje() {
    var n = fN.value.trim(), b = fB.value.trim();
    var m = "¡Hola! Soy " + (n || "un cliente") + ", los vi en Google (Cerrajería 7-24, Bogotá).";
    m += "\n\nMi caso:";
    m += "\n• Cerradura: " + (st.donde || "a definir");
    m += "\n• Necesito: " + (st.que || "a definir");
    m += "\n• Para: " + (st.cuando || "a definir");
    if (b) m += "\n• Barrio: " + b;
    m += "\n\n¿Me confirman valor y cuánto demoran? Gracias.";
    return m;
  }
  function pintar() {
    setDd(oD, st.donde, "Elige una opción"); setDd(oQ, st.que, "Elige una opción"); setDd(oC, st.cuando, "Elige una opción");
    setDd(oN, fN.value.trim(), "Tu nombre"); setDd(oB, fB.value.trim(), "Tu barrio");
    oE.href = waLink(mensaje());
  }
  $$(".opts[data-k]").forEach(function (g) {
    g.addEventListener("click", function (e) {
      var b = e.target.closest(".opt"); if (!b) return;
      $$(".opt", g).forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      b.setAttribute("aria-pressed", "true"); st[g.getAttribute("data-k")] = b.textContent; pintar();
    });
  });
  fN.addEventListener("input", pintar); fB.addEventListener("input", pintar);
  pintar();
})();
