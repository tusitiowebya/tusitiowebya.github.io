TPYChat.init({
  id:"demofumigadorasinai", wa:"50662396673",
  brand:{name:"Fumigadora Sinaí",status:"En línea · 24 h"},
  launcherLabel:"¿Te ayudo?",
  note:"Asistente automático de Fumigadora Sinaí · después sigues con una persona por WhatsApp",
  teaser:{text:"¿Tienes cucarachas, hormigas o termitas? Cuéntame y lo dejo escrito.",delay:12000},
  position:"right", start:"inicio", fallback:"nolose",
  fields:[["plaga","Plaga"],["lugar","Lugar"],["zona","Zona"],["nombre","Nombre"]],
  waIntro:"Hola, los vi en Google (Fumigadora Sinaí) y escribí desde el chat de su página.",
  nodes:{
    inicio:{say:["Hola, bienvenido a Fumigadora Sinaí, control de plagas desde Ciudad Colón, San José.","¿En qué te ayudo?"],chips:[["Tengo una plaga","plaga"],["¿Es seguro con mascotas?","mascotas"],["Precios","precios"],["Negocios y oficinas","negocio"],["Hablar con alguien","wa"]]},
    plaga:{say:["¿Qué plaga ves?"],chips:[["Cucarachas","p_cuc"],["Hormigas","p_hor"],["Termitas","p_ter"],["Otra o no sé","p_otra"]]},
    p_cuc:{set:{plaga:"cucarachas"},say:["Anotado: cucarachas. Una clienta cuenta que se las sacaron de encima con ellos."],ask:{key:"lugar",ph:"Ej.: mi casa, mi negocio",next:"zona"}},
    p_hor:{set:{plaga:"hormigas"},say:["Anotado: hormigas."],ask:{key:"lugar",ph:"Ej.: mi casa, mi jardín",next:"zona"}},
    p_ter:{set:{plaga:"termitas"},say:["Anotado: termitas."],ask:{key:"lugar",ph:"Ej.: mi casa, mi bodega",next:"zona"}},
    p_otra:{set:{plaga:"otra plaga que no sé identificar"},say:["Sin problema, puedes mandarles una foto por WhatsApp."],ask:{key:"lugar",ph:"Ej.: mi casa, mi jardín",next:"zona"}},
    zona:{say:["¿En qué zona estás?"],ask:{key:"zona",ph:"Ej.: Ciudad Colón",next:"nom"}},
    nom:{say:["¿Cómo te llamas?"],ask:{key:"nombre",ph:"Tu nombre",next:"cierre"}},
    cierre:{say:["Listo, {nombre}. Toca el botón y se lo mando a Fumigadora Sinaí: {plaga} en {lugar}, zona {zona}. Ellos te cotizan y coordinan."],wa:"Enviar por WhatsApp",chips:[["Otra consulta","inicio"]]},
    mascotas:{say:["Varios clientes cuentan que sus productos son seguros para mascotas y jardín.","Para tu caso, pregúntales qué producto usarán y cuánto esperar antes de volver a entrar."],wa:"Preguntar por WhatsApp",chips:[["Tengo una plaga","plaga"],["Volver","inicio"]]},
    precios:{say:["El valor depende del lugar, su tamaño y la plaga. Una clienta lo describe como \"precio muy razonable\".","Cuéntame tu caso y se lo paso para que te coticen."],chips:[["Cargar mi caso","plaga"],["Hablar con alguien","wa"]]},
    negocio:{say:["Sí: anuncian que tu lugar de trabajo también debe fumigarse. El horario y el precio los coordinas por WhatsApp."],chips:[["Cargar mi caso","plaga"],["Hablar con alguien","wa"]]},
    nolose:{say:["Esa te la responde Fumigadora Sinaí por WhatsApp, con tu consulta ya escrita."],wa:"Preguntar por WhatsApp",chips:[["Ver opciones","inicio"]]}
  },
  intents:[
    {go:"precios",k:["precio*","cuanto","cuesta*","valor*","costo*"]},
    {go:"plaga",k:["cucaracha*","hormiga*","termita*","plaga*","fumigar","fumigacion","fumigación"]},
    {go:"mascotas",k:["mascota*","perro*","gato*","seguro","niños"]},
    {go:"negocio",k:["negocio*","oficina*","local","empresa"]}
  ]
});
