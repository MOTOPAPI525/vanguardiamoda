/* ====================================================
   js/carrito.js
   Vanguardia Moda S.A.C. - Taller de Programacion Web - Grupo 07
   OPERACIONES DEL CARRITO Y COMPRAS
   Agregar, quitar, cambiar cantidades, calcular subtotal /
   descuento / total, cupon de descuento, contador del boton
   flotante y creacion del pedido.
   Se carga en TODAS las paginas publicas (para el contador) y en
   las paginas que usan carrito: dama, caballero, disfraces,
   accesorios, outlet, carrito, index; las demas paginas publicas solo cargan
   almacen.js y este archivo para mostrar el contador.
   Para calcular precios necesita clases.js, datos.js y almacen.js.
==================================================== */

// Unico cupon de la tienda (el mismo que ya existia en Accesorios)
const CODIGO_CUPON = "VANGUARDIA";
const DESCUENTO_CUPON = 10; // porcentaje que se descuenta del subtotal


/* ---------------------------------------------------
   1. CONTADOR Y BOTON FLOTANTE DEL CARRITO
   El numero sale de localStorage, por eso se conserva al
   cambiar de pagina o recargar.
--------------------------------------------------- */
function actualizarContadorCarrito() {
    const cantidad = contarProductosCarrito();
    const contadores = document.querySelectorAll("#contadorCarrito, #contadorMenu");

    contadores.forEach(function (contador) {
        contador.textContent = cantidad;
        contador.classList.toggle("vacio", cantidad === 0);
    });

    const boton = document.getElementById("btnCarritoFlotante");
    if (boton) {
        boton.setAttribute("aria-label", "Ir al carrito (" + cantidad + " productos)");
    }
}

// Se ejecuta al cargar cada pagina publica
function iniciarBotonCarrito() {
    actualizarContadorCarrito();

    // Si el carrito cambia en otra pestana, este contador tambien se actualiza
    window.addEventListener("storage", actualizarContadorCarrito);
}


/* ---------------------------------------------------
   2. AGREGAR, QUITAR Y CAMBIAR CANTIDADES
   Las funciones devuelven { ok: true/false, mensaje: "..." }
   para que cada pagina muestre el resultado a su manera.
--------------------------------------------------- */

// Unidades de un producto que ya estan en el carrito (sumando todas sus tallas y colores)
function unidadesEnCarrito(carrito, codigo, indiceAExcluir) {
    let unidades = 0;
    for (let i = 0; i < carrito.lineas.length; i++) {
        if (carrito.lineas[i].codigo === codigo && i !== indiceAExcluir) {
            unidades = unidades + carrito.lineas[i].cantidad;
        }
    }
    return unidades;
}

function agregarAlCarrito(codigo, talla, color, cantidad) {
    const producto = buscarProductoPorCodigo(codigo);
    const unidades = Number(cantidad);

    if (producto === null) {
        return { ok: false, mensaje: "El producto ya no existe en el catalogo." };
    }
    if (!Number.isInteger(unidades) || unidades < 1) {
        return { ok: false, mensaje: "Ingresa una cantidad valida (1 o mas)." };
    }
    if (producto.tallas.length > 0 && talla === "") {
        return { ok: false, mensaje: "Selecciona una talla para " + producto.nombre + "." };
    }

    const carrito = cargarCarrito();
    const yaEnCarrito = unidadesEnCarrito(carrito, codigo, -1);

    if (yaEnCarrito + unidades > producto.cantidad) {
        return { ok: false, mensaje: "Solo hay " + producto.cantidad + " unidad(es) disponibles de " + producto.nombre + "." };
    }

    // Si ya existe la misma combinacion producto + talla + color, solo suma cantidad
    const indice = carrito.lineas.findIndex(function (l) {
        return l.codigo === codigo && l.talla === talla && l.color === color;
    });

    if (indice === -1) {
        carrito.lineas.push({ codigo: codigo, talla: talla, color: color, cantidad: unidades });
    } else {
        carrito.lineas[indice].cantidad = carrito.lineas[indice].cantidad + unidades;
    }

    guardarCarrito(carrito);
    actualizarContadorCarrito();
    return { ok: true, mensaje: producto.nombre + " agregado al carrito (" + unidades + " unidad/es)." };
}

function quitarDelCarrito(indice) {
    const carrito = cargarCarrito();
    carrito.lineas.splice(indice, 1);
    guardarCarrito(carrito);
    actualizarContadorCarrito();
}

function cambiarCantidadCarrito(indice, nuevaCantidad) {
    const carrito = cargarCarrito();
    const linea = carrito.lineas[indice];
    const unidades = Number(nuevaCantidad);
    const producto = buscarProductoPorCodigo(linea.codigo);

    if (!Number.isInteger(unidades) || unidades < 1) {
        return { ok: false, mensaje: "La cantidad debe ser 1 o mas." };
    }
    if (producto !== null && unidadesEnCarrito(carrito, linea.codigo, indice) + unidades > producto.cantidad) {
        return { ok: false, mensaje: "Solo hay " + producto.cantidad + " unidad(es) disponibles de " + producto.nombre + "." };
    }

    linea.cantidad = unidades;
    guardarCarrito(carrito);
    actualizarContadorCarrito();
    return { ok: true, mensaje: "Cantidad actualizada." };
}

// Vacia el carrito y tambien el cupon aplicado
function vaciarCarrito() {
    guardarCarrito({ lineas: [], cupon: "" });
    actualizarContadorCarrito();
}


/* ---------------------------------------------------
   3. CALCULOS: SUBTOTAL, DESCUENTO Y TOTAL
   Se recalculan cada vez que se llama, asi siempre reflejan
   las lineas y el cupon actuales.
--------------------------------------------------- */
function redondear(numero) {
    return Math.round(numero * 100) / 100;
}

function calcularResumen() {
    const carrito = cargarCarrito();
    const productos = cargarProductos();
    const detalle = [];
    let subtotal = 0;
    let unidades = 0;

    for (let i = 0; i < carrito.lineas.length; i++) {
        const linea = carrito.lineas[i];
        const indiceProducto = productos.findIndex(function (p) {
            return p.codigo === linea.codigo;
        });

        // Si el producto fue eliminado del catalogo, la linea se ignora
        if (indiceProducto !== -1) {
            const producto = productos[indiceProducto];
            const importe = redondear(producto.precio * linea.cantidad);
            detalle.push({ indice: i, linea: linea, producto: producto, importe: importe });
            subtotal = subtotal + importe;
            unidades = unidades + linea.cantidad;
        }
    }

    subtotal = redondear(subtotal);
    // El descuento se calcula UNA sola vez sobre el subtotal (no se acumula)
    const descuento = carrito.cupon === "" ? 0 : redondear(subtotal * DESCUENTO_CUPON / 100);
    const total = redondear(subtotal - descuento);

    return { detalle: detalle, subtotal: subtotal, descuento: descuento, total: total, unidades: unidades, cupon: carrito.cupon };
}


/* ---------------------------------------------------
   4. CUPON DE DESCUENTO
   Misma logica que tenia Accesorios: se acepta mayusculas o
   minusculas y es valido si el texto contiene VANGUARDIA.
   Descuento: 10% del subtotal, una sola vez por compra.
--------------------------------------------------- */
function aplicarCupon(texto) {
    const codigo = texto.trim().toUpperCase();

    if (codigo === "") {
        return { ok: false, mensaje: "Por favor ingresa un código de descuento." };
    }

    if (codigo.indexOf(CODIGO_CUPON) === -1) {
        return { ok: false, mensaje: "Código no válido. Debe iniciar con '" + CODIGO_CUPON + "'." };
    }

    const carrito = cargarCarrito();
    if (carrito.cupon !== "") {
        return { ok: false, mensaje: "El descuento de " + DESCUENTO_CUPON + "% ya ha sido aplicado a tu compra." };
    }

    carrito.cupon = CODIGO_CUPON;
    guardarCarrito(carrito);
    return { ok: true, mensaje: "¡Cupón aplicado con éxito! Se descontó el " + DESCUENTO_CUPON + "% del total de tu compra." };
}


/* ---------------------------------------------------
   5. CONFIRMAR LA COMPRA
   Convierte el carrito en un Pedido, descuenta el stock y
   registra al cliente.
--------------------------------------------------- */
function crearPedidoDesdeCarrito(nombre, correo, telefono) {
    const resumen = calcularResumen();
    const productos = cargarProductos();
    const codigoPedido = generarCodigoPedido();

    // El cliente se identifica por su correo: si ya existe se reutiliza
    const clientes = cargarClientes();
    let cliente = null;
    for (let i = 0; i < clientes.length; i++) {
        if (clientes[i].correo.toLowerCase() === correo.toLowerCase()) {
            cliente = clientes[i];
        }
    }
    if (cliente === null) {
        cliente = new Cliente(generarIdCliente(), nombre, correo, telefono, new Date().toISOString());
        clientes.push(cliente);
        guardarClientes(clientes);
    }

    // Copia de cada linea y descuento de stock
    const lineasPedido = [];
    for (let i = 0; i < resumen.detalle.length; i++) {
        const item = resumen.detalle[i];
        lineasPedido.push({
            codigo: item.producto.codigo,
            nombre: item.producto.nombre,
            talla: item.linea.talla,
            color: item.linea.color,
            cantidad: item.linea.cantidad,
            precioUnitario: item.producto.precio,
            subtotal: item.importe
        });

        const indice = productos.findIndex(function (p) {
            return p.codigo === item.producto.codigo;
        });
        productos[indice].descontarStock(item.linea.cantidad);
        registrarMovimiento(item.producto.codigo, "Salida por venta", item.linea.cantidad, codigoPedido);
    }
    guardarProductos(productos);

    const pedido = new Pedido(
        codigoPedido,
        { id: cliente.id, nombre: cliente.nombre, correo: cliente.correo, telefono: cliente.telefono },
        lineasPedido, resumen.subtotal, resumen.descuento, resumen.total,
        "Pendiente", new Date().toISOString()
    );

    const pedidos = cargarPedidos();
    pedidos.push(pedido);
    guardarPedidos(pedidos);

    vaciarCarrito();
    return pedido;
}

/* ---------------------------------------------------
   INICIO: se ejecuta cuando el HTML ya cargo
--------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
    iniciarBotonCarrito();
});
