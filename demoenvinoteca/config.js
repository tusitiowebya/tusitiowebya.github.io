/* ─────────────────────────────────────────────────────────────
   Etiqueta Negra Vinoteca — configuración del negocio
   Archivo público, sin credenciales.

   CATÁLOGO CONECTADO (CobrOS)
   Hoy la tienda muestra el catálogo de muestra de store.js (precios y
   productos de EJEMPLO). Cuando exista el tenant en CobrOS, escribir el
   SLUG abajo: store.js pide el catálogo real (timeout 8 s) y lo reemplaza;
   si el panel no responde, la web nunca queda vacía.

   Cómo cargar productos en el panel para que la web los entienda:
     nombre:      Malbec de guarda
     categoria:   Vinos tintos
     precio:      24900
     descripcion: Tinto · madera, para una ocasión · Asado · Cena
     foto:        (la foto de la botella)
   - Los ítems que coinciden con una ocasión (PLANES) alimentan el armador
     "Elegí tu selección".
   - Un ítem que arranca con "Equipos:" arma un selector de variante
     (ej. "Equipos: Boca / River / Racing").
   ───────────────────────────────────────────────────────────── */
window.NEGOCIO = {
  NOMBRE: "Etiqueta Negra Vinoteca",
  WA: "5491123291086",
  WA_TEXTO: "Hola Etiqueta Negra, quiero hacer un pedido:",
  IG: "envinoteca",
  API: "https://vps-5905394-x.dattaweb.com/cobros/api/cobros-publico",

  // ← Completar cuando exista la cuenta. Vacío = catálogo de muestra.
  SLUG: "",
  ACTIVO: false,

  TIMEOUT_MS: 8000,
  TIMEOUT_PEDIDO_MS: 15000,

  /* Ocasiones del armador. `match` = palabras que se buscan en la
     descripción del panel. `roles` = qué categorías arman la selección. */
  PLANES: [
    { id: "asado",   nombre: "Asado con amigos",  match: ["asado", "parrilla"],
      copy: "Tintos con cuerpo para la parrilla, y algo frío para el que llega primero.",
      roles: ["tintos", "tintos", "cervezas"] },
    { id: "cena",    nombre: "Cena de a dos",     match: ["cena", "pareja"],
      copy: "Un tinto o un blanco para la mesa, y algo para después.",
      roles: ["tintos", "blancos", "gin"] },
    { id: "regalo",  nombre: "Un regalo",         match: ["regalo", "obsequio"],
      copy: "Cosas que se regalan bien: estuches, gift packs y botellas de guarda.",
      roles: ["regalos", "tintos", "gin"] },
    { id: "partido", nombre: "Partido con amigos", match: ["partido", "futbol", "fútbol"],
      copy: "Las latas de tu equipo, algo para picar con vino y el gift pack fútbol.",
      roles: ["cervezas", "regalos", "blancos"] },
    { id: "brindis", nombre: "Brindis",           match: ["brindis", "festejo"],
      copy: "Espumantes y blancos fríos para festejar sin complicarte.",
      roles: ["espumantes", "blancos", "gin"] }
  ]
};
