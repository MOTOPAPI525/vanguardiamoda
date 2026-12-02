/* ====================================================
   js/promociones.js
   Vanguardia Moda S.A.C. - Taller de Programacion Web - Grupo 07
   PROMOCIONES
   Contador de oferta, generador de cupon y ofertas relampago.
   Se carga en: promociones.html
==================================================== */

/* ---------------------------------------------------
   13. CONTADOR DE OFERTA (promociones.html)
   Ejemplo de operadores aritmeticos y setInterval
--------------------------------------------------- */
function iniciarContadorOferta() {
    var elementoTiempo = document.getElementById("tiempo-restante");
    if (!elementoTiempo) {
        return;
    }

    /* la oferta termina 3 dias despues de cargar la pagina */
    var ahora = new Date();
    var finOferta = new Date(ahora.getTime() + (3 * 24 * 60 * 60 * 1000));

    setInterval(function () {
        var actual = new Date();
        var diferenciaMilisegundos = finOferta.getTime() - actual.getTime();

        if (diferenciaMilisegundos <= 0) {
            elementoTiempo.innerHTML = "La oferta ha finalizado";
            return;
        }

        var dias = Math.floor(diferenciaMilisegundos / (1000 * 60 * 60 * 24));
        var horas = Math.floor((diferenciaMilisegundos / (1000 * 60 * 60)) % 24);
        var minutos = Math.floor((diferenciaMilisegundos / (1000 * 60)) % 60);
        var segundos = Math.floor((diferenciaMilisegundos / 1000) % 60);

        elementoTiempo.innerHTML = dias + "d " + horas + "h " + minutos + "m " + segundos + "s";
    }, 1000);
}


/* ---------------------------------------------------
   14. GENERADOR DE CUPON DE DESCUENTO
   Ejemplo de estructura repetitiva WHILE
--------------------------------------------------- */
function generarCupon() {
    var letras = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789";
    var codigo = "";
    var longitudDeseada = 8;

    while (codigo.length < longitudDeseada) {
        var posicionAleatoria = Math.floor(Math.random() * letras.length);
        codigo = codigo + letras.charAt(posicionAleatoria);
    }

    document.getElementById("codigo-cupon").innerHTML = "VANGUARDIA-" + codigo;

    var sonido = document.getElementById("sonidoNotificacion");
    if (sonido) {
        sonido.currentTime = 0;
        sonido.play().catch(function () {
            /* algunos navegadores bloquean el audio automatico, no pasa nada */
        });
    }
}


/* ---------------------------------------------------
   15. OFERTAS RELAMPAGO
   Ejemplo de arreglo + forEach generando elementos del DOM
--------------------------------------------------- */
function mostrarOfertasFlash() {
    var contenedor = document.getElementById("ofertasFlash");
    if (!contenedor) {
        return;
    }

    var ofertas = [
        { producto: "Zapato Oxford",        descuento: 20 },
        { producto: "Tacon Elegante",       descuento: 15 },
        { producto: "Disfraz Superheroe",   descuento: 25 },
        { producto: "Accesorios",  descuento: 10 }
    ];

    ofertas.forEach(function (oferta) {
        var tarjeta = document.createElement("div");
        tarjeta.className = "oferta-flash-item";
        tarjeta.innerHTML =
            "<p>" + oferta.producto + "</p><p class='descuento'>-" + oferta.descuento + "%</p>";
        contenedor.appendChild(tarjeta);
    });
}


/* ---------------------------------------------------
   INICIO: se ejecuta cuando el HTML ya cargo
--------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
    iniciarContadorOferta();
    mostrarOfertasFlash();
});
