"use strict";
// Datos reales de trabajadoras y estudiantes incluidos en Usuarios prueba.pdf
const SERVICIOS = [
  {id:216,nombre:"Amaia Uriarte",comercial:"Fontanería Amaia D03",area:"Fontanería",sub:"Reparaciones",modo:"Cita",social:false,precio:"45 €/h",desc:"Reparación de fugas, cambio de grifería y calderas en Txurdinaga.",foto:"perfiles fotos y trabajo/fontanera.jpg"},
  {id:217,nombre:"Begoña Larrañaga",comercial:"Begoña Psicología",area:"Psicología",sub:"Terapia de adultos",modo:"Cita / Asesoría",social:false,precio:"55 €/sesión",desc:"Terapia individual y gestión de ansiedad.",foto:"perfiles fotos y trabajo/psicologa1.jpg"},
  {id:218,nombre:"Fatima Zahra El Amrani",comercial:"Costuras y Arreglos Fatima",area:"Textil",sub:"Modistería",modo:"Servicio",social:false,precio:"Desde 10 €",desc:"Arreglos de ropa, bajos, cremalleras y confección a medida en Otxarkoaga.",foto:"perfiles fotos y trabajo/confecciones1.jpeg"},
  {id:219,nombre:"Irati Bilbao",comercial:"FisioBegoña",area:"Medicina y Salud",sub:"Fisioterapia",modo:"Cita",social:false,precio:"42 €/sesión",desc:"Fisioterapia deportiva y suelo pélvico.",foto:"perfiles fotos y trabajo/fisioterapeuta.jpg"},
  {id:210,nombre:"Rosa María Gutiérrez",comercial:"Huerta Urbana Artxanda",area:"Agricultura",sub:"Productos Km0",modo:"Servicio",social:false,precio:"18 €/cesta",desc:"Cestas semanales de verdura ecológica y conservas artesanales.",foto:"perfiles fotos y trabajo/artesania flores sexas.jpg"},
  {id:2111,nombre:"Nahia Olabarria",comercial:"Nahia Estilistas",area:"Cuidados Personales",sub:"Peluquería",modo:"Cita",social:false,precio:"Desde 20 €",desc:"Corte, coloración orgánica y peinados a domicilio para mayores.",foto:"perfiles fotos y trabajo/Peluquera (1).jpg"},
  {id:2112,nombre:"Yolanda Mendoza",comercial:"Sabores de Mi Tierra Catering",area:"Restauración",sub:"Comida casera",modo:"Servicio",social:false,precio:"12 €/menú",desc:"Menús caseros por encargo, repostería sin gluten y catering vecinal.",foto:"perfiles fotos y trabajo/restaurante1.webp"},
  {id:2113,nombre:"Olatz Zabaleta",comercial:"Olatz Luz y Hogar",area:"Electricidad",sub:"Mantenimiento",modo:"Cita",social:false,precio:"40 €/h",desc:"Instalación de iluminación LED, boletines y pequeñas averías.",foto:"perfiles fotos y trabajo/electricista.jpg"},
  {id:2114,nombre:"Koldobike Arana",comercial:"Jardines del Norte",area:"Jardinería",sub:"Terrazas y patios",modo:"Cita",social:false,precio:"30 €/h",desc:"Poda y diseño de balcones urbanos y mantenimiento comunitario.",foto:"perfiles fotos y trabajo/reformas y diseño interior.jpg"},
  {id:2115,nombre:"Lucía Fernández",comercial:"Lúmina Cerámica Bilbao",area:"Artesanía",sub:"Productos",modo:"Servicio",social:false,precio:"Desde 15 €",desc:"Vajillas artesanales, macetas pintadas a mano y regalos personalizados.",foto:"perfiles fotos y trabajo/artesania lamparas papel.jpg"},
  {id:2116,nombre:"Maite Aldekoa",comercial:"Asesoría Aldekoa",area:"Administración",sub:"Autónomas",modo:"Asesoría",social:false,precio:"50 €/mes",desc:"Gestión fiscal, altas de autónomas y tramitación de ayudas Lanbide.",foto:"perfiles fotos y trabajo/asesorafinanciera1.webp"},
  {id:2117,nombre:"Ainhoa Landa",comercial:"Ainhoa Adiestramiento Canino",area:"Animales",sub:"Educación canina",modo:"Cita",social:false,precio:"25 €/sesión",desc:"Paseos educativos y modificación de conducta en parques del distrito.",foto:"perfiles fotos y trabajo/Paseadora perros estudiante veterinaria.jpg"},
  {id:2118,nombre:"Elena Garmendia",comercial:"Garmendia Pintura y Deco",area:"Reformas",sub:"Pintura",modo:"Presupuesto",social:false,precio:"Presupuesto/m²",desc:"Pintura de pisos, alisado de paredes y restauración de muebles.",foto:"perfiles fotos y trabajo/pintora.jpg"},
  {id:2119,nombre:"Soraya Benítez",comercial:"Cuidados con Corazón",area:"Cuidados Personales",sub:"Mayores",modo:"Cita",social:false,precio:"14 €/h",desc:"Acompañamiento hospitalario, recados y apoyo domiciliario a mayores.",foto:"perfiles fotos y trabajo/cuidadomayores1.webp"},
  {id:2120,nombre:"Garazi Iturriaga",comercial:"Garazi Fotografía",area:"Comunicación",sub:"Fotografía",modo:"Servicio",social:false,precio:"60 €/pack",desc:"Fotografía de producto para comercios locales y retratos profesionales.",foto:"perfiles fotos y trabajo/Communitymanager.jpg"},
  {id:2121,nombre:"Patricia Villalobos",comercial:"Panadería Artesana Txurdi",area:"Restauración",sub:"Panadería",modo:"Servicio",social:false,precio:"Desde 3,50 €",desc:"Pan de masa madre, bollería tradicional vasca y tartas por encargo.",foto:"perfiles fotos y trabajo/restaurante2.webp"},
  {id:2222,nombre:"Ane Miren Salgado",comercial:"Soporte web estudiantil",area:"Informática",sub:"Soporte web",modo:"Servicio / Mentoría",social:true,precio:"10 €/servicio",desc:"Creación de webs básicas para comercios y mentoría de ofimática.",foto:"perfiles fotos y trabajo/Ingeniera1.webp"},
  {id:2223,nombre:"Salma Boudiaf",comercial:"Apoyo escolar Salma",area:"Educación",sub:"Apoyo escolar",modo:"Servicio / Mentoría",social:true,precio:"8 €/h",desc:"Clases de refuerzo de matemáticas e inglés para ESO y mentoría a alumnas.",foto:"perfiles fotos y trabajo/estudiante ade apoyo escolar.jpg"},
  {id:2224,nombre:"June Etxeberria",comercial:"Estética y cuidados June",area:"Cuidados Personales",sub:"Estética",modo:"Servicio / Asesoría",social:false,precio:"9 €/sesión",desc:"Manicura básica, maquillaje de evento y asesoría de cuidado facial.",foto:"perfiles fotos y trabajo/Peluquera (2).webp"},
  {id:2225,nombre:"Paula Santamaría",comercial:"Diseño social Paula",area:"Diseño",sub:"Redes sociales",modo:"Servicio",social:true,precio:"12 €/pack",desc:"Diseño de carteles, tarjetas de visita y gestión básica de Instagram.",foto:"perfiles fotos y trabajo/diseño e ilustracion.jpg"}
];
const EVENTOS = [
  {id:"empleo-mujer-gitana",titulo:"Evento: Puerta de Empleo a Mujer Gitana",fecha:"Abril 2027",lugar:"Centro Municipal de Otxarkoaga",tipo:"Empleo",horario:"Por confirmar",destinatarios:"Mujeres de la comunidad gitana y vecinas interesadas en empleo",descripcion:"Encuentro orientado a presentar puertas de empleo, acompañamiento e inserción laboral para mujeres de minorías y vecindario.",foto:"fotos y nombre eventos/evento de puerta de empleo a mujer gitana en cmd otxarkoaga abril 2027.jpg"},
  {id:"mujer-hosteleria-euskadi",titulo:"Jornada: Mujer y Hostelería: Desafíos en Euskadi",fecha:"Febrero 2027",lugar:"Bilbao",tipo:"Hostelería",horario:"Sábado por la mañana",destinatarios:"Mujeres profesionales y estudiantes del sector hostelero",descripcion:"Jornada sobre la participación femenina, las oportunidades y los desafíos profesionales en el sector de hostelería de Euskadi.",foto:"fotos y nombre eventos/evento joranada de mujer y hosteleria desafios en Euskadi febrero 2027 sabado mañana.jpg"},
  {id:"jornada-lanbide-mayo",titulo:"Jornada de Empleo e Inserción en Lanbide",fecha:"Viernes, mayo 2027",lugar:"Lanbide Bilbao",tipo:"Empleo",horario:"Viernes",destinatarios:"Personas en búsqueda activa de empleo",descripcion:"Actividad de orientación y acercamiento a recursos de empleo e inserción gestionados desde Lanbide.",foto:"fotos y nombre eventos/evento joranda de empleo en viernes de mayo 2027 lanbide.jpg"},
  {id:"feria-subcontratacion-bec",titulo:"Feria de Subcontratación de la Cámara de Comercio de Bilbao",fecha:"Miércoles, abril 2027",lugar:"BEC Bilbao",tipo:"Comercio",horario:"Miércoles por la mañana",destinatarios:"Empresas, autónomas y profesionales locales",descripcion:"Encuentro comercial para conocer procesos de subcontratación, relaciones empresariales y oportunidades para profesionales y emprendedoras.",foto:"fotos y nombre eventos/feria de subcontratacion de camara de comercio bibao en bec abril 2027 miercoles mañana.jpg"},
  {id:"primer-empleo-emprendimiento",titulo:"Jornada de Aprendizaje: Mi Primer Empleo y Mi Primer Emprendimiento",fecha:"Septiembre 2026",lugar:"FP Txurdinaga",tipo:"Formación",horario:"Por confirmar",destinatarios:"Estudiantes de FP y jóvenes en orientación laboral",descripcion:"Jornada formativa para identificar las primeras opciones de empleo o emprendimiento tras finalizar estudios profesionales.",foto:"fotos y nombre eventos/jornada de aprendizaje mi primer empleo mi primer emprendimiento en fp txurdinaga septiembre 2026.jpg"},
  {id:"insercion-minorias-gitanas",titulo:"Jornada de Empleo: Inserción Laboral de Minorías Gitana",fecha:"Viernes, marzo 2027",lugar:"Bilbao",tipo:"Empleo",horario:"Viernes por la tarde",destinatarios:"Mujeres y personas pertenecientes a minorías gitanas",descripcion:"Jornada sobre barreras de acceso al empleo, recursos de orientación e itinerarios de inserción laboral.",foto:"fotos y nombre eventos/jornada de empleo insercion laboral minorias gitana marzo viernes tarde 2027.jpg"},
  {id:"emprender-proyectos-herramientas",titulo:"Jornadas para Emprender: Proyectos y Herramientas",fecha:"Jueves, abril 2027",lugar:"Bilbao",tipo:"Emprendimiento",horario:"Jueves por la tarde",destinatarios:"Emprendedoras y personas con proyectos incipientes",descripcion:"Sesiones prácticas para desarrollar ideas de negocio, reconocer herramientas útiles y dar los primeros pasos como emprendedora.",foto:"fotos y nombre eventos/Jornadas de  emprender proyectos y herramientas  jueves tarde abril 2027.jpg"},
  {id:"empleo-joven-perspectiva-genero",titulo:"Jornada de Empleo Joven y Mujer con Perspectiva de Género",fecha:"Lunes, abril 2027",lugar:"Lanbide · FP Bilbao",tipo:"Empleo",horario:"Lunes por la mañana",destinatarios:"Mujeres jóvenes y alumnado de FP",descripcion:"Jornada de orientación dirigida a mejorar la inserción laboral joven incorporando una perspectiva de género.",foto:"fotos y nombre eventos/jornadas de empleo joven y mujer incersion laboral bilbao lanbide abril lunes mañana fp 2027.jpg"},
  {id:"practicas-fp-insercion",titulo:"Jornadas FP: Encontrar Prácticas e Inserción Laboral con Perspectiva de Género",fecha:"2027",lugar:"Txurdinaga",tipo:"Prácticas",horario:"Por confirmar",destinatarios:"Estudiantes de FP y centros de formación",descripcion:"Encuentro para localizar prácticas, preparar la búsqueda de empleo y mejorar la inserción con perspectiva de género.",foto:"fotos y nombre eventos/jornadas estudiantes fp encontrar practicas e insercion laboral con perspectiva de genero txurdinaga.jpg"},
  {id:"servicios-basicos-migrantes",titulo:"Jornada para la Mejora de Servicios Básicos: Trabajar siendo Migrante",fecha:"2027",lugar:"Bilbao",tipo:"Formación",horario:"Por confirmar",destinatarios:"Mujeres migrantes y personas interesadas en trabajar en Bilbao",descripcion:"Información práctica sobre requisitos, servicios básicos, formación y posibilidades laborales para personas migrantes.",foto:"fotos y nombre eventos/jornadas para mejora de servicios basicos cómo trabajar siendo migrante.jpg"},
  {id:"liderazgo-femenino-equipo",titulo:"Jornadas y Talleres de Liderazgo Femenino y Trabajo en Equipo",fecha:"Sábado, marzo 2027",lugar:"Edificio de la Bolsa, Bilbao",tipo:"Liderazgo",horario:"Sábado por la mañana",destinatarios:"Mujeres profesionales, emprendedoras y líderes comunitarias",descripcion:"Talleres prácticos para desarrollar liderazgo, comunicación y colaboración dentro de equipos de trabajo.",foto:"fotos y nombre eventos/jornadas y talleres para liderzago femenino y equipo marzo sabado mañana edificio de la bolsa bilbao 2027.jpg"},
  {id:"industrias-culturales-mujeres",titulo:"Nuevas Industrias Culturales: Evento para Mujeres",fecha:"Sábado, agosto 2027",lugar:"Bilbao",tipo:"Cultura",horario:"Sábado por la mañana",destinatarios:"Creadoras, profesionales culturales y emprendedoras",descripcion:"Encuentro sobre nuevas oportunidades profesionales dentro de las industrias culturales y creativas.",foto:"fotos y nombre eventos/nuevas industrias culturales mujeres evento agosto 2027 sabado mañana.jpg"},
  {id:"trabajo-nomada-marketing",titulo:"Taller: Trabajo Nómada Digital, Marketing y Contenidos",fecha:"2027",lugar:"IED Kunsthal · Txurdinaga",tipo:"Tecnología",horario:"Por confirmar",destinatarios:"Estudiantes y profesionales interesadas en trabajo digital",descripcion:"Taller sobre trabajo remoto, marketing digital y creación de contenidos desde proyectos creativos y educativos.",foto:"fotos y nombre eventos/talleres de trabajo nomada digital ied kunsthal y txurdinaga marketing en zorrotsa 2027.jpg"},
  {id:"formacion-eventos-fp",titulo:"Jornadas de Formación FP para Trabajar en Eventos",fecha:"2027",lugar:"Centros FP de Txurdinaga",tipo:"Formación",horario:"Por confirmar",destinatarios:"Alumnado de FP y perfiles interesados en el sector de eventos",descripcion:"Jornadas centradas en los perfiles profesionales, competencias y vías de formación para trabajar en eventos.",foto:"fotos y nombre eventos/trabajar en eventos jornadas de formacion fp en txurdinaga de diferentes centros fp.jpg"},
  {id:"actualizacion-enfermeria-trabajo",titulo:"XVII Jornada de Actualización en Enfermería del Trabajo",fecha:"Sábado y domingo, mayo 2027",lugar:"Bilbao",tipo:"Sanidad",horario:"Fin de semana",destinatarios:"Profesionales de enfermería y salud laboral",descripcion:"Jornada de actualización profesional sobre prevención, salud laboral y nuevos retos del ámbito sanitario.",foto:"fotos y nombre eventos/xvii jornada de actualizacion enfermeria del trabajo aet mayo sabado y domingo 2027.jpg"}
].sort((a,b) => a.titulo.localeCompare(b.titulo,"es"));
const CUENTAS_KEY = "lanvia-cuentas";
const SESION_KEY = "lanvia-sesion";
const FAVORITAS_KEY = "lanvia-favoritas";
const RESENAS_KEY = "lanvia-resenas";
const PERFILES_KEY = "lanvia-perfiles";
const FOTOS_PERFIL_KEY = "lanvia-fotos-perfil";
const PUBLICACIONES_KEY = "lanvia-publicaciones";
const BANCO_HORAS_KEY = "lanvia-banco-horas";
const INTERCAMBIOS_KEY = "lanvia-intercambios-horas";
const CORREO_PRUEBAS = "vv.pinto@ikasle.eus";
const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);

const leer = (key, defecto) => {
  try { return JSON.parse(localStorage.getItem(key)) || defecto; }
  catch (error) { return defecto; }
};
const guardar = (key, valor) => localStorage.setItem(key, JSON.stringify(valor));
const sesion = () => leer(SESION_KEY, null);

const CUENTAS_DEMO = [
  {nombre:"Amaia", email:"amaia@lanvia.example", pass:"Lanvia2026", rol:"normal"},
  {nombre:"Javier Ruiz", email:"javier.ruiz@gmail.com", pass:"11261126", rol:"normal"},
  {nombre:"Carmen Solís", email:"carmen.solis@hotmail.com", pass:"11271127", rol:"normal"},
  {nombre:"Amaia Uriarte", email:"amaia.uriarte@lanvia.example", pass:"216216", rol:"trabajadora", servicioId:216},
  {nombre:"Begoña Larrañaga", email:"begona.larranaga@lanvia.example", pass:"217217", rol:"trabajadora", servicioId:217},
  {nombre:"Ane Miren Salgado", email:"ane.salgado@lanvia.example", pass:"22222222", rol:"estudiante", servicioId:2222},
  {nombre:"Salma Boudiaf", email:"salma.boudiaf@lanvia.example", pass:"22232223", rol:"estudiante", servicioId:2223},
  {nombre:"Miren Garbiñe Agirre", email:"magirre@emakumeakbilbao.eus", pass:"101101", rol:"admin"},
  {nombre:"Iker Zubizarreta", email:"izubizarreta@bilbao.eus", pass:"102102", rol:"admin"}
];

const cuentasLocales = leer(CUENTAS_KEY, []);
CUENTAS_DEMO.forEach(cuentaDemo => {
  if (!cuentasLocales.some(cuenta => cuenta.email === cuentaDemo.email)) cuentasLocales.push(cuentaDemo);
});
guardar(CUENTAS_KEY, cuentasLocales);

const escaparHtml = valor => String(valor ?? "").replace(/[&<>"']/g, caracter => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[caracter]));
const cuentaPropietaria = servicio => leer(CUENTAS_KEY, []).find(cuenta => cuenta.email === servicio.ownerEmail || Number(cuenta.servicioId) === Number(servicio.id));
const emailPropietaria = servicio => servicio.ownerEmail || cuentaPropietaria(servicio)?.email || "";
const bancoHorasActivo = servicio => Boolean(emailPropietaria(servicio) && leer(BANCO_HORAS_KEY, {})[emailPropietaria(servicio)]);
const puedeProponerHoras = (servicio, cuenta = sesion()) => Boolean(cuenta && ["trabajadora","estudiante"].includes(cuenta.rol) && emailPropietaria(servicio) !== cuenta.email && bancoHorasActivo(servicio));
const fotosDelPerfil = servicio => {
  const fotos = leer(FOTOS_PERFIL_KEY, {})[emailPropietaria(servicio)] || {};
  return {foto:fotos.foto || servicio.fotoPerfil || servicio.foto, cover:fotos.cover || servicio.cover || ""};
};

const perfilesLocales = leer(PERFILES_KEY, {});
SERVICIOS.forEach(servicio => {
  if (perfilesLocales[String(servicio.id)]) Object.assign(servicio, perfilesLocales[String(servicio.id)]);
});
const publicacionesLocales = leer(PUBLICACIONES_KEY, []);
SERVICIOS.push(...publicacionesLocales);
const fotosPerfilLocales = leer(FOTOS_PERFIL_KEY, {});
let fotosMigradas = false;
SERVICIOS.forEach(servicio => {
  const email = emailPropietaria(servicio);
  if (!email || (!servicio.fotoPerfil && !servicio.cover)) return;
  const fotosActuales = fotosPerfilLocales[email] || {};
  if ((!fotosActuales.foto && servicio.fotoPerfil) || (!fotosActuales.cover && servicio.cover)) {
    fotosPerfilLocales[email] = {...fotosActuales, ...(fotosActuales.foto ? {} : {foto:servicio.fotoPerfil || ""}), ...(fotosActuales.cover ? {} : {cover:servicio.cover || ""})};
    fotosMigradas = true;
  }
});
if (fotosMigradas) guardar(FOTOS_PERFIL_KEY, fotosPerfilLocales);

function Login(email, pass) {
  const cuenta = leer(CUENTAS_KEY, []).find(c => c.email.toLowerCase() === email.toLowerCase() && c.pass === pass);
  if (cuenta) guardar(SESION_KEY, {nombre:cuenta.nombre, email:cuenta.email, rol:cuenta.rol, servicioId:cuenta.servicioId || null});
  return !!cuenta;
}

function pintarSesion() {
  const cuenta = sesion();
  $("sin-sesion").hidden = !!cuenta;
  $("con-sesion").hidden = !cuenta;
  $("saludo").textContent = cuenta ? "Hola, " + cuenta.nombre : "";

  const enlacePanel = $("con-sesion")?.querySelector("a");
  if (enlacePanel) {
    if (cuenta?.rol === "normal") {
      enlacePanel.textContent = "Mis favoritas";
      enlacePanel.href = "catalogo.html?favoritas=1";
    } else if (cuenta?.rol === "admin") {
      enlacePanel.textContent = "Panel administración";
      enlacePanel.href = "panel.html";
    } else {
      enlacePanel.textContent = "Mi panel";
      enlacePanel.href = "panel.html";
    }
  }

  let enlaceBanco = $("nav-banco-horas");
  if (["trabajadora","estudiante"].includes(cuenta?.rol)) {
    if (!enlaceBanco) {
      enlaceBanco = document.createElement("a");
      enlaceBanco.id = "nav-banco-horas";
      enlaceBanco.className = "btn sec banco-horas-nav";
      enlaceBanco.textContent = "Banco de horas";
      $("con-sesion").append(enlaceBanco);
    }
    enlaceBanco.href = "catalogo.html?banco=1";
  } else {
    enlaceBanco?.remove();
  }

  if ($("f-alta")) {
    $("f-login").hidden = !!cuenta;
    $("f-alta").hidden = true;
    $("aviso-alta").textContent = cuenta?.rol === "normal"
      ? "Las cuentas vecinas no pueden publicar servicios."
      : cuenta
        ? "Accede a tu panel para gestionar tu actividad."
        : "Inicia sesión para dar de alta un servicio.";
  }
}

$("salir").addEventListener("click", () => {
  localStorage.removeItem(SESION_KEY);
  if (location.pathname.endsWith("formularios.html")) location.href = "index.html";
  else pintarSesion();
});

const etiqueta = (s) => `<span class="etiqueta${s.social ? " social" : ""}">${s.social ? "Estudiante · Tarifa social" : "Profesional verificada"}</span>`;
const ficha = (s) => {
  const favoritas = leer(FAVORITAS_KEY, []);
  const esFavorita = favoritas.includes(String(s.id));
  const accionBancoHoras = puedeProponerHoras(s) ? `<a class="btn sec banco-horas-enlace" href="perfil.html?id=${s.id}#banco-horas">Proponer intercambio</a>` : "";
  return `<article class="card">
  <div class="cover">${fotosDelPerfil(s).cover ? `<img src="${fotosDelPerfil(s).cover}" alt="Portada de ${s.comercial || s.nombre}">` : ""}</div><span class="avatar" aria-label="Foto de perfil de ${s.nombre}"><img src="${fotosDelPerfil(s).foto}" alt="${s.nombre}"></span>
  <div class="card-header">${etiqueta(s)}</div>
  <div class="card-body"><h3><a href="perfil.html?id=${s.id}">${s.comercial || s.nombre}</a></h3><p><strong>${s.nombre}</strong></p><p>${s.area} · ${s.sub}</p><p>${s.desc}</p></div>
  <div class="card-pie"><strong>${s.precio}</strong><div class="card-acciones"><button type="button" class="favorita-btn${esFavorita ? " activa" : ""}" data-favorita="${s.id}" aria-label="${esFavorita ? "Quitar de favoritas" : "Guardar en favoritas"}" aria-pressed="${esFavorita}">♥</button><a class="btn" href="formularios.html?servicio=${s.id}#solicitud">Contactar</a>${accionBancoHoras}</div></div>
</article>`;
};

if ($("destacadas")) {
  $("destacadas").innerHTML = SERVICIOS.filter(s => s.visible !== false).slice(0, 5).map(ficha).join("");

  const track = $("destacadas");
  const anterior = $("destacadas-anterior");
  const siguiente = $("destacadas-siguiente");
  const desplazar = (direccion) => {
    const tarjeta = track.querySelector(".card");
    if (!tarjeta) return;

    const espacio = parseFloat(getComputedStyle(track).gap) || 16;
    track.scrollBy({ left: direccion * (tarjeta.offsetWidth + espacio), behavior: "smooth" });
  };

  anterior.addEventListener("click", () => desplazar(-1));
  siguiente.addEventListener("click", () => desplazar(1));
  track.addEventListener("keydown", (evento) => {
    if (evento.key === "ArrowLeft") desplazar(-1);
    if (evento.key === "ArrowRight") desplazar(1);
  });
  track.tabIndex = 0;
}

if ($("fichas")) {
  const serviciosVisibles = SERVICIOS.filter(s => s.visible !== false);
  const areas = [...new Set(serviciosVisibles.map(s => s.area))].sort();
  $("area").innerHTML = '<option value="">Todas</option>' + areas.map(area => `<option>${area}</option>`).join("");

  $("modo").value = params.get("modo") || "";
  const filtrar = () => {
    const t = $("texto").value.toLowerCase(), a = $("area").value, m = $("modo").value;
    const favoritas = leer(FAVORITAS_KEY, []);
    const lista = serviciosVisibles.filter(s =>
      (!params.has("banco") || bancoHorasActivo(s)) &&
      (!params.has("favoritas") || favoritas.includes(String(s.id))) &&
      (!a || s.area === a) &&
      (!m || (m === "social" ? s.social : m === "pro" ? !s.social : s.modo === m)) &&
      (s.nombre + " " + s.comercial + " " + s.desc).toLowerCase().includes(t));
    $("fichas").innerHTML = lista.map(ficha).join("");
    $("total").textContent = lista.length ? lista.length + " resultado(s)" : "No hay resultados. Prueba a quitar algún filtro.";
  };
  ["texto","area","modo"].forEach(id => $(id).addEventListener("input", filtrar));
  filtrar();
}

if ($("perfil")) {
  const s = SERVICIOS.find(x => x.id === Number(params.get("id"))) || SERVICIOS[0];
  const favoritas = leer(FAVORITAS_KEY, []);
  const esFavorita = favoritas.includes(String(s.id));
  const resenas = leer(RESENAS_KEY, {});
  const resenasServicio = resenas[String(s.id)] || [];
  const cuenta = sesion();
  const cuentaDestino = cuentaPropietaria(s);
  const bloqueBancoHoras = bancoHorasActivo(s)
    ? puedeProponerHoras(s, cuenta)
      ? `<section id="banco-horas" class="banco-horas-panel"><h2>Banco de horas</h2><p>Propón un intercambio de trabajo con ${escaparHtml(s.nombre)}. La otra persona deberá aceptar y ambas confirmar las horas realizadas.</p><form id="f-banco-horas"><label for="banco-horas-cantidad">Horas propuestas</label><input id="banco-horas-cantidad" type="number" min="0.5" step="0.5" required><label for="banco-horas-detalle">Trabajo y condiciones que propones</label><textarea id="banco-horas-detalle" required minlength="10"></textarea><button class="btn">Enviar propuesta</button><p id="banco-horas-status" role="status"></p></form></section>`
      : !cuenta
        ? `<section id="banco-horas" class="banco-horas-panel"><h2>Banco de horas activo</h2><p>Inicia sesión con una cuenta de trabajadora o estudiante para proponer un intercambio.</p><a class="btn sec" href="formularios.html#login">Iniciar sesión</a></section>`
        : ""
    : "";

  $("perfil").innerHTML = `<div class="card perfil-card">
    <div class="cover">${fotosDelPerfil(s).cover ? `<img src="${fotosDelPerfil(s).cover}" alt="Portada de ${s.comercial || s.nombre}">` : ""}</div><span class="avatar" aria-label="Foto de perfil de ${s.nombre}"><img src="${fotosDelPerfil(s).foto}" alt="${s.nombre}"></span>
    <div class="card-header">${etiqueta(s)}</div>
    <div class="card-body"><h1>${s.comercial || s.nombre}</h1><p><strong>${s.nombre}</strong></p><p>${s.area} · ${s.sub}</p>
      <h2>Presentación y servicios</h2><p>${s.desc} Precio: ${s.precio}.</p>
      <div class="perfil-acciones"><button type="button" class="favorita-btn${esFavorita ? " activa" : ""}" data-favorita="${s.id}" aria-pressed="${esFavorita}">♥ Guardar favorita</button><a class="btn" href="formularios.html?servicio=${s.id}#solicitud">Contactar</a></div>
      ${bloqueBancoHoras}
      <h2>Reseñas</h2><div id="lista-resenas">${resenasServicio.length ? resenasServicio.map(r => `<article class="resena"><strong>${r.nombre}</strong> · ${"★".repeat(r.valoracion)}${"☆".repeat(5-r.valoracion)}<p>${r.texto}</p></article>`).join("") : "<p>Todavía no hay reseñas.</p>"}</div>
      ${cuenta ? `<form id="f-resena"><label for="r-valoracion">Valoración</label><select id="r-valoracion" required><option value="5">5 estrellas</option><option value="4">4 estrellas</option><option value="3">3 estrellas</option><option value="2">2 estrellas</option><option value="1">1 estrella</option></select><label for="r-texto">Tu reseña</label><textarea id="r-texto" required minlength="5"></textarea><button class="btn">Publicar reseña</button></form>` : `<p><a href="formularios.html#login">Inicia sesión</a> para guardar favoritas y publicar reseñas.</p>`}
    </div></div>`;

  const formularioResena = $("f-resena");
  if (formularioResena) {
    formularioResena.addEventListener("submit", (evento) => {
      evento.preventDefault();
      const todas = leer(RESENAS_KEY, {});
      todas[String(s.id)] = todas[String(s.id)] || [];
      todas[String(s.id)].unshift({nombre:cuenta.nombre, valoracion:Number($("r-valoracion").value), texto:$("r-texto").value.trim()});
      guardar(RESENAS_KEY, todas);
      location.reload();
    });
  }

  const formularioBancoHoras = $("f-banco-horas");
  if (formularioBancoHoras) {
    formularioBancoHoras.addEventListener("submit", evento => {
      evento.preventDefault();
      const emailDestino = emailPropietaria(s);
      if (!emailDestino || !cuenta) return;
      const intercambios = leer(INTERCAMBIOS_KEY, []);
      let id = Date.now();
      while (intercambios.some(intercambio => intercambio.id === id)) id += 1;
      const propuesta = {
        id,
        servicioId:s.id,
        servicio: s.comercial || s.nombre,
        solicitante:{nombre:cuenta.nombre, email:cuenta.email},
        destinataria:{nombre:cuentaDestino?.nombre || s.nombre, email:emailDestino},
        horas:Number($("banco-horas-cantidad").value),
        detalle:$("banco-horas-detalle").value.trim(),
        estado:"pendiente",
        confirmaciones:[],
        fecha:new Date().toISOString()
      };
      intercambios.push(propuesta);
      guardar(INTERCAMBIOS_KEY, intercambios);
      const contenidoCorreo = new URLSearchParams({subject:`Propuesta de banco de horas: ${propuesta.servicio}`, body:`Hola ${propuesta.destinataria.nombre},\n\n${cuenta.nombre} (${cuenta.email}) te propone un intercambio de ${propuesta.horas} horas relacionado con ${propuesta.servicio}.\n\nCorreo de la persona destinataria: ${propuesta.destinataria.email}\n\nTrabajo y condiciones:\n${propuesta.detalle}\n\nPuedes responder a este correo para acordar los detalles. La propuesta también queda registrada en Mi panel.`});
      const enlaceCorreo = document.createElement("a");
      enlaceCorreo.href = `mailto:${CORREO_PRUEBAS}?${contenidoCorreo.toString()}`;
      enlaceCorreo.textContent = `Contactar por correo a ${propuesta.destinataria.nombre}`;
      enlaceCorreo.className = "btn sec";
      $("banco-horas-status").textContent = "Propuesta guardada. Para coordinaros directamente: ";
      $("banco-horas-status").append(enlaceCorreo);
      formularioBancoHoras.reset();
    });
  }
}

if ($("f-registro")) {
  SERVICIOS.forEach(s => $("s-servicio").add(new Option(s.nombre, s.id)));
  $("s-servicio").value = params.get("servicio") || "";
  const cuentaSolicitud = sesion();
  if (cuentaSolicitud) {
    $("s-nombre").value = cuentaSolicitud.nombre;
    $("s-email").value = cuentaSolicitud.email;
  }

  $("f-solicitud").addEventListener("submit", evento => {
    evento.preventDefault();
    const servicio = SERVICIOS.find(item => item.id === Number($("s-servicio").value));
    const asunto = `Solicitud de contacto: ${servicio?.comercial || servicio?.nombre || "servicio LANVÍA"}`;
    const cuerpo = [
      `Nombre: ${$("s-nombre").value.trim()}`,
      `Correo para responder: ${$("s-email").value.trim()}`,
      `Servicio: ${servicio?.comercial || servicio?.nombre || ""}`,
      `Fecha preferida: ${$("s-fecha").value || "Sin preferencia"}`,
      "",
      $("s-msg").value.trim()
    ].join("\n");
    const enlaceCorreo = document.createElement("a");
    enlaceCorreo.href = `mailto:${CORREO_PRUEBAS}?${new URLSearchParams({subject:asunto, body:cuerpo}).toString()}`;
    enlaceCorreo.textContent = `Abrir correo para enviar a ${CORREO_PRUEBAS}`;
    enlaceCorreo.className = "btn";
    $("ok-solicitud").replaceChildren(document.createTextNode("Se ha preparado el mensaje. Confirma el envío desde tu aplicación de correo: "), enlaceCorreo);
    enlaceCorreo.click();
  });

  $("f-registro").addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = $("r-nombre").value.trim();
    const email = $("r-email").value.trim().toLowerCase();
    const cuentas = leer(CUENTAS_KEY, []);

    if (cuentas.some(c => c.email.toLowerCase() === email)) {
      $("ok-registro").textContent = "Ya existe una cuenta con ese correo.";
      $("ok-registro").className = "error";
      return;
    }

    cuentas.push({nombre, email, pass:$("r-pass").value, rol:"normal"});
    guardar(CUENTAS_KEY, cuentas);
    guardar(SESION_KEY, {nombre, email, rol:"normal"});
    $("ok-registro").textContent = "Registro completado. Ya puedes contactar, guardar favoritas y escribir reseñas.";
    $("ok-registro").className = "";
    e.target.reset();
    pintarSesion();
  });

  $("f-login").addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = Login($("l-email").value, $("l-pass").value);
    $("error-login").textContent = ok ? "" : "Correo o contraseña incorrectos.";
    if (ok) {
      const cuenta = sesion();
      e.target.reset();
      if (["trabajadora","estudiante"].includes(cuenta?.rol) && cuenta.servicioId) location.href = `perfil.html?id=${cuenta.servicioId}`;
      else pintarSesion();
    }
  });
}

// Menú hamburguesa responsive
const toggles = document.querySelectorAll(".menu-toggle");

toggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const header = toggle.closest("header");
    const abierto = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!abierto));
    toggle.setAttribute("aria-label", abierto ? "Abrir menú" : "Cerrar menú");
    header.classList.toggle("menu-abierto", !abierto);
  });
});

document.addEventListener("click", (evento) => {
  const boton = evento.target.closest("[data-favorita]");
  if (!boton) return;

  const cuenta = sesion();
  if (!cuenta) {
    location.href = "formularios.html#login";
    return;
  }

  const id = boton.dataset.favorita;
  const favoritas = leer(FAVORITAS_KEY, []);
  const index = favoritas.indexOf(id);
  if (index >= 0) favoritas.splice(index, 1);
  else favoritas.push(id);
  guardar(FAVORITAS_KEY, favoritas);

  document.querySelectorAll(`[data-favorita="${id}"]`).forEach(el => {
    const activa = favoritas.includes(id);
    el.classList.toggle("activa", activa);
    el.setAttribute("aria-pressed", String(activa));
  });
});

if ($("eventos-lista")) {
  $("eventos-lista").innerHTML = EVENTOS.slice(0, 6).map(e => `<article class="evento-card"><a href="evento-detalle.html?id=${e.id}"><img src="${e.foto}" alt="${e.titulo}"><div class="evento-contenido"><p class="evento-fecha">${e.fecha}</p><h3>${e.titulo}</h3><p>${e.lugar}</p></div></a></article>`).join("");

  const trackEventos = $("eventos-lista");
  const desplazarEventos = (direccion) => {
    const tarjeta = trackEventos.querySelector(".evento-card");
    if (!tarjeta) return;
    const espacio = parseFloat(getComputedStyle(trackEventos).gap) || 16;
    trackEventos.scrollBy({left:direccion * (tarjeta.offsetWidth + espacio),behavior:"smooth"});
  };
  $("eventos-anterior")?.addEventListener("click", () => desplazarEventos(-1));
  $("eventos-siguiente")?.addEventListener("click", () => desplazarEventos(1));
}

if ($("eventos-listado")) {
  const opciones = (elemento, valores) => {
    elemento.innerHTML = elemento.options[0].outerHTML + valores.map(v => `<option value="${v}">${v}</option>`).join("");
  };

  const fechas = [...new Set(EVENTOS.map(e => e.fecha))].sort();
  const lugares = [...new Set(EVENTOS.map(e => e.lugar))].sort();
  const tipos = [...new Set(EVENTOS.map(e => e.tipo))].sort();
  opciones($("fecha-evento"), fechas);
  opciones($("lugar-evento"), lugares);
  opciones($("tipo-evento"), tipos);

  const filtrarEventos = () => {
    const texto = $("buscar-evento").value.toLowerCase().trim();
    const fecha = $("fecha-evento").value;
    const lugar = $("lugar-evento").value;
    const tipo = $("tipo-evento").value;

    const resultados = EVENTOS.filter(e =>
      (!texto || (e.titulo + " " + e.lugar + " " + e.fecha + " " + e.tipo).toLowerCase().includes(texto)) &&
      (!fecha || e.fecha === fecha) &&
      (!lugar || e.lugar === lugar) &&
      (!tipo || e.tipo === tipo)
    );

    $("eventos-listado").innerHTML = resultados.length
      ? resultados.map(e => `<article class="evento-card"><a href="evento-detalle.html?id=${e.id}"><img src="${e.foto}" alt="${e.titulo}"><div class="evento-contenido"><p class="evento-fecha">${e.fecha}</p><span class="badge-evento">${e.tipo}</span><h3>${e.titulo}</h3><p>${e.lugar}</p></div></a></article>`).join("")
      : `<div class="sin-resultados"><h2>No hay eventos</h2><p>Prueba a cambiar o eliminar algún filtro.</p></div>`;

    $("total-eventos").textContent = resultados.length + " evento(s) encontrado(s)";
  };

  ["buscar-evento", "fecha-evento", "lugar-evento", "tipo-evento"].forEach(id => {
    $(id).addEventListener(id === "buscar-evento" ? "input" : "change", filtrarEventos);
  });
  filtrarEventos();
}

const animarContadores = () => {
  document.querySelectorAll("[data-contador]").forEach((contador) => {
    const objetivo = Number(contador.dataset.contador);
    const prefijo = contador.dataset.prefijo || "";
    const sufijo = contador.dataset.sufijo || "";
    const inicio = performance.now();
    const duracion = 1200;

    const actualizar = (ahora) => {
      const progreso = Math.min((ahora - inicio) / duracion, 1);
      const valor = Math.round(objetivo * (1 - Math.pow(1 - progreso, 3)));
      contador.textContent = prefijo + valor + sufijo;
      if (progreso < 1) requestAnimationFrame(actualizar);
    };
    requestAnimationFrame(actualizar);
  });
};

if (document.querySelector(".cifras")) animarContadores();

pintarSesion();

if ($("panel-usuario")) {
  const cuenta = sesion();
  const contenedor = $("panel-usuario");

  if (!cuenta) {
    contenedor.innerHTML = `<div class="panel-card"><h2>Inicia sesión</h2><p>Necesitas una cuenta de demostración para acceder al panel.</p><a class="btn" href="formularios.html#login">Ir a inicio de sesión</a></div>`;
  } else if (cuenta.rol === "normal") {
    const favoritas = leer(FAVORITAS_KEY, []);
    const resenas = leer(RESENAS_KEY, {});
    const numeroResenas = Object.values(resenas).flat().filter(r => r.nombre === cuenta.nombre).length;
    contenedor.innerHTML = `<div class="panel-grid"><article class="panel-card"><p class="miembro-cargo">Cuenta vecina</p><h2>${cuenta.nombre}</h2><p>${cuenta.email}</p></article><article class="panel-card"><strong class="panel-numero">${favoritas.length}</strong><p>profesionales favoritas</p><a class="btn" href="catalogo.html?favoritas=1">Ver favoritas</a></article><article class="panel-card"><strong class="panel-numero">${numeroResenas}</strong><p>reseñas publicadas</p><a class="btn sec" href="catalogo.html">Explorar directorio</a></article></div>`;
  } else if (cuenta.rol === "admin") {
    const cuentas = leer(CUENTAS_KEY, []);
    const grupos = ["normal","trabajadora","estudiante","admin"].map(rol => `${rol}: ${cuentas.filter(c => c.rol === rol).length}`).join(" · ");
    contenedor.innerHTML = `<div class="panel-grid"><article class="panel-card panel-ancho"><p class="miembro-cargo">Administración local</p><h2>${cuenta.nombre}</h2><p>${grupos}</p><p>${SERVICIOS.length} perfiles profesionales · ${EVENTOS.length} eventos</p></article><article class="panel-card panel-ancho"><h2>Cuenta de demostración</h2><div class="tabla-cuentas">${cuentas.map(c => `<div><strong>${c.nombre}</strong><span>${c.email}</span><span class="badge-evento">${c.rol}</span></div>`).join("")}</div><button type="button" id="reset-demo" class="btn sec">Restablecer datos locales</button><p id="reset-status" role="status"></p></article></div>`;
    $("reset-demo")?.addEventListener("click", () => {
      [PERFILES_KEY, FOTOS_PERFIL_KEY, PUBLICACIONES_KEY, FAVORITAS_KEY, RESENAS_KEY, BANCO_HORAS_KEY, INTERCAMBIOS_KEY].forEach(key => localStorage.removeItem(key));
      localStorage.removeItem(SESION_KEY);
      $("reset-status").textContent = "Datos locales restablecidos. Recargando...";
      setTimeout(() => location.href = "index.html", 500);
    });
  } else {
    const servicioVinculado = SERVICIOS.find(s => s.id === Number(cuenta.servicioId));
    const gestionados = () => SERVICIOS.filter(s => s.ownerEmail === cuenta.email || s.id === Number(cuenta.servicioId)).sort((a, b) => (a.orden ?? 999999) - (b.orden ?? 999999));
    const persistirServicio = servicio => {
      if (servicio.ownerEmail) {
        const publicaciones = leer(PUBLICACIONES_KEY, []);
        const indice = publicaciones.findIndex(item => item.id === servicio.id);
        if (indice < 0) publicaciones.push(servicio);
        else publicaciones[indice] = servicio;
        guardar(PUBLICACIONES_KEY, publicaciones);
      } else {
        const perfiles = leer(PERFILES_KEY, {});
        perfiles[String(servicio.id)] = {...perfiles[String(servicio.id)], comercial:servicio.comercial, precio:servicio.precio, desc:servicio.desc, area:servicio.area, sub:servicio.sub, modo:servicio.modo, foto:servicio.foto, fotoPerfil:servicio.fotoPerfil, cover:servicio.cover, visible:servicio.visible, orden:servicio.orden};
        guardar(PERFILES_KEY, perfiles);
      }
    };
    const configuracionBanco = leer(BANCO_HORAS_KEY, {});
    contenedor.innerHTML = `<div class="panel-grid"><article class="panel-card panel-ancho"><p class="miembro-cargo">${cuenta.rol === "estudiante" ? "Cuenta estudiantil · Tarifa social" : "Cuenta profesional"}</p><h2>${cuenta.nombre}</h2><p>Gestiona tus publicaciones y la presentación de tu perfil.</p><a id="ver-mi-perfil" class="btn sec" href="perfil.html?id=${servicioVinculado?.id || ""}">Ver mi perfil público</a><label class="banco-horas-toggle"><input id="activar-banco-horas" type="checkbox" ${configuracionBanco[cuenta.email] ? "checked" : ""}> Ofrecer intercambios en el banco de horas</label><p class="panel-ayuda">Al activarlo, otras trabajadoras y estudiantes podrán proponerte intercambios desde tus servicios públicos.</p></article><section class="panel-card panel-ancho"><h2>Fotos de mi perfil</h2><p class="panel-ayuda">Estas imágenes se comparten en todos tus servicios.</p><form id="fotos-perfil-form"><label for="foto-portada">Foto de portada del perfil</label><input id="foto-portada" type="file" accept="image/*"><label for="foto-perfil">Foto de perfil</label><input id="foto-perfil" type="file" accept="image/*"><button class="btn">Guardar fotos del perfil</button><p id="fotos-perfil-status" role="status"></p></form></section><section class="panel-card panel-ancho"><h2 id="formulario-titulo">Publicar un servicio</h2><form id="editar-perfil"><label for="perfil-nombre">Nombre del servicio</label><input id="perfil-nombre" required><label for="perfil-area">Área</label><input id="perfil-area" required><label for="perfil-sub">Especialidad</label><input id="perfil-sub" required><label for="perfil-modo">Modalidad</label><select id="perfil-modo"><option>Servicio</option><option>Cita</option><option>Asesoría</option><option>Presupuesto</option></select><label for="perfil-precio">Precio</label><input id="perfil-precio" required><label for="perfil-desc">Descripción</label><textarea id="perfil-desc" required></textarea><button class="btn" id="guardar-publicacion">Publicar servicio</button><button class="btn sec" id="nuevo-servicio" type="button" hidden>Cancelar edición y crear otro</button><p id="perfil-status" role="status"></p></form></section><section class="panel-card panel-ancho"><h2>Mis servicios</h2><p class="panel-ayuda">Selecciona el nombre de una publicación para modificarla.</p><div id="mis-servicios" class="mis-servicios"></div></section><section id="banco-horas" class="panel-card panel-ancho"><h2>Banco de horas</h2><p class="panel-ayuda">Las propuestas se aceptan o rechazan; el intercambio queda saldado cuando ambas personas confirman las horas realizadas.</p><div id="banco-movimientos" class="banco-movimientos"></div></section></div>`;

    let editando = null;
    const formulario = $("editar-perfil");
    const listaServicios = $("mis-servicios");
    const movimientosBanco = $("banco-movimientos");
    const archivoComoDataUrl = archivo => new Promise((resolve, reject) => {
      if (!archivo) return resolve(null);
      if (archivo.size > 1024 * 1024) return reject(new Error("Cada imagen debe pesar menos de 1 MB."));
      const lector = new FileReader();
      lector.onload = () => resolve(lector.result);
      lector.onerror = () => reject(new Error("No se pudo leer la imagen seleccionada."));
      lector.readAsDataURL(archivo);
    });
    $("fotos-perfil-form").addEventListener("submit", async evento => {
      evento.preventDefault();
      try {
        const fotoPerfil = await archivoComoDataUrl($("foto-perfil").files[0]);
        const cover = await archivoComoDataUrl($("foto-portada").files[0]);
        const fotos = leer(FOTOS_PERFIL_KEY, {});
        fotos[cuenta.email] = {...fotos[cuenta.email], ...(fotoPerfil ? {foto:fotoPerfil} : {}), ...(cover ? {cover} : {})};
        guardar(FOTOS_PERFIL_KEY, fotos);
        $("fotos-perfil-status").textContent = "Fotos de perfil guardadas para todos tus servicios.";
        evento.target.reset();
      } catch (error) {
        $("fotos-perfil-status").textContent = error.message || "No se pudieron guardar las fotos del perfil.";
      }
    });
    const limpiarFormulario = () => {
      editando = null;
      formulario.reset();
      $("formulario-titulo").textContent = "Publicar un servicio";
      $("guardar-publicacion").textContent = "Publicar servicio";
      $("nuevo-servicio").hidden = true;
    };
    const mostrarServicios = () => {
      const lista = gestionados();
      if (lista.length) $("ver-mi-perfil").href = `perfil.html?id=${lista[0].id}`;
      listaServicios.innerHTML = lista.length ? lista.map((servicio, indice) => `<article class="mis-servicios-item"><button type="button" class="servicio-editar" data-editar-servicio="${servicio.id}"><strong>${servicio.comercial || servicio.nombre}</strong><span>${servicio.area} · ${servicio.visible === false ? "Oculto" : "Visible"}</span></button><div class="servicio-controles"><button type="button" class="btn sec" data-visibilidad="${servicio.id}">${servicio.visible === false ? "Hacer visible" : "Ocultar"}</button><button type="button" class="btn sec" data-mover="${servicio.id}" data-direccion="-1" aria-label="Subir servicio" ${indice === 0 ? "disabled" : ""}>↑</button><button type="button" class="btn sec" data-mover="${servicio.id}" data-direccion="1" aria-label="Bajar servicio" ${indice === lista.length - 1 ? "disabled" : ""}>↓</button></div></article>`).join("") : "<p>Aún no has publicado servicios.</p>";
    };
    const mostrarIntercambios = () => {
      const propios = leer(INTERCAMBIOS_KEY, []).filter(intercambio => intercambio.solicitante.email === cuenta.email || intercambio.destinataria.email === cuenta.email);
      movimientosBanco.innerHTML = propios.length ? propios.sort((a, b) => b.fecha.localeCompare(a.fecha)).map(intercambio => {
        const esSolicitante = intercambio.solicitante.email === cuenta.email;
        const contraparte = esSolicitante ? intercambio.destinataria : intercambio.solicitante;
        const entrante = !esSolicitante;
        const yaConfirmo = intercambio.confirmaciones.includes(cuenta.email);
        const estado = {pendiente:"Pendiente de respuesta", aceptada:"Aceptada", rechazada:"Rechazada", saldada:"Intercambio saldado"}[intercambio.estado] || intercambio.estado;
        const acciones = entrante && intercambio.estado === "pendiente"
          ? `<button class="btn" data-intercambio-accion="aceptar" data-intercambio-id="${intercambio.id}">Aceptar</button><button class="btn sec" data-intercambio-accion="rechazar" data-intercambio-id="${intercambio.id}">Rechazar</button>`
          : intercambio.estado === "aceptada" && !yaConfirmo
            ? `<button class="btn" data-intercambio-accion="confirmar" data-intercambio-id="${intercambio.id}">Confirmar horas realizadas</button>`
            : intercambio.estado === "aceptada" ? `<span class="panel-ayuda">Esperando confirmación de la otra persona.</span>` : "";
        const contactoBanco = new URLSearchParams({subject:`Contacto de banco de horas: ${contraparte.nombre}`, body:`Hola, quiero coordinar el intercambio de horas.\n\nCorreo de la otra persona: ${contraparte.email}\nServicio: ${intercambio.servicio}\nHoras acordadas: ${intercambio.horas}\nTrabajo: ${intercambio.detalle}`});
        return `<article class="banco-movimiento"><div><strong>${escaparHtml(intercambio.servicio)} · ${escaparHtml(intercambio.horas)} h</strong><p>${escaparHtml(intercambio.detalle)}</p><p>Con ${escaparHtml(contraparte.nombre)} · <a href="mailto:${CORREO_PRUEBAS}?${contactoBanco.toString()}">${CORREO_PRUEBAS}</a></p><span class="badge-evento">${estado}</span></div><div class="servicio-controles">${acciones}</div></article>`;
      }).join("") : "<p>Aún no tienes propuestas de intercambio.</p>";
    };
    const seleccionarServicio = servicio => {
      editando = servicio.id;
      $("perfil-nombre").value = servicio.comercial || "";
      $("perfil-area").value = servicio.area || "";
      $("perfil-sub").value = servicio.sub || "";
      $("perfil-modo").value = servicio.modo || "Servicio";
      $("perfil-precio").value = servicio.precio || "";
      $("perfil-desc").value = servicio.desc || "";
      $("formulario-titulo").textContent = "Modificar servicio publicado";
      $("guardar-publicacion").textContent = "Guardar cambios";
      $("nuevo-servicio").hidden = false;
      $("perfil-status").textContent = "";
      formulario.scrollIntoView({behavior:"smooth", block:"start"});
    };
    mostrarServicios();
    mostrarIntercambios();
    $("activar-banco-horas").addEventListener("change", evento => {
      const preferencias = leer(BANCO_HORAS_KEY, {});
      preferencias[cuenta.email] = evento.target.checked;
      guardar(BANCO_HORAS_KEY, preferencias);
    });
    movimientosBanco.addEventListener("click", evento => {
      const boton = evento.target.closest("[data-intercambio-accion]");
      if (!boton) return;
      const intercambios = leer(INTERCAMBIOS_KEY, []);
      const intercambio = intercambios.find(item => item.id === Number(boton.dataset.intercambioId));
      if (!intercambio) return;
      if (boton.dataset.intercambioAccion === "aceptar" && intercambio.destinataria.email === cuenta.email && intercambio.estado === "pendiente") intercambio.estado = "aceptada";
      if (boton.dataset.intercambioAccion === "rechazar" && intercambio.destinataria.email === cuenta.email && intercambio.estado === "pendiente") intercambio.estado = "rechazada";
      if (boton.dataset.intercambioAccion === "confirmar" && intercambio.estado === "aceptada" && [intercambio.solicitante.email, intercambio.destinataria.email].includes(cuenta.email)) {
        intercambio.confirmaciones = [...new Set([...intercambio.confirmaciones, cuenta.email])];
        if ([intercambio.solicitante.email, intercambio.destinataria.email].every(email => intercambio.confirmaciones.includes(email))) intercambio.estado = "saldada";
      }
      guardar(INTERCAMBIOS_KEY, intercambios);
      mostrarIntercambios();
    });
    $("nuevo-servicio").addEventListener("click", limpiarFormulario);
    formulario.addEventListener("submit", async evento => {
      evento.preventDefault();
      const servicioExistente = editando === null ? null : SERVICIOS.find(item => item.id === editando);
      const valores = {
        comercial:$("perfil-nombre").value.trim(), area:$("perfil-area").value.trim(), sub:$("perfil-sub").value.trim(),
        modo:$("perfil-modo").value, precio:$("perfil-precio").value.trim(), desc:$("perfil-desc").value.trim()
      };
      try {
        if (servicioExistente) {
          Object.assign(servicioExistente, valores);
          persistirServicio(servicioExistente);
          $("perfil-status").textContent = "Cambios guardados en este servicio.";
        } else {
          let nuevoId = Date.now();
          while (SERVICIOS.some(item => item.id === nuevoId)) nuevoId += 1;
          const servicioNuevo = {id:nuevoId, nombre:cuenta.nombre, ownerEmail:cuenta.email, ...valores, social:cuenta.rol === "estudiante", visible:true, orden:gestionados().length, foto:"Logo.index.jpeg"};
          SERVICIOS.push(servicioNuevo);
          persistirServicio(servicioNuevo);
          limpiarFormulario();
          $("perfil-status").textContent = "Servicio publicado. Puedes crear otro o seleccionarlo en Mis servicios para modificarlo.";
        }
        mostrarServicios();
      } catch (error) {
        $("perfil-status").textContent = error.message || "No se pudo guardar la publicación.";
      }
    });
    listaServicios.addEventListener("click", evento => {
      const editar = evento.target.closest("[data-editar-servicio]");
      const visibilidad = evento.target.closest("[data-visibilidad]");
      const mover = evento.target.closest("[data-mover]");
      if (editar) seleccionarServicio(SERVICIOS.find(item => item.id === Number(editar.dataset.editarServicio)));
      if (visibilidad) {
        const servicio = SERVICIOS.find(item => item.id === Number(visibilidad.dataset.visibilidad));
        servicio.visible = servicio.visible === false;
        persistirServicio(servicio);
        mostrarServicios();
      }
      if (mover) {
        const lista = gestionados();
        const indice = lista.findIndex(item => item.id === Number(mover.dataset.mover));
        const destino = indice + Number(mover.dataset.direccion);
        if (destino >= 0 && destino < lista.length) {
          [lista[indice].orden, lista[destino].orden] = [lista[destino].orden ?? destino, lista[indice].orden ?? indice];
          lista.forEach(persistirServicio);
          mostrarServicios();
        }
      }
    });
  }
}

document.querySelectorAll('a[href^="mailto:"]').forEach(enlace => {
  const separador = enlace.href.includes("?") ? enlace.href.slice(enlace.href.indexOf("?")) : "";
  enlace.href = `mailto:${CORREO_PRUEBAS}${separador}`;
  enlace.textContent = enlace.textContent.replace(/altas@lanvia\.example/gi, CORREO_PRUEBAS);
});

if ($("evento-detalle")) {
  const evento = EVENTOS.find(e => e.id === params.get("id"));
  $("evento-detalle").innerHTML = evento
    ? `<div class="evento-detalle-imagen"><img src="${evento.foto}" alt="${evento.titulo}"></div>
       <div class="evento-detalle-contenido">
         <a class="evento-volver" href="eventos.html">← Volver a todos los eventos</a>
         <p class="evento-fecha">${evento.fecha}</p><span class="badge-evento">${evento.tipo}</span>
         <h1>${evento.titulo}</h1>
         <dl class="evento-ficha">
           <div><dt>Fecha</dt><dd>${evento.fecha}</dd></div>
           <div><dt>Horario</dt><dd>${evento.horario}</dd></div>
           <div><dt>Lugar</dt><dd>${evento.lugar}</dd></div>
           <div><dt>Dirigido a</dt><dd>${evento.destinatarios}</dd></div>
         </dl>
         <h2>Descripción</h2><p>${evento.descripcion}</p>
         <div class="perfil-acciones"><a class="btn" href="formularios.html#solicitud">Solicitar información</a></div>
       </div>`
    : `<div class="sin-resultados"><h1>Evento no encontrado</h1><p><a class="btn" href="eventos.html">Ver todos los eventos</a></p></div>`;
  if (evento) document.title = evento.titulo + " | LANVÍA";
}
