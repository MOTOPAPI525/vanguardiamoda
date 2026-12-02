/* ====================================================
   js/blog.js
   Vanguardia Moda S.A.C. - Taller de Programacion Web - Grupo 07
   BLOG
   Boton 'Leer mas' de los articulos.
   Se carga en: blog.html
==================================================== */

/* ---------------------------------------------------
   12. BLOG - BOTON "LEER MAS"
   Ejemplo de FOREACH y manejo simple del DOM
--------------------------------------------------- */
function iniciarBotonesLeerMas() {
    var botones = document.querySelectorAll(".btn-leer-mas");

    botones.forEach(function (boton) {
        boton.addEventListener("click", function () {
            var articulo = boton.closest(".blog-articulo");
            var textoExtra = articulo.querySelector(".blog-texto-extra");

            textoExtra.classList.toggle("mostrar");

            if (textoExtra.classList.contains("mostrar")) {
                boton.innerHTML = "Leer menos";
            } else {
                boton.innerHTML = "Leer mas";
            }
        });
    });
}


/* ---------------------------------------------------
   INICIO: se ejecuta cuando el HTML ya cargo
--------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
    iniciarBotonesLeerMas();
});
