/* TuPaginaYa v4 · escenas con GSAP + ScrollTrigger + Lenis
   - hero: la primera pantalla de una web real, explotada en capas 3D, se
     arma al scrollear y termina navegándose sola adentro del navegador.
   - vitrina pineada con seis webs, palabras que se encienden, marquesina con
     inercia, reloj de 48 h, chat que se escribe solo.
   html.rm (reduced motion) y html.qa: todo estático y visible.
   html.lite (sin GPU): mismas escenas, sin Lenis ni fondo WebGL. */
(function () {
  "use strict";
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var STATIC = root.classList.contains("rm") || root.classList.contains("qa");
  var LITE = root.classList.contains("lite");
  var mqMobile = matchMedia("(max-width: 760px)");

  /* ---------- menú y nav ---------- */
  var burger = $(".nav-burger"), menu = $("#menu");
  function closeMenu() { menu.hidden = true; burger.setAttribute("aria-expanded", "false"); burger.setAttribute("aria-label", "Abrir menú"); }
  burger.addEventListener("click", function () {
    var open = menu.hidden;
    menu.hidden = !open;
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  });
  $$("#menu a").forEach(function (a) { a.addEventListener("click", closeMenu); });
  addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) closeMenu(); });

  /* ---------- recorrido automático: botón arriba del chat que baja solo ---------- */
  var autoLenis = null;
  (function autoScroll() {
    var box = $(".autos"), btn = $(".autos-btn"), lb = $(".autos-lb");
    if (!box) return;
    var SPEEDS = [0.1, 0.18, 0.32]; /* alturas de pantalla por segundo */
    var LABELS = { play: "Recorrer", pause: "Pausar", top: "Volver arriba" };
    var speed = 1, running = false, raf = 0, last = 0, y = 0, state = "play";
    if (STATIC) SPEEDS = [0.07, 0.12, 0.2];
    function max() { return Math.max(0, document.documentElement.scrollHeight - innerHeight); }
    function cur() { return autoLenis ? autoLenis.scroll : scrollY; }
    function go(to) {
      if (autoLenis) autoLenis.scrollTo(to, { immediate: true, force: true });
      else scrollTo({ top: to, behavior: "instant" });
    }
    function set(s) {
      state = s;
      box.setAttribute("data-state", s);
      btn.setAttribute("aria-label", LABELS[s]);
      lb.textContent = LABELS[s];
    }
    function frame(t) {
      var dt = Math.min(0.05, (t - last) / 1000); last = t;
      var m = max();
      if (Math.abs(cur() - y) > 80) { stop(); return; } /* lo movió el usuario (barra, teclado, link) */
      y = Math.min(m, y + SPEEDS[speed] * innerHeight * dt);
      go(y);
      if (y >= m - 1) { stop(); set("top"); return; }
      raf = requestAnimationFrame(frame);
    }
    function start() {
      if (cur() >= max() - 1) { set("top"); return; }
      running = true; y = cur(); set("pause");
      last = performance.now(); raf = requestAnimationFrame(frame);
    }
    function stop() {
      if (!running) return;
      running = false; cancelAnimationFrame(raf);
      if (state === "pause") set("play");
    }
    btn.addEventListener("click", function () {
      box.classList.add("used");
      if (state === "top") {
        if (autoLenis) autoLenis.scrollTo(0, { duration: 2.2 }); else scrollTo({ top: 0, behavior: "smooth" });
        set("play");
      } else if (running) stop(); else start();
    });
    $$(".autos-sp button").forEach(function (b, i) {
      b.addEventListener("click", function () {
        speed = i;
        $$(".autos-sp button").forEach(function (o, j) { o.setAttribute("aria-pressed", String(i === j)); });
      });
    });
    /* cualquier gesto del usuario (o abrir el chat) toma el control */
    var mine = function (e) { return e.target.closest && e.target.closest(".autos"); };
    addEventListener("wheel", stop, { passive: true });
    addEventListener("pointerdown", function (e) { if (!mine(e)) stop(); }, { passive: true });
    addEventListener("touchstart", function (e) { if (!mine(e)) stop(); }, { passive: true });
    addEventListener("keydown", function (e) { if (!mine(e) && e.key !== "Tab") stop(); });
    addEventListener("scroll", function () { if (!running && state === "top" && cur() < max() - 200) set("play"); }, { passive: true });
    setTimeout(function () { box.classList.add("used"); }, 6000);

    /* se acomoda al chat: baja al lugar del launcher cuando está oculto y sube sobre el globito */
    function place() {
      var c = $(".tpyc"), lift = 0;
      if (c && !c.classList.contains("tpyc-away")) {
        var l = $(".tpyc-launch", c), tz = $(".tpyc-teaser", c);
        lift = (l ? l.offsetHeight + 12 : 72) + (tz && !tz.hidden ? tz.offsetHeight + 10 : 0);
      }
      box.style.setProperty("--lift", lift + "px");
      box.classList.toggle("chat-on", !!(c && c.classList.contains("tpyc-on")));
      if (c && c.classList.contains("tpyc-on")) stop();
    }
    var tries = 0, wait = setInterval(function () {
      var c = $(".tpyc");
      if (c || ++tries > 40) {
        clearInterval(wait);
        if (c) new MutationObserver(place).observe(c, { attributes: true, subtree: true, attributeFilter: ["class", "hidden"] });
        place();
      }
    }, 250);
    place();
  })();

  /* ---------- formulario final: nombre -> dominio -> WhatsApp ---------- */
  var form = $("#urlbar"), input = $("#negocio"), urlName = $("#urlName");
  var slug = function (s) {
    return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/&/g, "y").replace(/[^a-z0-9]+/g, "").slice(0, 28);
  };
  input.addEventListener("input", function () { urlName.textContent = slug(input.value) || "tunegocio"; });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var n = input.value.trim();
    if (!n) { input.focus(); return; }
    var msg = "Hola TuPaginaYa! Quiero mi demo gratis para " + n + " (me gustaría www." + (slug(n) || "minegocio") + ".com.ar)";
    window.open("https://wa.me/5491157204355?text=" + encodeURIComponent(msg), "_blank", "noopener");
  });

  /* ---------- palabras: se separan para encenderse una a una ---------- */
  $$(".words").forEach(function (h) {
    var parts = [];
    h.childNodes.forEach(function (n) { parts.push(n); });
    h.textContent = "";
    parts.forEach(function (n) {
      var holder = n.nodeType === 1 ? n.cloneNode(false) : null;
      var txt = n.textContent.split(/(\s+)/);
      var target = holder || h;
      txt.forEach(function (t) {
        if (!t) return;
        if (/^\s+$/.test(t)) { target.appendChild(document.createTextNode(" ")); return; }
        var s = document.createElement("span"); s.className = "w"; s.textContent = t; target.appendChild(s);
      });
      if (holder) h.appendChild(holder);
    });
  });

  /* ---------- loader: espera las capas del hero (máx. 2,6 s) ---------- */
  var heroImgs = $$((mqMobile.matches ? ".fit-m" : ".fit-d") + " img").filter(function (i) { return !i.closest(".ly-flat"); });
  var done = 0, total = heroImgs.length, ldN = $(".ld-n"), ldBar = $(".ld-bar i"), started = false;
  function tick() {
    done++;
    var p = Math.round(done / total * 100);
    ldN.textContent = p; ldBar.style.width = p + "%";
    if (done >= total) go();
  }
  heroImgs.forEach(function (i) { if (i.complete) tick(); else { i.addEventListener("load", tick); i.addEventListener("error", tick); } });
  setTimeout(go, 2600);

  function go() {
    if (started) return;
    started = true;
    if (!window.gsap || !window.ScrollTrigger) { root.classList.add("loaded"); return; }
    setTimeout(function () { root.classList.add("loaded"); init(); }, 250);
  }

  function init() {
    var gsap = window.gsap, ST = window.ScrollTrigger;
    gsap.registerPlugin(ST);

    /* Lenis: scroll suave solo con GPU y sin reduced-motion */
    var lenis = null;
    if (!STATIC && !LITE && window.Lenis) {
      lenis = new window.Lenis({ duration: 1.15, smoothWheel: true });
      lenis.on("scroll", ST.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
      autoLenis = lenis;
      $$('a[href^="#"]').forEach(function (a) {
        a.addEventListener("click", function (e) {
          var id = a.getAttribute("href");
          if (id.length < 2 || !$(id)) return;
          e.preventDefault(); lenis.scrollTo($(id), { offset: -20 });
        });
      });
    }

    /* nav: se esconde al bajar, vuelve al subir */
    var nav = $(".nav"), lastY = 0;
    ST.create({ start: 0, end: "max", onUpdate: function (s) {
      var y = s.scroll();
      nav.classList.toggle("hide", y > 200 && y > lastY && menu.hidden);
      lastY = y;
    } });

    heroScene(gsap, ST);
    if (STATIC) { ST.refresh(); return; }
    wordScenes(gsap);
    showScene(gsap, ST);
    marquee(gsap, ST);
    procScene(gsap, ST);
    botScene(gsap, ST);
    pointerFx(gsap);
    addEventListener("load", function () { ST.refresh(); });
  }

  /* =====================================================================
     HERO
     ===================================================================== */
  function heroScene(gsap, ST) {
    var mm = gsap.matchMedia();
    mm.add({ d: "(min-width: 761px)", m: "(max-width: 760px)" }, function (ctx) {
      var M = ctx.conditions.m;
      var fit = $(M ? ".fit-m" : ".fit-d"), rig = $(".rig", fit);
      var W = M ? 390 : 1440, H = M ? 844 : 900, CH = M ? 26 : 54;
      var lys = $$(".ly[data-z]", rig), tags = $$(".tag", rig);
      var flat = $(".ly-flat", rig), flatImg = $("img", flat), chrome = $(".frame-chrome", rig);
      var copy = $(".hero-copy"), cap = $(".hero-cap"), hint = $(".hint");
      var ZK = M ? 3.2 : 4.2;
      lys.forEach(function (l) { l.style.transform = "translateZ(calc(" + (l.dataset.z * ZK) + "px * var(--k) * var(--c)))"; });
      rig.style.transform = "translateY(calc(var(--iy) * 1px)) rotateX(calc((var(--rx) + var(--irx)) * 1deg)) rotateZ(calc((var(--rz) + var(--irz)) * 1deg))";

      var vw = function () { return innerWidth; }, vh = function () { return innerHeight; };
      // vista explotada (al costado del texto) y vista armada (centrada, entera)
      var s0 = function () { return M ? Math.min(vw() * 0.7 / W, vh() * 0.36 / H * 1.9) : Math.min(vw() * 0.42 / W, vh() * 0.56 / H); };
      var x0 = function () { return M ? vw() * 0.06 : vw() * 0.25; };
      var y0 = function () { return M ? vh() * 0.36 : vh() * 0.03; };
      var s1 = function () { return M ? Math.min(vw() * 0.84 / (W + 26), vh() * 0.78 / (H + 26)) : Math.min(vw() * 0.86 / W, vh() * 0.76 / (H + CH)); };
      var y1 = function () { return M ? vh() * 0.01 : vh() * 0.045; };
      var RX = M ? 56 : 56, RZ = M ? -26 : -32;

      gsap.set(fit, { x: x0, y: y0, scale: s0 });
      gsap.set(rig, { "--rx": RX, "--rz": RZ, "--c": 1, "--k": 1, "--edge": 0.55, "--iy": 0, "--irx": 0, "--irz": 0 });
      gsap.set(cap, { autoAlpha: STATIC ? 1 : 0 });
      if (STATIC) return;

      /* entrada: las capas llegan y se separan */
      var intro = gsap.timeline({ defaults: { ease: "expo.out" } });
      intro.from(rig, { "--irx": 24, "--irz": -18, "--iy": 380, opacity: 0, duration: 1.8 }, 0)
        .from(rig, { "--k": 0, duration: 1.6, ease: "elastic.out(1, .75)" }, 0.55)
        .from(tags, { autoAlpha: 0, y: 16, stagger: 0.07, duration: 0.8 }, 1.1)
        .from($$(".hero-copy > *"), { y: 40, autoAlpha: 0, stagger: 0.08, duration: 1.2 }, 0.15)
        .from(hint, { autoAlpha: 0, duration: 0.8 }, 1.4);

      /* scroll: se arma, se endereza, se navega sola */
      var tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: { trigger: ".hero", start: "top top", end: M ? "+=210%" : "+=230%", scrub: 1, pin: ".hero-pin", anticipatePin: 1, invalidateOnRefresh: true },
      });
      // todo fromTo: con invalidateOnRefresh un .to tomaría como inicio el estado final
      tl.fromTo(copy, { x: 0, y: 0, autoAlpha: 1 }, M ? { y: -120, autoAlpha: 0, duration: 0.22, immediateRender: false } : { x: -120, autoAlpha: 0, duration: 0.26, immediateRender: false }, 0)
        .fromTo(hint, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.08, immediateRender: false }, 0)
        .fromTo(tags, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.14, stagger: 0.01, immediateRender: false }, 0.06)
        .fromTo(rig, { "--c": 1, "--rx": RX, "--rz": RZ, "--edge": 0.55 }, { "--c": 0, "--rx": 0, "--rz": 0, "--edge": 0, duration: 0.42 }, 0.06)
        .fromTo(fit, { x: x0, y: y0, scale: s0 }, { x: 0, y: y1, scale: s1, duration: 0.42 }, 0.06)
        .fromTo(chrome, { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.36)
        .fromTo(flat, { opacity: 0 }, { opacity: 1, duration: 0.03, ease: "none" }, 0.5)
        .fromTo(cap, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.06 }, 0.5)
        .fromTo(flatImg, { y: 0 }, { y: function () { return -Math.max(0, flatImg.offsetHeight - H); }, duration: 0.46, ease: "none" }, 0.54);
      flatImg.addEventListener("load", function () { ST.refresh(); });
      return function () { intro.kill(); };
    });
  }

  /* =====================================================================
     PALABRAS QUE SE ENCIENDEN
     ===================================================================== */
  function wordScenes(gsap) {
    $$(".words").forEach(function (h) {
      gsap.to($$(".w", h), {
        opacity: 1, stagger: 0.12, ease: "none",
        scrollTrigger: { trigger: h, start: "top 82%", end: "bottom 40%", scrub: 0.6 },
      });
    });
    gsap.from(".answer .lead, .answer .btn", { y: 30, autoAlpha: 0, stagger: 0.1, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ".answer .lead", start: "top 85%" } });
  }

  /* =====================================================================
     VITRINA PINEADA
     ===================================================================== */
  function showScene(gsap, ST) {
    var slides = $$(".slide"), n = slides.length;
    var countEl = $(".sc-n"), bar = $(".show-bar i");
    var tl = gsap.timeline({
      defaults: { ease: "power3.inOut" },
      scrollTrigger: {
        trigger: ".show", start: "top top", end: "+=" + n * 110 + "%", scrub: 1, pin: ".show-pin", anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: function (s) {
          var i = Math.min(n - 1, Math.floor(s.progress * n));
          countEl.textContent = (i < 9 ? "0" : "") + (i + 1);
          bar.style.width = (s.progress * 100).toFixed(2) + "%";
        },
      },
    });
    slides.forEach(function (sl, i) {
      var spans = $$(".slide-h span", sl), k = $(".slide-k", sl), p = $(".slide-p", sl), a = $(".slide-a", sl);
      var br = $(".dv-browser", sl), ph = $(".dv-phone", sl);
      var bImg = $(".dv-browser img", sl), pImg = $(".dv-phone img", sl);
      var t = i * 1;
      tl.set(sl, { autoAlpha: 1 }, t);
      if (i > 0) {
        // fromTo: un .from() con invalidateOnRefresh queda trabado en el estado inicial
        tl.fromTo(spans, { yPercent: 70, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, stagger: 0.05, duration: 0.22 }, t)
          .fromTo([k, p, a], { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.03, duration: 0.18 }, t + 0.04)
          .fromTo(br, { rotateY: -38, rotateX: 12, z: -500, xPercent: 18, autoAlpha: 0 }, { rotateY: 0, rotateX: 0, z: 0, xPercent: 0, autoAlpha: 1, duration: 0.28 }, t)
          .fromTo(ph, { y: 160, rotateZ: 8, autoAlpha: 0 }, { y: 0, rotateZ: 0, autoAlpha: 1, duration: 0.26 }, t + 0.06);
      } else {
        tl.fromTo(br, { rotateY: -14, rotateX: 6 }, { rotateY: 0, rotateX: 0, duration: 0.25 }, 0);
      }
      tl.fromTo(bImg, { y: 0 }, { y: function () { return -Math.max(0, bImg.offsetHeight - br.offsetHeight + 34) * 0.7; }, ease: "none", duration: 0.5 }, t + 0.22)
        .fromTo(pImg, { y: 0 }, { y: function () { return -Math.max(0, pImg.offsetHeight - ph.offsetHeight) * 0.55; }, ease: "none", duration: 0.5 }, t + 0.22);
      if (i < n - 1) {
        var IR = { immediateRender: false };
        tl.fromTo(spans, { yPercent: 0, autoAlpha: 1 }, Object.assign({ yPercent: -60, autoAlpha: 0, stagger: 0.03, duration: 0.18 }, IR), t + 0.8)
          .fromTo([k, p, a], { y: 0, autoAlpha: 1 }, Object.assign({ y: -20, autoAlpha: 0, duration: 0.14 }, IR), t + 0.8)
          .fromTo(br, { rotateY: 0, rotateX: 0, z: 0, xPercent: 0, autoAlpha: 1 }, Object.assign({ rotateY: 30, rotateX: -6, z: -400, xPercent: -10, autoAlpha: 0, duration: 0.22 }, IR), t + 0.8)
          .fromTo(ph, { y: 0, rotateZ: 0, autoAlpha: 1 }, Object.assign({ y: -120, autoAlpha: 0, duration: 0.2 }, IR), t + 0.8)
          .set(sl, { autoAlpha: 0 }, t + 1);
      }
      $$("img", sl).forEach(function (im) { if (!im.complete) im.addEventListener("load", function () { ST.refresh(); }, { once: true }); });
    });
  }

  /* =====================================================================
     MARQUESINA CON INERCIA
     ===================================================================== */
  function marquee(gsap, ST) {
    var loops = $$(".mq-row").map(function (row) {
      var tr = $(".mq-track", row), dir = +row.dataset.dir;
      return dir < 0
        ? gsap.to(tr, { xPercent: -50, duration: 70, ease: "none", repeat: -1 })
        : gsap.fromTo(tr, { xPercent: -50 }, { xPercent: 0, duration: 70, ease: "none", repeat: -1 });
    });
    // Inercia: un solo bucle en el ticker que suaviza velocidad y sesgo. Nada de
    // crear tweens por evento de scroll (en un celular lento eso eran tareas de 50-70 ms).
    var tracks = $$(".mq-track"), vel = 0, cur = 0, on = false;
    loops.forEach(function (l) { l.pause(); });
    function tick() {
      vel *= 0.9;
      cur += (vel - cur) * 0.12;
      var ts = 1 + Math.min(6, Math.abs(cur) / 400), sk = gsap.utils.clamp(-8, 8, cur / -300);
      loops.forEach(function (l) { l.timeScale(ts); });
      tracks.forEach(function (t) { gsap.set(t, { skewX: sk }); });
    }
    ST.create({
      trigger: ".mq", start: "top bottom", end: "bottom top",
      onToggle: function (s) {
        on = s.isActive;
        loops.forEach(function (l) { on ? l.play() : l.pause(); });
        on ? gsap.ticker.add(tick) : gsap.ticker.remove(tick);
      },
      onUpdate: function (s) { vel = s.getVelocity(); },
    });
    gsap.from(".mq-head > *", { y: 40, autoAlpha: 0, stagger: 0.1, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: ".mq", start: "top 75%" } });
  }

  /* =====================================================================
     RELOJ DE 48 H
     ===================================================================== */
  function procScene(gsap, ST) {
    var steps = $$(".pstep"), clock = $(".clock-n"), line = $(".proc-line i");
    var VALS = [0, 24, 48];
    var lastI = -1, lastTxt = "";
    function setStep(i, frac) {
      if (i !== lastI) { steps.forEach(function (s, j) { s.classList.toggle("on", j === i); }); lastI = i; }
      var txt;
      if (i >= 3) txt = "∞";
      else {
        var a = VALS[i], b = i < 2 ? VALS[i + 1] : 48, v = Math.round(a + (b - a) * (frac || 0));
        txt = (v < 10 ? "0" : "") + v;
      }
      if (txt !== lastTxt) { clock.textContent = txt; lastTxt = txt; }
    }
    setStep(0, 0);
    gsap.matchMedia().add({ d: "(min-width: 901px)", m: "(max-width: 900px)" }, function (ctx) {
      if (ctx.conditions.d) {
        ST.create({
          trigger: ".proc", start: "top top", end: "+=220%", pin: ".proc-pin", scrub: true, anticipatePin: 1,
          onUpdate: function (s) {
            var x = s.progress * 4, i = Math.min(3, Math.floor(x));
            setStep(i, x - i);
            line.style.width = (s.progress * 100).toFixed(2) + "%";
          },
        });
      } else {
        steps.forEach(function (st, i) {
          ST.create({ trigger: st, start: "top 62%", end: "bottom 62%", onToggle: function (s) { if (s.isActive) setStep(i, 0); } });
        });
      }
      gsap.from(".proc h2, .clock", { y: 40, autoAlpha: 0, stagger: 0.1, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: ".proc", start: "top 70%" } });
    });
  }

  /* =====================================================================
     CHAT QUE SE ESCRIBE SOLO
     ===================================================================== */
  function botScene(gsap, ST) {
    var items = $$(".phone .msg, .phone .handoff");
    gsap.matchMedia().add({ d: "(min-width: 901px)", m: "(max-width: 900px)" }, function (ctx) {
      var D = ctx.conditions.d;
      var tl = gsap.timeline({
        scrollTrigger: D
          ? { trigger: ".bot", start: "top top", end: "+=160%", pin: ".bot-pin", scrub: 0.8, anticipatePin: 1 }
          : { trigger: ".phone", start: "top 75%", end: "bottom 55%", scrub: 0.8 },
      });
      items.forEach(function (m, i) {
        tl.to(m, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.6)" }, i * 0.6);
      });
      if (D) tl.fromTo(".phone", { rotateY: -14, rotateX: 6 }, { rotateY: 8, rotateX: -2, duration: items.length * 0.6, ease: "none" }, 0);
      gsap.from(".bot-txt > *", { y: 36, autoAlpha: 0, stagger: 0.08, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ".bot", start: "top 70%" } });
    });
  }

  /* =====================================================================
     PUNTERO: cursor de marca, preview de rubros, brillo y tilt en planes
     ===================================================================== */
  function pointerFx(gsap) {
    if (!matchMedia("(pointer: fine)").matches) return;
    var cur = $(".cursor");
    if (cur && getComputedStyle(cur).display !== "none") {
      var cx = gsap.quickTo(cur, "x", { duration: 0.35, ease: "power3" }), cy = gsap.quickTo(cur, "y", { duration: 0.35, ease: "power3" });
      addEventListener("mousemove", function (e) { cx(e.clientX); cy(e.clientY); });
      document.addEventListener("mouseover", function (e) { cur.classList.toggle("big", !!e.target.closest("a, button, summary, input")); });
    }
    var fl = $(".rub-float");
    if (fl && getComputedStyle(fl).display !== "none") {
      var fx = gsap.quickTo(fl, "left", { duration: 0.5, ease: "power3" }), fy = gsap.quickTo(fl, "top", { duration: 0.5, ease: "power3" });
      $$(".rub-list a").forEach(function (a) {
        a.addEventListener("mouseenter", function () { fl.src = a.dataset.img; fl.classList.add("on"); });
        a.addEventListener("mouseleave", function () { fl.classList.remove("on"); });
        a.addEventListener("mousemove", function (e) { fx(e.clientX + 200); fy(e.clientY); });
      });
    }
    $$(".plan").forEach(function (p) {
      p.addEventListener("mousemove", function (e) {
        var r = p.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        p.style.setProperty("--mx", x * 100 + "%"); p.style.setProperty("--my", y * 100 + "%");
        gsap.to(p, { rotateY: (x - 0.5) * 8, rotateX: (0.5 - y) * 8, transformPerspective: 1200, duration: 0.6, ease: "power3" });
      });
      p.addEventListener("mouseleave", function () { gsap.to(p, { rotateY: 0, rotateX: 0, duration: 0.8, ease: "power3" }); });
    });
  }
})();
