/* =====================================================================
   TPY Chat · asistente de chat con respuestas armadas por rubro
   Sin IA ni backend: un guion de nodos + palabras clave. Cuando el cliente
   está listo, arma el mensaje y lo pasa al WhatsApp del negocio.
   Uso: TPYChat.init(config) — ver README.md
   ===================================================================== */
(function (w, d) {
  "use strict";
  if (w.TPYChat) return;

  var REDUCED = w.matchMedia && w.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var MOBILE = w.matchMedia ? w.matchMedia("(max-width: 559px)") : { matches: false };

  var norm = function (s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9$\s]/g, " ").replace(/\s+/g, " ").trim();
  };
  var esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  };
  var el = function (tag, cls, html) {
    var e = d.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };

  var ICONS = {
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-5A8 8 0 1 1 21 12z"/><path d="M8.5 10.5h7M8.5 13.5h4.5"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    restart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.4 20.4 21 12 3.4 3.6 3.4 10l12.6 2-12.6 2z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88M20.46 3.49A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.42"/></svg>',
  };

  function TPYChat(cfg) {
    var self = this;
    this.cfg = cfg;
    this.key = "tpyc:" + (cfg.id || location.hostname);
    this.gen = 0;
    this.timers = [];
    this.load();
    this.build();
    if (this.st.open) this.open(true);
    if (cfg.hideUntil) this.watchHero(cfg.hideUntil);
    if (cfg.replace) d.querySelectorAll(cfg.replace).forEach(function (x) { x.hidden = true; x.style.display = "none"; });
    if (cfg.teaser && !this.st.started && !this.st.teased) {
      setTimeout(function () { self.tease(); }, cfg.teaser.delay || 7000);
    }
    d.addEventListener("click", function (e) {
      var t = e.target.closest && e.target.closest("[data-tpyc-open]");
      if (!t) return;
      e.preventDefault();
      self.open(false, t.getAttribute("data-tpyc-open") || null);
    });
  }

  var P = TPYChat.prototype;

  /* ---------- estado (sessionStorage: sobrevive al cambiar de página) ---------- */
  P.load = function () {
    var s = null;
    try { s = JSON.parse(sessionStorage.getItem(this.key)); } catch (e) {}
    this.st = s && s.v === 1 ? s : { v: 1, open: false, started: false, teased: false, node: null, data: {}, log: [], seen: [], asks: [] };
  };
  P.save = function () {
    var s = this.st;
    if (s.log.length > 80) s.log = s.log.slice(-80);
    try { sessionStorage.setItem(this.key, JSON.stringify(s)); } catch (e) {}
  };

  /* ---------- texto: {campo}, **negrita**, [link](url), saltos ---------- */
  P.fmt = function (s) {
    var data = this.st.data;
    s = String(s).replace(/\{(\w+)\}/g, function (_, k) { return data[k] != null ? data[k] : ""; });
    s = esc(s)
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
      .replace(/\[([^\]]+)\]\(((?:https?:\/\/|\/|#)[^\s)]*)\)/g, function (_, t, u) {
        var ext = /^https?:/.test(u) && u.indexOf(location.host) < 0;
        return '<a href="' + u + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + t + "</a>";
      })
      .replace(/\n/g, "<br>");
    return s;
  };

  /* ---------- DOM ---------- */
  P.build = function () {
    var c = this.cfg, self = this, b = c.brand || {};
    var root = this.root = el("div", "tpyc" + (c.position === "left" ? " tpyc-left" : ""));
    root.setAttribute("data-tpyc", "");
    if (this.st.started) root.classList.add("tpyc-started");

    var avatar = b.avatar ? '<img src="' + esc(b.avatar) + '" alt="" width="40" height="40">' : "<span>" + esc((b.name || "?").charAt(0)) + "</span>";

    this.launcher = el("button", "tpyc-launch",
      '<span class="tpyc-launch-ic">' + ICONS.chat + ICONS.close + "</span>" +
      (c.launcherLabel ? '<span class="tpyc-launch-lb">' + esc(c.launcherLabel) + "</span>" : "") +
      '<span class="tpyc-badge" hidden>1</span>');
    this.launcher.type = "button";
    this.launcher.setAttribute("aria-haspopup", "dialog");
    this.launcher.setAttribute("aria-expanded", "false");
    this.launcher.setAttribute("aria-label", "Abrir chat con " + (b.name || "el negocio"));
    this.launcher.addEventListener("click", function () { self.st.open ? self.close() : self.open(); });

    this.teaser = el("div", "tpyc-teaser");
    this.teaser.hidden = true;

    var panel = this.panel = el("div", "tpyc-panel");
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "false");
    panel.setAttribute("aria-label", "Chat con " + (b.name || "el negocio"));
    panel.innerHTML =
      '<div class="tpyc-head">' +
        '<div class="tpyc-av">' + avatar + "<i></i></div>" +
        '<div class="tpyc-who"><b>' + esc(b.name || "") + "</b><span>" + esc(b.status || "En línea · responde al instante") + "</span></div>" +
        '<button type="button" class="tpyc-ib tpyc-restart" aria-label="Empezar de nuevo" title="Empezar de nuevo">' + ICONS.restart + "</button>" +
        '<button type="button" class="tpyc-ib tpyc-close" aria-label="Cerrar chat">' + ICONS.close + "</button>" +
      "</div>" +
      '<div class="tpyc-log" role="log" aria-live="polite" aria-relevant="additions"></div>' +
      '<div class="tpyc-chips" role="group" aria-label="Respuestas sugeridas"></div>' +
      '<form class="tpyc-form" autocomplete="off">' +
        '<input class="tpyc-in" type="text" enterkeyhint="send" maxlength="240" aria-label="Escribí tu consulta">' +
        '<button class="tpyc-send" type="submit" aria-label="Enviar">' + ICONS.send + "</button>" +
      "</form>" +
      (c.note ? '<p class="tpyc-note">' + esc(c.note) + "</p>" : "");

    this.log = panel.querySelector(".tpyc-log");
    this.chips = panel.querySelector(".tpyc-chips");
    this.input = panel.querySelector(".tpyc-in");
    this.input.placeholder = c.placeholder || "Escribí tu consulta…";

    panel.querySelector(".tpyc-close").addEventListener("click", function () { self.close(); });
    panel.querySelector(".tpyc-restart").addEventListener("click", function () { self.restart(); });
    panel.querySelector(".tpyc-form").addEventListener("submit", function (e) { e.preventDefault(); self.onText(); });
    panel.addEventListener("keydown", function (e) { if (e.key === "Escape") self.close(); });

    root.appendChild(panel);
    root.appendChild(this.teaser);
    root.appendChild(this.launcher);
    d.body.appendChild(root);

    // replay del historial
    this.st.log.forEach(function (m) { self.paint(m); });
    if (this.st.started && this.st.node) this.after(this.node(this.st.node), true);

    // teclado virtual en móvil: el panel ocupa el viewport visible
    if (w.visualViewport) {
      var fit = function () {
        if (!MOBILE.matches || !self.st.open) { panel.style.height = ""; panel.style.top = ""; return; }
        panel.style.height = w.visualViewport.height + "px";
        panel.style.top = w.visualViewport.offsetTop + "px";
        self.scroll();
      };
      w.visualViewport.addEventListener("resize", fit);
      w.visualViewport.addEventListener("scroll", fit);
      this.fit = fit;
    }
  };

  P.watchHero = function (sel) {
    var hero = d.querySelector(sel), root = this.root, self = this;
    if (!hero) return;
    var t = function () { root.classList.toggle("tpyc-away", !self.st.open && w.scrollY < hero.offsetHeight * 0.7); };
    t();
    w.addEventListener("scroll", t, { passive: true });
    this.heroCheck = t;
  };

  P.tease = function () {
    var c = this.cfg, self = this;
    if (this.st.open || this.st.started || this.st.teased) return;
    this.st.teased = true; this.save();
    this.teaser.innerHTML = '<button type="button" class="tpyc-teaser-x" aria-label="Cerrar mensaje">' + ICONS.close + "</button>" +
      '<p>' + this.fmt(c.teaser.text) + "</p>";
    this.teaser.hidden = false;
    this.launcher.querySelector(".tpyc-badge").hidden = false;
    this.teaser.addEventListener("click", function (e) {
      if (e.target.closest(".tpyc-teaser-x")) { self.teaser.hidden = true; return; }
      self.open();
    });
  };

  /* ---------- abrir / cerrar ---------- */
  P.open = function (silent, nodeId) {
    var st = this.st;
    st.open = true; this.save();
    this.root.classList.add("tpyc-on");
    this.root.classList.remove("tpyc-away");
    this.teaser.hidden = true;
    this.launcher.querySelector(".tpyc-badge").hidden = true;
    this.launcher.setAttribute("aria-expanded", "true");
    this.launcher.setAttribute("aria-label", "Cerrar chat");
    if (MOBILE.matches) d.documentElement.classList.add("tpyc-lock");
    if (this.fit) this.fit();
    if (!st.started) {
      st.started = true;
      this.root.classList.add("tpyc-started");
      this.go(nodeId || this.startNode());
    } else if (nodeId && nodeId !== st.node) {
      this.go(nodeId);
    }
    this.scroll();
    if (!silent && !MOBILE.matches) this.input.focus({ preventScroll: true });
  };
  P.close = function () {
    this.st.open = false; this.save();
    this.root.classList.remove("tpyc-on");
    this.launcher.setAttribute("aria-expanded", "false");
    this.launcher.setAttribute("aria-label", "Abrir chat con " + ((this.cfg.brand || {}).name || "el negocio"));
    d.documentElement.classList.remove("tpyc-lock");
    if (this.fit) this.fit();
    if (this.heroCheck) this.heroCheck();
    this.launcher.focus({ preventScroll: true });
  };
  P.restart = function () {
    this.cancel();
    this.st.log = []; this.st.data = {}; this.st.seen = []; this.st.asks = []; this.st.node = null;
    this.log.innerHTML = ""; this.chips.innerHTML = "";
    this.go(this.startNode());
  };
  P.startNode = function () {
    var s = this.cfg.start;
    return (typeof s === "function" ? s(location.pathname) : s) || "inicio";
  };

  /* ---------- motor ---------- */
  P.node = function (id) {
    var n = this.cfg.nodes[id];
    return n ? (n.id = id, n) : null;
  };
  P.cancel = function () {
    this.gen++;
    this.timers.forEach(clearTimeout);
    this.timers = [];
    var t = this.log.querySelector(".tpyc-typing");
    if (t) t.remove();
  };
  P.go = function (id) {
    var n = this.node(id) || this.node(this.cfg.fallback || "inicio");
    var st = this.st, self = this;
    this.cancel();
    var gen = this.gen;
    st.node = n.id;
    if (n.set) Object.keys(n.set).forEach(function (k) { st.data[k] = n.set[k]; });
    if (n.topic && st.seen.indexOf(n.topic) < 0) st.seen.push(n.topic);
    this.save();
    this.chips.innerHTML = "";
    this.setAsk(null);

    var says = typeof n.say === "function" ? n.say(st.data, st) : (n.say || []);
    if (!Array.isArray(says)) says = [says];
    var i = 0;
    var next = function () {
      if (gen !== self.gen) return;
      if (i >= says.length) { self.after(n); return; }
      var html = self.fmt(says[i++]);
      var plain = html.replace(/<[^>]+>/g, "");
      var wait = REDUCED ? 120 : Math.min(1500, 380 + plain.length * 11);
      var typing = el("div", "tpyc-msg tpyc-bot tpyc-typing", "<i></i><i></i><i></i>");
      typing.setAttribute("aria-hidden", "true");
      self.log.appendChild(typing);
      self.scroll();
      self.timers.push(setTimeout(function () {
        if (gen !== self.gen) return;
        typing.remove();
        self.push({ who: "bot", html: html });
        self.timers.push(setTimeout(next, REDUCED ? 0 : 260));
      }, wait));
    };
    next();
  };
  // después de los mensajes: botón de WhatsApp, chips y pregunta abierta
  P.after = function (n, replay) {
    var self = this;
    if (n.wa && !replay) this.push({ who: "wa", label: typeof n.wa === "string" ? n.wa : (this.cfg.waLabel || "Seguir por WhatsApp") });
    var chips = typeof n.chips === "function" ? n.chips(this.st.data, this.st) : (n.chips || []);
    if (n.ask && n.ask.skip) chips = [n.ask.skip].concat(chips);
    this.chips.innerHTML = "";
    chips.forEach(function (ch) {
      var label = ch[0], to = ch[1];
      var b;
      if (/^(\/|#|https?:)/.test(to)) {
        b = el("a", "tpyc-chip tpyc-chip-link", esc(label));
        b.href = to;
        if (/^https?:/.test(to) && to.indexOf(location.host) < 0) { b.target = "_blank"; b.rel = "noopener"; }
        b.addEventListener("click", function () { self.push({ who: "me", text: label }); });
      } else {
        b = el("button", "tpyc-chip", esc(label));
        b.type = "button";
        b.addEventListener("click", function () {
          self.push({ who: "me", text: label });
          if (to === "wa") { self.openWa(); return; }
          if (n.ask && n.ask.skip && ch === n.ask.skip) { self.go(n.ask.next); return; }
          self.go(to);
        });
      }
      self.chips.appendChild(b);
    });
    this.setAsk(n.ask || null);
    this.scroll();
  };
  P.setAsk = function (ask) {
    this.ask = ask;
    this.input.placeholder = ask && ask.ph ? ask.ph : (this.cfg.placeholder || "Escribí tu consulta…");
    this.panel.classList.toggle("tpyc-asking", !!ask);
  };

  P.onText = function () {
    var v = this.input.value.trim();
    if (!v) return;
    this.input.value = "";
    this.push({ who: "me", text: v });
    var ask = this.ask;
    if (ask) {
      if (ask.min && v.length < ask.min) { this.go(this.st.node); return; }
      this.st.data[ask.key] = v;
      this.save();
      this.go(ask.next);
      return;
    }
    var hit = this.match(v);
    if (!hit) {
      if (this.st.asks.indexOf(v) < 0) this.st.asks.push(v);
      this.st.data.consulta = v;
      this.save();
    }
    this.go(hit || this.cfg.fallback || "inicio");
  };

  // palabras clave: "precio*" = prefijo; frases de varias palabras pesan doble
  P.match = function (text) {
    var t = " " + norm(text) + " ", best = null, bestScore = 0;
    (this.cfg.intents || []).forEach(function (it) {
      var score = 0;
      it.k.forEach(function (k) {
        var nk = norm(k.replace(/\*$/, "")), pre = /\*$/.test(k);
        if (!nk) return;
        var hit = pre ? t.indexOf(" " + nk) >= 0 : t.indexOf(" " + nk + " ") >= 0;
        if (hit) score += nk.indexOf(" ") > 0 ? 2 : 1;
      });
      if (score > bestScore) { bestScore = score; best = it.go; }
    });
    return best;
  };

  /* ---------- WhatsApp ---------- */
  P.waText = function () {
    var c = this.cfg, st = this.st;
    if (typeof c.waText === "function") return c.waText(st.data, st);
    var lines = [c.waIntro || "Hola! Vengo del chat de la web."];
    (c.fields || []).forEach(function (f) { if (st.data[f[0]]) lines.push(f[1] + ": " + st.data[f[0]]); });
    if (st.asks.length) lines.push("Mi consulta: " + st.asks.slice(-2).join(" / "));
    return lines.join("\n");
  };
  P.waUrl = function () {
    return "https://wa.me/" + this.cfg.wa + "?text=" + encodeURIComponent(this.waText());
  };
  P.openWa = function () {
    w.open(this.waUrl(), "_blank", "noopener");
  };

  /* ---------- pintar mensajes ---------- */
  P.push = function (m) {
    this.st.log.push(m);
    this.save();
    this.paint(m, true);
  };
  P.paint = function (m, animate) {
    var e, self = this;
    if (m.who === "me") e = el("div", "tpyc-msg tpyc-me", esc(m.text));
    else if (m.who === "wa") {
      e = el("div", "tpyc-msg tpyc-wa");
      var a = el("a", "tpyc-wa-btn", ICONS.wa + "<span>" + esc(m.label) + "</span>");
      a.href = this.waUrl();
      a.target = "_blank"; a.rel = "noopener";
      // el texto se arma al tocar, con los datos más recientes
      a.addEventListener("click", function () { a.href = self.waUrl(); });
      e.appendChild(a);
    } else e = el("div", "tpyc-msg tpyc-bot", m.html);
    if (!animate) e.classList.add("tpyc-static");
    this.log.appendChild(e);
    this.scroll();
  };
  P.scroll = function () {
    var l = this.log;
    w.requestAnimationFrame(function () { l.scrollTop = l.scrollHeight; });
  };

  w.TPYChat = {
    init: function (cfg) {
      var start = function () { w.TPYChat.instance = new TPYChat(cfg); };
      if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", start); else start();
    },
    norm: norm,
  };
})(window, document);
