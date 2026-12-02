/* ====================================================
   js/nosotros.js
   Vanguardia Moda S.A.C. - Taller de Programacion Web - Grupo 07
   NOSOTROS Y POSTULACIONES
   Datos del navegador, lista de puestos y validacion de postulacion.
   Se carga en: nosotros.html (incluye la seccion Trabaja con nosotros)
==================================================== */

/* ---------------------------------------------------
   16. TRABAJA CON NOSOTROS
   Ejemplo de arreglo unidimensional + bucle FOR
   y estructura de decision anidada
--------------------------------------------------- */
function mostrarPuestosDisponibles() {
    var puestos = ["Vendedor(a) de Tienda", "Cajero(a)", "Community Manager", "Encargado(a) de Almacen"];
    var lista = document.getElementById("listaPuestos");

    if (!lista) {
        return;
    }

    var htmlLista = "";

    for (var i = 0; i < puestos.length; i++) {
        htmlLista += "<li>" + puestos[i] + "</li>";
    }

    lista.innerHTML = htmlLista;
}

function validarPostulacion(evento) {
    var nombre = document.getElementById("nombrePostulante").value;
    var experiencia = Number(document.getElementById("experienciaAnios").value);

    if (nombre.trim() === "") {
        alert("Ingresa tu nombre completo.");
        evento.preventDefault();
        return false;
    }

    if (isNaN(experiencia) || experiencia < 0) {
        alert("Ingresa un numero valido de años de experiencia.");
        evento.preventDefault();
        return false;
    } else {
        if (experiencia === 0) {
            alert("No hay problema, valoramos las ganas de aprender.");
        } else if (experiencia > 0 && experiencia < 2) {
            alert("Buena experiencia inicial, gracias por postular.");
        } else {
            alert("Excelente experiencia, tu postulacion sera revisada con prioridad.");
        }
    }

    evento.preventDefault();
    return true;
}


/* ---------------------------------------------------
   18. DATOS DEL NAVEGADOR (nosotros.html)
   Ejemplo de uso de PROPIEDADES DE NAVEGACION (objeto navigator)
--------------------------------------------------- */
function mostrarDatosNavegador() {
    var espacio = document.getElementById("datosNavegador");
    if (!espacio) {
        return;
    }

    var hoy = new Date();
    var fechaTexto = hoy.getDate() + "/" + (hoy.getMonth() + 1) + "/" + hoy.getFullYear();

    espacio.innerHTML =
        "Hoy es " + fechaTexto + ". Estas navegando con idioma: " + navigator.language +
        " sobre la plataforma: " + navigator.platform;
}


/* ---------------------------------------------------
   INICIO: se ejecuta cuando el HTML ya cargo
--------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
    mostrarPuestosDisponibles();
    mostrarDatosNavegador();
});
