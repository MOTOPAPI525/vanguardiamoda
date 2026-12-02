/* ====================================================
   js/inicio.js
   Vanguardia Moda S.A.C. - Taller de Programacion Web - Grupo 07
   PAGINA DE INICIO
   Ventana flotante de bienvenida, saludo con prompt/confirm/alert, buscador por categoria y audio de bienvenida.
   Se carga en: index.html
==================================================== */

/* ---------------------------------------------------
   3. VENTANA FLOTANTE (MODAL) DE BIENVENIDA
   Solo aparece en la pagina de Inicio
--------------------------------------------------- */
function iniciarModalBienvenida() {
    var fondo = document.getElementById("fondoModal");
    var btnCerrar = document.getElementById("cerrarModal");

    if (!fondo) {
        return;
    }

    setTimeout(function () {
        fondo.classList.add("activo");
    }, 1500);

    function cerrar() {
        fondo.classList.remove("activo");
    }

    if (btnCerrar) {
        btnCerrar.addEventListener("click", cerrar);
    }

    fondo.addEventListener("click", function (evento) {
        if (evento.target === fondo) {
            cerrar();
        }
    });
}


/* ---------------------------------------------------
   4. SALUDO AL CLIENTE
   Ejemplo de uso de prompt, confirm y alert
--------------------------------------------------- */
function saludarCliente() {
    var nombreCliente = prompt("Hola! Antes de continuar, dinos tu nombre:");

    if (nombreCliente === null || nombreCliente.trim() === "") {
        alert("No ingresaste tu nombre, pero igual eres bienvenido a Vanguardia Moda.");
        return;
    }

    var quiereOfertas = confirm("Mucho gusto " + nombreCliente + ". Deseas ver nuestras ofertas de Outlet?");

    if (quiereOfertas === true) {
        alert("Te llevaremos a la zona de Outlet, " + nombreCliente + ".");
        window.location.href = "outlet.html";
    } else {
        alert("Perfecto " + nombreCliente + ", sigue viendo el catalogo con calma.");
    }
}


/* ---------------------------------------------------
   5. BUSCADOR RAPIDO POR CATEGORIA
   Ejemplo de estructura SWITCH - CASE
--------------------------------------------------- */
function buscarCategoria() {
    var categoria = document.getElementById("selectorCategoria").value;
    var pagina = "";

    switch (categoria) {
        case "caballero":
            pagina = "caballero.html";
            break;
        case "dama":
            pagina = "dama.html";
            break;
        case "disfraces":
            pagina = "disfraces.html";
            break;
        case "accesorios":
            pagina = "accesorios.html";
            break;
        case "outlet":
            pagina = "outlet.html";
            break;
        default:
            alert("Por favor selecciona una categoria valida.");
            return;
    }

    window.location.href = pagina;
}


/* ---------------------------------------------------
   6. PRECIOS DESTACADOS DESDE EL CATALOGO
   Los precios de los productos destacados se leen de los productos
   guardados, para que coincidan siempre con el catalogo.
--------------------------------------------------- */
function mostrarPreciosDestacados() {
    const etiquetas = document.querySelectorAll("[data-precio-codigo]");

    etiquetas.forEach(function (etiqueta) {
        const producto = buscarProductoPorCodigo(etiqueta.getAttribute("data-precio-codigo"));
        if (producto !== null) {
            etiqueta.textContent = formatearPrecio(producto.precio);
        }
    });
}


/* ---------------------------------------------------
   AUDIO DE BIENVENIDA EN INDEX 
--------------------------------------------------- */
function toggleAudioBienvenida() {
    var audio = document.getElementById("audioBienvenida");
    var boton = document.getElementById("btnAudioBienvenida");

    if (!audio || !boton) {
        return;
    }

    if (audio.paused) {
        audio.play();
        boton.innerHTML = "&#9208; Pausar audio";
    } else {
        audio.pause();
        audio.currentTime = 0;
        boton.innerHTML = "&#128266; Audio de bienvenida";
    }

    audio.onended = function () {
        boton.innerHTML = "&#128266; Audio de bienvenida";
    };
}


/* ---------------------------------------------------
   INICIO: se ejecuta cuando el HTML ya cargo
--------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
    iniciarModalBienvenida();
    mostrarPreciosDestacados();
});
