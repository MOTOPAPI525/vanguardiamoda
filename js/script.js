/* ====================================================
   js/script.js
   Vanguardia Moda S.A.C. - Taller de Programacion Web - Grupo 07
   FUNCIONES GENERALES (todas las paginas)
   Menu responsivo, boton flotante de ayuda y ayudas generales (formatearPrecio,
   mostrarMensaje, formatearFecha, crearElemento). Lo cargan todas las paginas.
   Se carga en: todas las paginas
==================================================== */

/* ---------------------------------------------------
   1. MENU RESPONSIVO (hamburguesa)
   Se usa en todas las paginas del sitio
--------------------------------------------------- */
function iniciarMenu() {
    var btn = document.getElementById("btnMenu");
    var links = document.getElementById("menuLinks");

    if (btn && links) {
        btn.addEventListener("click", function () {
            links.classList.toggle("mostrar");
        });
    }
}


/* ---------------------------------------------------
   2. BOTON FLOTANTE DE AYUDA
   Aparece cuando el usuario baja un poco la pagina
   (usa propiedades de la ventana del navegador)
--------------------------------------------------- */
function iniciarBotonFlotante() {
    var boton = document.getElementById("btnAyudaFlotante");
    if (!boton) {
        return;
    }

    window.addEventListener("scroll", function () {
        var scrollActual = window.scrollY || document.documentElement.scrollTop;

        if (scrollActual > 200) {
            boton.classList.add("visible");
        } else {
            boton.classList.remove("visible");
        }
    });
}


/* ---------------------------------------------------
   3. AYUDAS GENERALES (usadas por carrito, catalogos y administracion)
--------------------------------------------------- */

// Da formato de soles: 135 -> "S/. 135.00"
function formatearPrecio(numero) {
    return "S/. " + Number(numero).toFixed(2);
}

// Muestra un mensaje dentro de un elemento (verde si va bien, rojo si es un error)
function mostrarMensaje(idElemento, texto, esError) {
    const elemento = document.getElementById(idElemento);
    if (!elemento) {
        return;
    }
    elemento.textContent = texto;
    elemento.classList.toggle("error", esError === true);
    elemento.classList.toggle("exito", esError === false && texto !== "");
}

// Convierte una fecha guardada (texto ISO) en fecha y hora legibles
function formatearFecha(textoIso) {
    return new Date(textoIso).toLocaleString("es-PE");
}


// Crea un elemento HTML con texto (textContent evita insertar HTML escrito por el usuario)
function crearElemento(etiqueta, texto, clase) {
    const elemento = document.createElement(etiqueta);
    elemento.textContent = texto;
    if (clase) {
        elemento.className = clase;
    }
    return elemento;
}

/* ---------------------------------------------------
   INICIO: se ejecuta cuando el HTML ya cargo
--------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
    iniciarMenu();
    iniciarBotonFlotante();
});
