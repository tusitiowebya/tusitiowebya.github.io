(function () {
  var WA = "5491126783506";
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
    }, { threshold: 0.12 });
    items.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add("in"); }); }

  $("#yr").textContent = new Date().getFullYear();

  // calculadora de frigorías (orientativa)
  var sizes = [2250, 3000, 4500, 6000, 9000, 12000];
  var m2 = $("#m2"), m2v = $("#m2v"), pv = $("#pv"), people = 2, sol = 1, calor = 0;
  var solTxt = ["poco sol", "algo de sol", "mucho sol o último piso"];
  var calorTxt = ["dormitorio o living", "cocina o ambiente con equipos"];
  var lastFg = 3000, lastTxt = "";

  function calc() {
    var m = +m2.value;
    var base = m * 100;
    base *= [0.9, 1, 1.2][sol];
    base += Math.max(0, people - 2) * 150;
    if (calor) base += 400;
    var pick = sizes[sizes.length - 1];
    for (var i = 0; i < sizes.length; i++) { if (sizes[i] >= base) { pick = sizes[i]; break; } }
    lastFg = pick;
    m2v.textContent = m + " m²";
    $("#fg").textContent = pick.toLocaleString("es-AR");
    $("#gaugeI").style.width = Math.max(12, Math.min(100, pick / 12000 * 100)) + "%";
    lastTxt = "Ambiente de " + m + " m², " + solTxt[sol] + ", " + people + (people === 1 ? " persona" : " personas") + ", " + calorTxt[calor] + ".";
    $("#fgTxt").textContent = "Calculado con " + m + " m², " + solTxt[sol] + " y " + people + (people === 1 ? " persona." : " personas.") + (base > 12000 ? " Es un ambiente grande: consultale por un equipo especial." : "");
    var msg = "Hola Yamil! Te vi en Google. Quiero instalar un aire acondicionado. " + lastTxt + " Según la calculadora de tu página me daría un equipo de unas " + pick.toLocaleString("es-AR") + " frigorías. Me pasás un presupuesto?";
    $("#calcWa").href = waLink(msg);
  }
  m2.addEventListener("input", calc);
  function seg(id, set) {
    var box = $(id);
    $$("button", box).forEach(function (b) {
      b.addEventListener("click", function () {
        $$("button", box).forEach(function (x) { x.setAttribute("aria-checked", x === b); });
        set(+b.getAttribute("data-v")); calc();
      });
    });
  }
  seg("#sol", function (v) { sol = v; });
  seg("#calor", function (v) { calor = v; });
  $("#pm").addEventListener("click", function () { people = Math.max(1, people - 1); pv.textContent = people; calc(); });
  $("#pp").addEventListener("click", function () { people = Math.min(10, people + 1); pv.textContent = people; calc(); });
  calc();

  // formulario a WhatsApp
  $("#form").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, n = f.nombre.value.trim();
    if (!n) { f.nombre.focus(); f.nombre.setCustomValidity("Escribí tu nombre"); f.nombre.reportValidity(); f.nombre.setCustomValidity(""); return; }
    var msg = "Hola Yamil! Soy " + n + ". Necesito: " + f.serv.value + "." + (f.zona.value.trim() ? " Zona: " + f.zona.value.trim() + "." : "") + (f.msg.value.trim() ? " " + f.msg.value.trim() : "");
    window.open(waLink(msg), "_blank", "noopener");
  });
})();
