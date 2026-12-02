/* ====================================================
   js/atencion-cliente.js
   Vanguardia Moda S.A.C. - Taller de Programacion Web - Grupo 07
   ATENCION AL CLIENTE
   Calculadora de tallas, preguntas frecuentes (acordeon), verificador de cambios y libro de reclamaciones.
   Se carga en: atencion_cliente.html (tallas, preguntas frecuentes, cambios y reclamos)
==================================================== */

/* ---------------------------------------------------
   6. CALCULADORA DE TALLAS (tallas.html)
   Ejemplo de tipos de datos, operadores aritmeticos
   y estructuras de decision (if - else if - else)
--------------------------------------------------- */
function calcularTalla() {
    var tallaPeru = document.getElementById("inputTallaPeru").value;
    var tallaNumero = Number(tallaPeru);
    var resultadoDiv = document.getElementById("resultado-talla");

    if (tallaPeru === "" || isNaN(tallaNumero)) {
        resultadoDiv.innerHTML = "Ingresa un numero de talla valido.";
        return;
    }

    if (tallaNumero < 34 || tallaNumero > 46) {
        resultadoDiv.innerHTML = "Esa talla esta fuera de nuestro rango disponible (34 a 46).";
        return;
    }

    /* formula aproximada usando operadores aritmeticos */
    var tallaEU = tallaNumero + 1;
    var tallaUS;

    if (tallaNumero <= 37) {
        tallaUS = tallaNumero - 30;
    } else if (tallaNumero > 37 && tallaNumero <= 41) {
        tallaUS = tallaNumero - 31;
    } else {
        tallaUS = tallaNumero - 32;
    }

    resultadoDiv.innerHTML =
        "Talla Peru " + tallaNumero + " equivale a EUR " + tallaEU + " y US " + tallaUS;
}


/* ---------------------------------------------------
   10. VALIDACION DEL LIBRO DE RECLAMACIONES
   Ejemplo de switch-case
--------------------------------------------------- */
function validarFormularioReclamo(evento) {
    var tipo = document.getElementById("tipo").value;
    var detalle = document.getElementById("detalle").value;
    var mensajeFinal = "";

    if (detalle.trim().length < 10) {
        alert("Por favor describe con un poco mas de detalle lo sucedido.");
        evento.preventDefault();
        return false;
    }

    switch (tipo) {
        case "reclamo":
            mensajeFinal = "Tu reclamo fue registrado. Te responderemos en un plazo maximo de 15 dias.";
            break;
        case "queja":
            mensajeFinal = "Tu queja fue registrada. Gracias por ayudarnos a mejorar.";
            break;
        default:
            alert("Selecciona si es un reclamo o una queja.");
            evento.preventDefault();
            return false;
    }

    alert(mensajeFinal);
    evento.preventDefault();
    return true;
}


/* ---------------------------------------------------
   11. PREGUNTAS FRECUENTES (acordeon)
   Ejemplo de FOREACH y propiedades de navegacion del DOM
--------------------------------------------------- */
function iniciarAcordeonFAQ() {
    var preguntas = document.querySelectorAll(".pregunta");

    preguntas.forEach(function (pregunta) {
        pregunta.addEventListener("click", function () {
            var respuesta = pregunta.nextElementSibling;

            pregunta.classList.toggle("abierta");
            respuesta.classList.toggle("abierta");
        });
    });
}


/* ---------------------------------------------------
   17. VERIFICADOR DE CAMBIOS Y DEVOLUCIONES
   Ejemplo de operadores aritmeticos, logicos
   y estructuras de decision anidadas
--------------------------------------------------- */
function verificarPlazoDevolucion() {
    var fechaCompraTexto = document.getElementById("fechaCompra").value;
    var resultado = document.getElementById("resultado-devolucion");

    if (fechaCompraTexto === "") {
        resultado.innerHTML = "Selecciona la fecha de tu compra.";
        resultado.className = "no";
        return;
    }

    var fechaCompra = new Date(fechaCompraTexto);
    var hoy = new Date();

    var milisegundosPorDia = 1000 * 60 * 60 * 24;
    var diasTranscurridos = Math.floor((hoy.getTime() - fechaCompra.getTime()) / milisegundosPorDia);

    if (diasTranscurridos < 0) {
        resultado.innerHTML = "Esa fecha todavia no ha ocurrido.";
        resultado.className = "no";
        return;
    }

    if (diasTranscurridos <= 7) {
        resultado.innerHTML = "Han pasado " + diasTranscurridos + " dia(s): puedes pedir cambio o devolucion del dinero.";
        resultado.className = "ok";
    } else if (diasTranscurridos > 7 && diasTranscurridos <= 30) {
        resultado.innerHTML = "Han pasado " + diasTranscurridos + " dia(s): solo puedes solicitar un cambio por otra talla o modelo.";
        resultado.className = "ok";
    } else {
        resultado.innerHTML = "Han pasado " + diasTranscurridos + " dia(s): el plazo para cambios y devoluciones ya vencio.";
        resultado.className = "no";
    }
}


/* ---------------------------------------------------
   INICIO: se ejecuta cuando el HTML ya cargo
--------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
    iniciarAcordeonFAQ();
});
