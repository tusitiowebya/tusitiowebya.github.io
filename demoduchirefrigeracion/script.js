(function () {
  var WA = "5491130558444";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function waLink(msg) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(msg); }

  // menú móvil
  var nav = $("#nav"), burger = $(".burger");
  burger.addEventListener("click", function () {
    var o = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", o);
    burger.setAttribute("aria-label", o ? "Cerrar menú" : "Abrir menú");
  });
  $$("#menu a").forEach(function (a) {
    a.addEventListener("click", function () { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); });
  });

  // aparición al scroll
  var items = $$(".rv");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    items.forEach(function (el, i) { el.style.transitionDelay = (i % 3) * 70 + "ms"; io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add("in"); }); }

  $("#yr").textContent = new Date().getFullYear();

  // armador de pedido
  var st = { equipo: "", trabajo: "", lugar: "", cant: 1 };
  var oEquipo = $("#oEquipo"), oTrabajo = $("#oTrabajo"), oLugar = $("#oLugar"), oNombre = $("#oNombre"), oEnviar = $("#oEnviar");
  var fNombre = $("#fNombre"), fBarrio = $("#fBarrio");

  function setDd(el, val, vacio) {
    el.textContent = val || vacio;
    el.classList.toggle("vacio", !val);
  }
  function mensaje() {
    var nom = fNombre.value.trim(), bar = fBarrio.value.trim();
    var m = "Hola! Soy " + (nom || "un cliente") + ", los vi en Google (Duchi Refrigeración, Castelar).";
    m += "\n\nQuiero pedir:";
    m += "\n• Equipo: " + (st.equipo || "a definir");
    m += "\n• Trabajo: " + (st.trabajo || "a definir");
    m += "\n• Cantidad: " + st.cant + (st.cant === 1 ? " equipo" : " equipos");
    if (st.lugar) m += "\n• Lugar: " + st.lugar;
    if (bar) m += "\n• Zona: " + bar;
    m += "\n\nMe pasan presupuesto y coordinamos? Gracias!";
    return m;
  }
  function pintar() {
    setDd(oEquipo, st.equipo, "Elegí un equipo");
    setDd(oTrabajo, st.trabajo, "Elegí qué necesitás");
    oLugar.textContent = st.cant + (st.cant === 1 ? " equipo" : " equipos") + (st.lugar ? " · " + st.lugar : "") + (fBarrio.value.trim() ? " · " + fBarrio.value.trim() : "");
    setDd(oNombre, fNombre.value.trim(), "Tu nombre");
    oEnviar.href = waLink(mensaje());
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
  $("#mas").addEventListener("click", function () { st.cant = Math.min(10, st.cant + 1); $("#cant").textContent = st.cant; pintar(); });
  $("#menos").addEventListener("click", function () { st.cant = Math.max(1, st.cant - 1); $("#cant").textContent = st.cant; pintar(); });
  fNombre.addEventListener("input", pintar);
  fBarrio.addEventListener("input", pintar);
  pintar();

  // filtros de galería
  $$(".fl").forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.getAttribute("data-f");
      $$(".fl").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      $$(".gal figure").forEach(function (fig) { fig.hidden = !(f === "todo" || fig.getAttribute("data-c") === f); });
    });
  });

  // formulario de contacto
  $("#contactoForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var n = $("#cNombre").value.trim(), t = $("#cMsg").value.trim(), er = $("#cErr");
    if (!n || t.length < 5) { er.textContent = "Completá tu nombre y contá brevemente qué necesitás."; return; }
    er.textContent = "";
    window.open(waLink("Hola! Soy " + n + ", los vi en Google (Duchi Refrigeración). " + t), "_blank", "noopener");
  });

  // enlaces de WhatsApp con data-wa
  $$("a[data-wa]").forEach(function (a) {
    var num = (a.href.match(/wa\.me\/(\d+)/) || [0, WA])[1];
    a.addEventListener("click", function () { a.href = "https://wa.me/" + num + "?text=" + encodeURIComponent(a.getAttribute("data-wa")); });
  });
})();
