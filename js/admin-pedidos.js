/* ====================================================
   js/admin-pedidos.js
   Vanguardia Moda S.A.C. - Taller de Programacion Web - Grupo 07
   ADMINISTRACION DE PEDIDOS (admin_pedidos.html)
   Mostrar pedidos, buscar por codigo, ver el detalle, actualizar
   el estado y cancelar (el stock se recupera).
   Los pedidos se crean desde el carrito (carrito.js).
   Se carga en: admin_pedidos.html
==================================================== */

/* ---------------------------------------------------
   1. LISTA DE PEDIDOS
--------------------------------------------------- */
function mostrarPedidos(lista) {
    const cuerpo = document.getElementById("cuerpoPedidos");
    cuerpo.textContent = "";

    // El pedido mas reciente aparece primero
    for (let i = lista.length - 1; i >= 0; i--) {
        const p = lista[i];
        const datos = [p.codigo, formatearFecha(p.fecha), p.cliente.nombre, p.totalUnidades(), formatearPrecio(p.total), p.estado];

        const fila = document.createElement("tr");
        if (p.estado === "Cancelado") {
            fila.classList.add("fila-alerta");
        }
        for (let j = 0; j < datos.length; j++) {
            const celda = document.createElement("td");
            celda.textContent = datos[j];
            fila.appendChild(celda);
        }

        const celdaDetalle = document.createElement("td");
        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "boton-tabla";
        boton.textContent = "Ver detalle";
        boton.addEventListener("click", function () {
            verDetallePedido(p.codigo);
        });
        celdaDetalle.appendChild(boton);
        fila.appendChild(celdaDetalle);

        cuerpo.appendChild(fila);
    }

    if (lista.length === 0) {
        const fila = document.createElement("tr");
        const celda = document.createElement("td");
        celda.colSpan = 7;
        celda.textContent = "No hay pedidos para mostrar.";
        fila.appendChild(celda);
        cuerpo.appendChild(fila);
    }
}

function buscarPedidoPorCodigo() {
    const texto = document.getElementById("txtBuscarPedido").value.trim().toUpperCase();
    if (texto === "") {
        mostrarMensaje("mensajePedidos", "Escribe un código de pedido (ejemplo: PED-0001).", true);
        return;
    }

    const encontrados = cargarPedidos().filter(function (p) {
        return p.codigo.includes(texto);
    });
    mostrarPedidos(encontrados);
    mostrarMensaje("mensajePedidos", encontrados.length + " pedido(s) encontrado(s).", encontrados.length === 0);
}

function filtrarPedidosPorEstado() {
    const estado = document.getElementById("selFiltroEstado").value;
    const pedidos = cargarPedidos();

    if (estado === "todos") {
        mostrarPedidos(pedidos);
        mostrarMensaje("mensajePedidos", "", false);
        return;
    }

    const filtrados = pedidos.filter(function (p) {
        return p.estado === estado;
    });
    mostrarPedidos(filtrados);
    mostrarMensaje("mensajePedidos", filtrados.length + " pedido(s) en estado «" + estado + "».", false);
}

function mostrarTodosPedidos() {
    document.getElementById("txtBuscarPedido").value = "";
    document.getElementById("selFiltroEstado").value = "todos";
    mostrarPedidos(cargarPedidos());
    mostrarMensaje("mensajePedidos", "", false);
}


/* ---------------------------------------------------
   2. DETALLE DE UN PEDIDO
--------------------------------------------------- */
function verDetallePedido(codigo) {
    const pedido = cargarPedidos().find(function (p) {
        return p.codigo === codigo;
    });
    const panel = document.getElementById("detallePedido");
    panel.textContent = "";
    panel.hidden = false;

    panel.appendChild(crearElemento("h3", "Detalle del pedido " + pedido.codigo));
    panel.appendChild(crearElemento("p", "Cliente: " + pedido.cliente.nombre + " (" + pedido.cliente.id + ")"));
    panel.appendChild(crearElemento("p", "Correo: " + pedido.cliente.correo + " - Teléfono: " + pedido.cliente.telefono));
    panel.appendChild(crearElemento("p", "Fecha: " + formatearFecha(pedido.fecha) + " - Estado: " + pedido.estado));

    // Tabla de productos y cantidades
    const tabla = document.createElement("table");
    const encabezado = document.createElement("thead");
    const filaEncabezado = document.createElement("tr");
    const titulos = ["Código", "Producto", "Talla", "Color", "Cantidad", "Precio", "Subtotal"];
    for (let i = 0; i < titulos.length; i++) {
        filaEncabezado.appendChild(crearElemento("th", titulos[i]));
    }
    encabezado.appendChild(filaEncabezado);
    tabla.appendChild(encabezado);

    const cuerpo = document.createElement("tbody");
    for (let i = 0; i < pedido.lineas.length; i++) {
        const l = pedido.lineas[i];
        const datos = [l.codigo, l.nombre, l.talla === "" ? "-" : l.talla, l.color === "" ? "-" : l.color,
            l.cantidad, formatearPrecio(l.precioUnitario), formatearPrecio(l.subtotal)];
        const fila = document.createElement("tr");
        for (let j = 0; j < datos.length; j++) {
            fila.appendChild(crearElemento("td", datos[j]));
        }
        cuerpo.appendChild(fila);
    }
    tabla.appendChild(cuerpo);

    const envoltura = document.createElement("div");
    envoltura.className = "tabla-scroll";
    envoltura.appendChild(tabla);
    panel.appendChild(envoltura);

    // Totales
    panel.appendChild(crearElemento("p", "Subtotal: " + formatearPrecio(pedido.subtotal), "linea-total"));
    panel.appendChild(crearElemento("p", "Descuento: - " + formatearPrecio(pedido.descuento), "linea-total"));
    panel.appendChild(crearElemento("p", "Total: " + formatearPrecio(pedido.total), "linea-total total-final"));

    // Cambiar estado
    const controles = document.createElement("div");
    controles.className = "controles-pedido";

    const selector = document.createElement("select");
    for (let i = 0; i < ESTADOS_PEDIDO.length; i++) {
        const opcion = document.createElement("option");
        opcion.value = ESTADOS_PEDIDO[i];
        opcion.textContent = ESTADOS_PEDIDO[i];
        selector.appendChild(opcion);
    }
    selector.value = pedido.estado;
    selector.disabled = pedido.estado === "Cancelado";

    const botonEstado = document.createElement("button");
    botonEstado.type = "button";
    botonEstado.textContent = "Actualizar estado";
    botonEstado.disabled = pedido.estado === "Cancelado";
    botonEstado.addEventListener("click", function () {
        cambiarEstadoPedido(pedido.codigo, selector.value);
    });

    const botonCancelar = document.createElement("button");
    botonCancelar.type = "button";
    botonCancelar.textContent = "Cancelar pedido";
    botonCancelar.className = "boton-peligro";
    botonCancelar.disabled = !pedido.puedeCancelarse();
    botonCancelar.addEventListener("click", function () {
        cancelarPedido(pedido.codigo);
    });

    controles.appendChild(selector);
    controles.appendChild(botonEstado);
    controles.appendChild(botonCancelar);
    panel.appendChild(controles);

    panel.scrollIntoView({ behavior: "smooth" });
}


/* ---------------------------------------------------
   3. ESTADO Y CANCELACION
--------------------------------------------------- */
function cambiarEstadoPedido(codigo, nuevoEstado) {
    if (nuevoEstado === "Cancelado") {
        cancelarPedido(codigo);
        return;
    }

    const pedidos = cargarPedidos();
    const indice = pedidos.findIndex(function (p) {
        return p.codigo === codigo;
    });
    pedidos[indice].estado = nuevoEstado;
    guardarPedidos(pedidos);

    mostrarPedidos(pedidos);
    verDetallePedido(codigo);
    mostrarMensaje("mensajePedidos", "Estado de " + codigo + " actualizado a «" + nuevoEstado + "».", false);
}

// Cancela un pedido y devuelve las unidades al stock
function cancelarPedido(codigo) {
    const pedidos = cargarPedidos();
    const indice = pedidos.findIndex(function (p) {
        return p.codigo === codigo;
    });
    const pedido = pedidos[indice];

    if (!pedido.puedeCancelarse()) {
        mostrarMensaje("mensajePedidos", "El pedido " + codigo + " no se puede cancelar (" + pedido.estado + ").", true);
        return;
    }
    if (!confirm("Deseas cancelar el pedido " + codigo + "? El stock se devolverá al inventario.")) {
        return;
    }

    // Devuelve cada linea al stock (si el producto todavia existe)
    const productos = cargarProductos();
    for (let i = 0; i < pedido.lineas.length; i++) {
        const linea = pedido.lineas[i];
        const posicion = productos.findIndex(function (p) {
            return p.codigo === linea.codigo;
        });
        if (posicion !== -1) {
            productos[posicion].reponerStock(linea.cantidad);
            registrarMovimiento(linea.codigo, "Entrada por cancelación", linea.cantidad, pedido.codigo);
        }
    }
    guardarProductos(productos);

    pedido.estado = "Cancelado";
    guardarPedidos(pedidos);

    mostrarPedidos(pedidos);
    verDetallePedido(codigo);
    mostrarMensaje("mensajePedidos", "Pedido " + codigo + " cancelado y stock recuperado.", false);
}


/* ---------------------------------------------------
   INICIO: se ejecuta cuando el HTML ya cargo
--------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
    mostrarPedidos(cargarPedidos());

    document.getElementById("btnBuscarPedido").addEventListener("click", buscarPedidoPorCodigo);
    document.getElementById("btnMostrarPedidos").addEventListener("click", mostrarTodosPedidos);
    document.getElementById("selFiltroEstado").addEventListener("change", filtrarPedidosPorEstado);
});
