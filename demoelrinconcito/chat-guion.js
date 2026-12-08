/* El Rinconcito · guion del chat 24/7 (kit TPY Chat). Solo datos confirmados de la demo. */
(function () {
  if (!window.TPYChat) return;
  TPYChat.init({
    id: "demoelrinconcito",
    wa: "5491178236664",
    brand: { name: "El Rinconcito", status: "Respuestas al instante · 24 h" },
    launcherLabel: "¿Armamos tu fiesta?",
    note: "Asistente automático de El Rinconcito · después seguís con una persona por WhatsApp",
    teaser: { text: "¡Hola! ¿Qué festejás? Te ayudo a armar la lista de cotillón.", delay: 10000 },
    replace: ".wafab",
    hideUntil: "#inicio",
    start: "inicio",
    fallback: "nolose",
    fields: [["fiesta", "Fiesta"], ["invitados", "Invitados"], ["tema", "Colores / temática"], ["fecha", "Para cuándo"], ["nombre", "Nombre"]],
    waIntro: "Hola El Rinconcito! Vengo del chat de la web.",
    nodes: {
      inicio: {
        say: ["¡Hola! 👋 Soy el asistente de **El Rinconcito**, cotillón en Boulogne.", "¿Qué necesitás?"],
        chips: [["Armar mi lista de fiesta", "fiesta"], ["Qué productos hay", "rubros"], ["Precios y stock", "precios"], ["Dónde están", "zona"], ["Hablar con alguien", "wa"]],
      },
      fiesta: {
        topic: "lista",
        say: ["Dale, armamos la lista. ¿Qué festejás?"],
        ask: { key: "fiesta", ph: "Ej.: cumple de 6 años", next: "invitados" },
        chips: [["Usar el armador de la web", "#armador"]],
      },
      invitados: {
        say: ["¿Cuántos invitados son, más o menos?"],
        ask: { key: "invitados", ph: "Ej.: 25", next: "tema" },
      },
      tema: {
        say: ["¿Tenés colores o temática? (Ej.: azul y dorado, Bluey, unicornios)"],
        ask: { key: "tema", ph: "Colores o temática", next: "fecha", skip: ["Todavía no sé", "fecha"] },
      },
      fecha: {
        say: ["¿Para cuándo la necesitás?"],
        ask: { key: "fecha", ph: "Ej.: sábado 20 a la tarde", next: "nombre", skip: ["Sin fecha todavía", "nombre"] },
      },
      nombre: {
        say: ["Última: ¿cómo te llamás?"],
        ask: { key: "nombre", ph: "Tu nombre", next: "cierre" },
      },
      cierre: {
        say: function (d) { return ["¡Listo, " + (d.nombre || "gracias") + "! Te armé el mensaje con todo.", "Tocá el botón y te confirman qué hay, cuánto sale y cómo lo retirás o recibís."]; },
        wa: "Enviar por WhatsApp", chips: [["Otra consulta", "inicio"]],
      },
      rubros: {
        topic: "rubros",
        say: ["Los rubros típicos de cotillón: globos y letras, sombreritos y accesorios, descartables, decoración, velas y para la torta, souvenirs y sorpresas.", "El stock del día te lo confirman por WhatsApp."],
        chips: [["Armar mi lista", "fiesta"], ["Ver rubros en la web", "#rubros"], ["Precios y stock", "precios"]],
      },
      precios: {
        topic: "precios",
        say: ["Los precios y el stock cambian, por eso te los pasan por WhatsApp con tu lista armada."],
        chips: [["Armar mi lista", "fiesta"], ["Hablar con alguien", "wa"]],
      },
      zona: {
        topic: "zona",
        say: ["Estamos en **Boulogne, partido de San Isidro, Buenos Aires**.", "Retiro o entrega: eso lo coordinan con vos por WhatsApp."],
        chips: [["Armar mi lista", "fiesta"], ["Hablar con alguien", "wa"]],
      },
      nolose: {
        say: ["Eso te lo confirma El Rinconcito directo por WhatsApp."],
        wa: "Consultar por WhatsApp", chips: [["Volver al inicio", "inicio"]],
      },
    },
  });
})();
