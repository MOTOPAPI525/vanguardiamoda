/* ====================================================
   js/carrito-pagina.js
   Vanguardia Moda S.A.C. - Taller de Programacion Web - Grupo 07
   PAGINA DEL CARRITO (carrito.html)
   Dibuja la tabla del carrito, el resumen (subtotal, descuento,
   total), el cupon y el formulario para confirmar el pedido.
   Los calculos y los datos vienen de carrito.js y almacen.js.
   Se carga en: carrito.html
==================================================== */

/* ---------------------------------------------------
   1. TABLA DEL CARRITO Y RESUMEN
--------------------------------------------------- */

// Crea una fila <tr> de la tabla para una linea del carrito
function crearFilaCarrito(item) {
    const fila = document.createElement("tr");
    const producto = item.producto;

    // Imagen
    const celdaImagen = document.createElement("td");
    if (producto.imagen !== "") {
        const imagen = document.createElement("img");
        imagen.src = producto.imagen;
        imagen.alt = producto.nombre;
        imagen.className = "producto-mini";
        celdaImagen.appendChild(imagen);
    }
    fila.appendChild(celdaImagen);

    // Codigo, nombre, talla, color y precio (textContent evita insertar HTML)
    const textos = [
        producto.codigo,
        producto.nombre,
        item.linea.talla === "" ? "-" : item.linea.talla,
        item.linea.color === "" ? "-" : item.linea.color,
        formatearPrecio(producto.precio)
    ];
    for (let i = 0; i < textos.length; i++) {
        const celda = document.createElement("td");
        celda.textContent = textos[i];
        fila.appendChild(celda);
    }

    // Cantidad editable
    const celdaCantidad = document.createElement("td");
    const entrada = document.createElement("input");
    entrada.type = "number";
    entrada.min = 1;
    entrada.max = producto.cantidad;
    entrada.value = item.linea.cantidad;
    entrada.className = "input-cantidad";
    entrada.addEventListener("change", function () {
        const resultado = cambiarCantidadCarrito(item.indice, entrada.value);
        mostrarMensaje("mensajeCarrito", resultado.mensaje, !resultado.ok);
        mostrarCarrito();
    });
    celdaCantidad.appendChild(entrada);
    fila.appendChild(celdaCantidad);

    // Importe de la linea
    const celdaImporte = document.createElement("td");
    celdaImporte.textContent = formatearPrecio(item.importe);
    fila.appendChild(celdaImporte);

    // Boton quitar
    const celdaQuitar = document.createElement("td");
    const botonQuitar = document.createElement("button");
    botonQuitar.type = "button";
    botonQuitar.textContent = "Quitar";
    botonQuitar.className = "boton-tabla boton-peligro";
    botonQuitar.addEventListener("click", function () {
        quitarDelCarrito(item.indice);
        mostrarMensaje("mensajeCarrito", producto.nombre + " fue quitado del carrito.", false);
        mostrarCarrito();
    });
    celdaQuitar.appendChild(botonQuitar);
    fila.appendChild(celdaQuitar);

    return fila;
}

// Dibuja todo el carrito (tabla + resumen) segun lo guardado
function mostrarCarrito() {
    const resumen = calcularResumen();
    const cuerpo = document.getElementById("cuerpoCarrito");
    const vacio = resumen.detalle.length === 0;

    cuerpo.textContent = "";
    document.getElementById("carritoVacio").hidden = !vacio;
    document.getElementById("bloqueCarrito").hidden = vacio;

    for (let i = 0; i < resumen.detalle.length; i++) {
        cuerpo.appendChild(crearFilaCarrito(resumen.detalle[i]));
    }

    mostrarResumenCompra(resumen);
    actualizarContadorCarrito();
}

// Muestra subtotal, descuento y total final
function mostrarResumenCompra(resumen) {
    document.getElementById("resSubtotal").textContent = formatearPrecio(resumen.subtotal);
    document.getElementById("resDescuento").textContent = "- " + formatearPrecio(resumen.descuento);
    document.getElementById("resTotal").textContent = formatearPrecio(resumen.total);

    const estado = document.getElementById("estadoCupon");
    if (resumen.cupon === "") {
        estado.textContent = "Sin cupón aplicado";
    } else {
        estado.textContent = "Cupón " + resumen.cupon + " aplicado: " + DESCUENTO_CUPON + "% de descuento";
    }
}


/* ---------------------------------------------------
   2. CUPON Y VACIAR
--------------------------------------------------- */
function aplicarCuponCarrito() {
    const entrada = document.getElementById("inputCuponCarrito");
    const resultado = aplicarCupon(entrada.value);

    mostrarMensaje("mensajeCupon", resultado.mensaje, !resultado.ok);
    if (resultado.ok) {
        entrada.value = "";
    }
    mostrarCarrito();
}

function vaciarCarritoPagina() {
    if (confirm("Deseas vaciar el carrito?")) {
        vaciarCarrito();
        mostrarMensaje("mensajeCarrito", "", false);
        mostrarMensaje("mensajeCupon", "", false);
        mostrarCarrito();
    }
}


/* ---------------------------------------------------
   3. CONFIRMAR EL PEDIDO
--------------------------------------------------- */

// Llena la lista de clientes ya registrados para elegirlos rapido
function llenarClientesExistentes() {
    const selector = document.getElementById("selectClienteExistente");
    const clientes = cargarClientes();

    for (let i = 0; i < clientes.length; i++) {
        const opcion = document.createElement("option");
        opcion.value = clientes[i].id;
        opcion.textContent = clientes[i].resumen();
        selector.appendChild(opcion);
    }

    selector.addEventListener("change", function () {
        const elegido = clientes.find(function (c) {
            return c.id === selector.value;
        });
        document.getElementById("compraNombre").value = elegido ? elegido.nombre : "";
        document.getElementById("compraCorreo").value = elegido ? elegido.correo : "";
        document.getElementById("compraTelefono").value = elegido ? elegido.telefono : "";
    });
}

// Revisa que hoy todavia haya stock para todo lo que hay en el carrito
function hayStockSuficiente(resumen) {
    const carrito = cargarCarrito();
    for (let i = 0; i < resumen.detalle.length; i++) {
        const producto = resumen.detalle[i].producto;
        if (unidadesEnCarrito(carrito, producto.codigo, -1) > producto.cantidad) {
            return false;
        }
    }
    return true;
}

function confirmarCompra() {
    const resumen = calcularResumen();
    const nombre = document.getElementById("compraNombre").value.trim();
    const correo = document.getElementById("compraCorreo").value.trim();
    const telefono = document.getElementById("compraTelefono").value.trim();

    if (resumen.detalle.length === 0) {
        mostrarMensaje("mensajeCompra", "Tu carrito está vacío.", true);
        return;
    }
    if (nombre.length < 3) {
        mostrarMensaje("mensajeCompra", "Ingresa tu nombre completo (mínimo 3 letras).", true);
        return;
    }
    if (correo.indexOf("@") === -1 || correo.indexOf(".") === -1) {
        mostrarMensaje("mensajeCompra", "Ingresa un correo válido.", true);
        return;
    }
    if (telefono.length !== 9 || isNaN(Number(telefono))) {
        mostrarMensaje("mensajeCompra", "El teléfono debe tener 9 dígitos.", true);
        return;
    }
    if (!hayStockSuficiente(resumen)) {
        mostrarMensaje("mensajeCompra", "El stock cambió: revisa las cantidades de tu carrito.", true);
        mostrarCarrito();
        return;
    }

    const deseaConfirmar = confirm("Deseas confirmar tu pedido por " + formatearPrecio(resumen.total) + "?");
    if (!deseaConfirmar) {
        return;
    }

    const pedido = crearPedidoDesdeCarrito(nombre, correo, telefono);
    mostrarConfirmacionPedido(pedido);
}

// Reemplaza el carrito por el mensaje de pedido registrado
function mostrarConfirmacionPedido(pedido) {
    document.getElementById("bloqueCarrito").hidden = true;
    document.getElementById("carritoVacio").hidden = true;
    document.getElementById("confirmacionPedido").hidden = false;
    document.getElementById("codigoPedidoConfirmado").textContent = pedido.codigo;
    document.getElementById("totalPedidoConfirmado").textContent = formatearPrecio(pedido.total);
    actualizarContadorCarrito();
}


/* ---------------------------------------------------
   INICIO: se ejecuta cuando el HTML ya cargo
--------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
    mostrarCarrito();
    llenarClientesExistentes();
    document.getElementById("btnAplicarCupon").addEventListener("click", aplicarCuponCarrito);
    document.getElementById("btnVaciarCarrito").addEventListener("click", vaciarCarritoPagina);
    document.getElementById("btnConfirmarPedido").addEventListener("click", confirmarCompra);
});
