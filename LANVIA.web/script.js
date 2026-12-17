"use strict";
// Datos ficticios de ejemplo
const SERVICIOS = [
  {id:1,nombre:"Fontanería Ane",area:"Fontanería",sub:"Reparaciones",modo:"Presupuesto",social:false,precio:"35 €/h",desc:"Averías, grifería y pequeñas reformas."},
  {id:2,nombre:"Leire Psicología",area:"Psicología",sub:"Terapia individual",modo:"Cita",social:false,precio:"45 €/h",desc:"Psicóloga colegiada. Ansiedad y duelo."},
  {id:3,nombre:"Nerea, apoyo escolar",area:"Educación",sub:"Primaria y ESO",modo:"Mentoría",social:true,precio:"8 €/h",desc:"Estudiante de Magisterio. Busca prácticas."},
  {id:4,nombre:"Cuidados Itziar",area:"Cuidados",sub:"Mayores",modo:"Presupuesto",social:false,precio:"14 €/h",desc:"Acompañamiento a personas mayores."}
];
const PRUEBA = {email:"amaia@lanvia.example", pass:"Lanvia2026", nombre:"Amaia"};
const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);

// Se puede probar desde la consola: Login("correo","clave")
function Login(email, pass) {
  const ok = email === PRUEBA.email && pass === PRUEBA.pass;
  if (ok) sessionStorage.setItem("usuaria", PRUEBA.nombre);
  return ok;
}

function pintarSesion() {
  const nombre = sessionStorage.getItem("usuaria");
  $("sin-sesion").hidden = !!nombre;
  $("con-sesion").hidden = !nombre;
  $("saludo").textContent = nombre ? "Hola, " + nombre : "";
  if ($("f-alta")) {
    $("f-login").hidden = !!nombre;
    $("f-alta").hidden = !nombre;
    $("aviso-alta").hidden = !!nombre;
  }
}

$("salir").addEventListener("click", () => {
  sessionStorage.removeItem("usuaria");
  if (location.pathname.endsWith("formularios.html")) location.href = "index.html";
  else pintarSesion();
});

const etiqueta = (s) => `<span class="etiqueta${s.social ? " social" : ""}">${s.social ? "Estudiante · Tarifa social" : "Profesional verificada"}</span>`;
const ficha = (s) => `<article class="card">
  <div class="cover"></div><span class="avatar" aria-hidden="true">${s.nombre[0]}</span>
  <div class="card-header">${etiqueta(s)}</div>
  <div class="card-body"><h3><a href="perfil.html?id=${s.id}">${s.nombre}</a></h3><p>${s.area} · ${s.sub}</p><p>${s.desc}</p></div>
  <div class="card-pie"><strong>${s.precio}</strong><a class="btn" href="formularios.html?servicio=${s.id}#solicitud">Solicitar información</a></div>
</article>`;

if ($("destacadas")) $("destacadas").innerHTML = SERVICIOS.slice(0,3).map(ficha).join("");

if ($("fichas")) {
  $("area").value = params.get("area") || "";
  $("modo").value = params.get("modo") || "";
  const filtrar = () => {
    const t = $("texto").value.toLowerCase(), a = $("area").value, m = $("modo").value;
    const lista = SERVICIOS.filter(s =>
      (!a || s.area === a) &&
      (!m || (m === "social" ? s.social : m === "pro" ? !s.social : s.modo === m)) &&
      (s.nombre + " " + s.desc).toLowerCase().includes(t));
    $("fichas").innerHTML = lista.map(ficha).join("");
    $("total").textContent = lista.length ? lista.length + " resultado(s)" : "No hay resultados. Prueba a quitar algún filtro.";
  };
  ["texto","area","modo"].forEach(id => $(id).addEventListener("input", filtrar));
  filtrar();
}

if ($("perfil")) {
  const s = SERVICIOS.find(x => x.id === Number(params.get("id"))) || SERVICIOS[0];
  $("perfil").innerHTML = `<div class="card">
    <div class="cover"></div><span class="avatar" aria-hidden="true">${s.nombre[0]}</span>
    <div class="card-header">${etiqueta(s)}</div>
    <div class="card-body"><h1>${s.nombre}</h1><p>${s.area} · ${s.sub}</p>
      <h2>Presentación y servicios</h2><p>${s.desc} Precio: ${s.precio}.</p>
      <h2>Contactar</h2><p><a href="tel:+34600000000">600 000 000</a> · <a href="mailto:contacto@lanvia.example">Enviar correo</a></p>
      <p><a class="btn" href="formularios.html?servicio=${s.id}#solicitud">Pedir cita</a></p>
      <h2>Blog y zona</h2><p>Aún no hay publicaciones. Trabaja en Otxarkoaga-Txurdinaga.</p>
      <h2>Redes sociales</h2><p><a href="#">Instagram</a> · <a href="#">LinkedIn</a></p></div></div>`;
}

if ($("f-registro")) {
  SERVICIOS.forEach(s => $("s-servicio").add(new Option(s.nombre, s.id)));
  $("s-servicio").value = params.get("servicio") || "";

  $("f-registro").addEventListener("submit", (e) => {
    e.preventDefault();
    $("ok-registro").textContent = "Registro completado. ¡Bienvenida, " + $("r-nombre").value + "!";
    e.target.reset();
  });

  $("f-login").addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = Login($("l-email").value, $("l-pass").value);
    $("error-login").textContent = ok ? "" : "Correo o contraseña incorrectos.";
    if (ok) { e.target.reset(); pintarSesion(); }
  });

  $("f-alta").addEventListener("submit", (e) => {
    e.preventDefault();
    const titulo = document.createElement("h3");
    titulo.textContent = "Vista previa: " + $("a-nombre").value;
    const datos = document.createElement("p");
    datos.textContent = `${$("a-area").value} · ${$("a-precio").value} €/h. ${$("a-desc").value} Cita: ${$("a-fecha").value.replace("T"," a las ")}`;
    $("vista").replaceChildren(titulo, datos);
  });

  $("f-solicitud").addEventListener("submit", (e) => {
    e.preventDefault();
    const servicio = $("s-servicio").selectedOptions[0].text;
    const cuerpo = `${$("s-msg").value}\n\nNombre: ${$("s-nombre").value}\nCorreo: ${$("s-email").value}\nFecha preferida: ${$("s-fecha").value || "sin indicar"}`;
    const url = `mailto:contacto@lanvia.example?subject=${encodeURIComponent("Solicitud lanvía - " + servicio)}&body=${encodeURIComponent(cuerpo)}`;
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.textContent = "Abrir el correo para " + servicio;
    $("ok-solicitud").replaceChildren(enlace);
    location.href = url;
  });
}

pintarSesion();
