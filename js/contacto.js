/* ====================================================
   js/contacto.js
   Vanguardia Moda S.A.C. - Taller de Programacion Web - Grupo 07
   CONTACTO
   Validacion del formulario de contacto.
   Se carga en: contacto.html
==================================================== */

/* ---------------------------------------------------
   9. VALIDACION FORMULARIO DE CONTACTO / OUTLET
   Ejemplo de funcion, if-else y operadores logicos
--------------------------------------------------- */
function validarFormularioContacto(evento) {
    var nombre = document.getElementById("nombre").value;
    var correo = document.getElementById("correo").value;
    var telefono = document.getElementById("telefono").value;

    if (nombre.trim().length < 3 || correo.indexOf("@") === -1) {
        alert("Revisa tu nombre y correo, parecen incompletos.");
        evento.preventDefault();
        return false;
    }

    if (telefono.length !== 9) {
        alert("El telefono debe tener 9 digitos.");
        evento.preventDefault();
        return false;
    }

    var deseaEnviar = confirm("Deseas enviar tu consulta a Vanguardia Moda?");

    if (deseaEnviar === false) {
        evento.preventDefault();
        return false;
    }

    alert("Gracias " + nombre + ", pronto te contactaremos.");
    evento.preventDefault();
    return true;
}
