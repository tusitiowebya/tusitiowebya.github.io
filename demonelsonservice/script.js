(function () {
  var WA = "5491169106414";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function waLink(m) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(m); }
  var nav = $("#nav"), burger = $(".burger");
  burger.addEventListener("click", function () {
    var o = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", o);
    burger.setAttribute("aria-label", o ? "Cerrar menú" : "Abrir menú");
  });
  $$("#menu a").forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }); });
  var items = $$(".rv");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: 0.12 });
    items.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add("in"); }); }
  $("#yr").textContent = new Date().getFullYear();

  var DATA = {
    aire: {
      name: "aire acondicionado",
      need: ["Instalar un equipo nuevo", "Limpieza y mantenimiento", "Repararlo"],
      sint: ["No enfría", "Pierde agua", "Hace ruido", "Huele raro", "No prende", "Se apaga solo"],
      tip: "<b>Tené a mano:</b> marca y modelo (están en la etiqueta del equipo), cuánto hace que lo instalaron y, si es una instalación nueva, una foto de dónde iría."
    },
    lava: {
      name: "lavarropas",
      need: ["Repararlo", "Instalar un lavarropas"],
      sint: ["No centrifuga", "No desagota", "No prende", "Pierde agua", "Hace ruido o vibra", "No toma agua"],
      tip: "<b>Tené a mano:</b> marca y modelo (en la etiqueta), el síntoma exacto y si aparece algún código o luz en el panel."
    }
  };
  var type = "aire", need = 0, sint = {};
  var needBox = $("#need"), sintBox = $("#sint"), mm = $("#mm");

  function render() {
    var d = DATA[type];
    needBox.innerHTML = ""; sintBox.innerHTML = "";
    d.need.forEach(function (t, i) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = t; b.setAttribute("aria-pressed", i === need);
      b.addEventListener("click", function () { need = i; render(); }); needBox.appendChild(b);
    });
    var isInstall = /Instalar/.test(d.need[need]), isClean = /Limpieza/.test(d.need[need]);
    sintBox.style.display = (isInstall || isClean) ? "none" : "";
    sintBox.previousElementSibling.style.display = (isInstall || isClean) ? "none" : "";
    d.sint.forEach(function (t) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = t; b.setAttribute("aria-pressed", !!sint[type + t]);
      b.addEventListener("click", function () { sint[type + t] = !sint[type + t]; render(); }); sintBox.appendChild(b);
    });
    $("#tip").innerHTML = d.tip;
    var chosen = d.sint.filter(function (t) { return sint[type + t]; });
    var msg = "Hola Nelson! Te vi en Google. Necesito " + d.need[need].toLowerCase() + " (" + d.name + ").";
    if (!(isInstall || isClean) && chosen.length) msg += " Lo que noto: " + chosen.join(", ").toLowerCase() + ".";
    if (mm.value.trim()) msg += " Marca y modelo: " + mm.value.trim() + ".";
    msg += " Me pasás un presupuesto?";
    $("#outmsg").textContent = msg;
    $("#armWa").href = waLink(msg);
  }
  $$(".tabs button").forEach(function (b) {
    b.addEventListener("click", function () {
      type = b.getAttribute("data-t"); need = 0;
      $$(".tabs button").forEach(function (x) { x.setAttribute("aria-selected", x === b); });
      render();
    });
  });
  mm.addEventListener("input", render);
  render();

  $("#form").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, n = f.nombre.value.trim();
    if (!n) { f.nombre.focus(); f.nombre.setCustomValidity("Escribí tu nombre"); f.nombre.reportValidity(); f.nombre.setCustomValidity(""); return; }
    var msg = "Hola Nelson! Soy " + n + ". Equipo: " + f.eq.value + "." + (f.zona.value.trim() ? " Zona: " + f.zona.value.trim() + "." : "") + (f.msg.value.trim() ? " " + f.msg.value.trim() : "");
    window.open(waLink(msg), "_blank", "noopener");
  });
})();
