TPYChat.init({
  id:"demogrupofrios", wa:"50683953881",
  brand:{name:"Grupo Fríos",status:"En línea · 24 h"},
  launcherLabel:"¿Te ayudo?",
  note:"Asistente automático de Grupo Fríos · después sigues con una persona por WhatsApp",
  teaser:{text:"Hola. ¿Tu aire no enfría? Cuéntame y lo dejo escrito para el taller.",delay:12000},
  position:"right", start:"inicio", fallback:"nolose",
  fields:[["auto","Vehículo"],["falla","Problema"],["nombre","Nombre"]],
  waIntro:"Hola, los vi en Google (Grupo Fríos) y escribí desde el chat de su página.",
  nodes:{
    inicio:{say:["Hola, bienvenido a Grupo Fríos, taller de aire acondicionado automotriz en San Sebastián, San José.","¿Qué necesitas?"],chips:[["Mi A/C no enfría","falla"],["Mantenimiento completo","mant"],["Dónde están","donde"],["Precios","precios"],["Hablar con alguien","wa"]]},
    falla:{say:["Cuéntame qué vehículo es, así el taller ya lo tiene a mano."],ask:{key:"auto",ph:"Ej.: Hyundai Tucson 2021",next:"falla2"}},
    falla2:{say:["¿Qué le pasa al aire?"],chips:[["No sale frío","f_nada"],["Enfría a medias","f_medias"],["Mal olor","f_olor"],["Hace ruido","f_ruido"]]},
    f_nada:{set:{falla:"no sale frío"},say:["Anotado: no sale frío. Ellos hacen el diagnóstico completo del sistema y te pasan la cotización detallada."],ask:{key:"nombre",ph:"Tu nombre",next:"cierre"}},
    f_medias:{set:{falla:"enfría a medias"},say:["Anotado: enfría a medias. Revisan todo el sistema para encontrar la causa."],ask:{key:"nombre",ph:"Tu nombre",next:"cierre"}},
    f_olor:{set:{falla:"mal olor"},say:["Anotado: mal olor. Mira el mantenimiento completo, que incluye limpieza de ductos con producto antibacterial."],ask:{key:"nombre",ph:"Tu nombre",next:"cierre"}},
    f_ruido:{set:{falla:"hace ruido"},say:["Anotado: hace ruido."],ask:{key:"nombre",ph:"Tu nombre",next:"cierre"}},
    cierre:{say:["Listo, {nombre}. Toca el botón y se lo mando a Grupo Fríos con tu vehículo ({auto}) y el problema para coordinar la revisión."],wa:"Enviar por WhatsApp",chips:[["Otra consulta","inicio"]]},
    mant:{say:["El mantenimiento completo del A/C incluye: filtro de cabina, condensador, carga completa, aceite mineral, limpieza de ductos antibacterial y neutralizador de olores.","El precio y la vigencia te los confirman por WhatsApp."],wa:"Consultar el mantenimiento",chips:[["Mi A/C no enfría","falla"],["Volver","inicio"]]},
    donde:{say:["San Sebastián, 600 norte de la rotonda de la Guacamaya, San José. En Waze búscalos como \"Grupo Frios\"."],chips:[["Ver el mapa","/#donde"],["Volver","inicio"]]},
    precios:{say:["El valor depende del diagnóstico: primero revisan el vehículo y te pasan la cotización detallada.","Escríbeles con marca, modelo y problema y te orientan."],chips:[["Cargar mi caso","falla"],["Hablar con alguien","wa"]]},
    nolose:{say:["Esa te la responde Grupo Fríos por WhatsApp, con tu consulta ya escrita."],wa:"Preguntar por WhatsApp",chips:[["Ver opciones","inicio"]]}
  },
  intents:[
    {go:"precios",k:["precio*","cuanto","cuesta*","valor*","costo*"]},
    {go:"falla",k:["no enfria","no enfría","no sale frio","falla","arreglar","reparar","revisar"]},
    {go:"mant",k:["mantenimiento","limpieza","filtro","olor*"]},
    {go:"donde",k:["donde","dónde","direccion","dirección","ubicacion","ubicación","mapa"]}
  ]
});
