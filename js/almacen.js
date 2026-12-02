/* ====================================================
   js/almacen.js
   Vanguardia Moda S.A.C. - Taller de Programacion Web - Grupo 07
   ALMACENAMIENTO con localStorage (persistencia del lado del
   navegador: no es una base de datos ni un servidor).
   Claves: vm_productos, vm_clientes, vm_carrito, vm_pedidos,
   vm_movimientos.
   Depende de clases.js y datos.js SOLO al cargar productos,
   clientes o pedidos; las paginas que solo muestran el contador
   del carrito cargan unicamente este archivo y carrito.js.
==================================================== */

const CLAVES = {
    productos: "vm_productos",
    clientes: "vm_clientes",
    carrito: "vm_carrito",
    pedidos: "vm_pedidos",
    movimientos: "vm_movimientos"
};


/* ---------------------------------------------------
   1. LECTURA Y ESCRITURA GENERAL
--------------------------------------------------- */

// Guarda cualquier dato como texto JSON
function guardarDatos(clave, valor) {
    try {
        localStorage.setItem(clave, JSON.stringify(valor));
        return true;
    } catch (error) {
        return false;
    }
}

// Lee un dato guardado; si no existe devuelve el valor por defecto
function leerDatos(clave, valorPorDefecto) {
    try {
        const texto = localStorage.getItem(clave);
        if (texto === null) {
            return valorPorDefecto;
        }
        return JSON.parse(texto);
    } catch (error) {
        return valorPorDefecto;
    }
}


/* ---------------------------------------------------
   2. PRODUCTOS
   La primera vez se copian los datos iniciales (datos.js);
   despues siempre se lee lo guardado, asi no se duplican.
--------------------------------------------------- */
function cargarProductos() {
    let datos = leerDatos(CLAVES.productos, null);
    if (datos === null) {
        datos = productosIniciales;
        guardarDatos(CLAVES.productos, datos);
    }

    const lista = [];
    for (let i = 0; i < datos.length; i++) {
        const d = datos[i];
        lista.push(new Producto(d.codigo, d.nombre, d.categoria, d.subcategoria, d.precio,
            d.cantidad, d.tallas, d.colores, d.descripcion, d.imagen));
    }
    return lista;
}

function guardarProductos(lista) {
    guardarDatos(CLAVES.productos, lista);
}

// Devuelve el producto con ese codigo, o null si no existe
function buscarProductoPorCodigo(codigo) {
    const lista = cargarProductos();
    const indice = lista.findIndex(function (p) {
        return p.codigo === codigo;
    });
    return indice === -1 ? null : lista[indice];
}


/* ---------------------------------------------------
   3. CLIENTES
--------------------------------------------------- */
function cargarClientes() {
    const datos = leerDatos(CLAVES.clientes, []);
    const lista = [];
    for (let i = 0; i < datos.length; i++) {
        const d = datos[i];
        lista.push(new Cliente(d.id, d.nombre, d.correo, d.telefono, d.fechaRegistro));
    }
    return lista;
}

function guardarClientes(lista) {
    guardarDatos(CLAVES.clientes, lista);
}

// Genera el siguiente id de cliente: CLI-001, CLI-002...
function generarIdCliente() {
    const lista = cargarClientes();
    let mayor = 0;
    for (let i = 0; i < lista.length; i++) {
        const numero = Number(lista[i].id.replace("CLI-", ""));
        if (numero > mayor) {
            mayor = numero;
        }
    }
    return "CLI-" + String(mayor + 1).padStart(3, "0");
}


/* ---------------------------------------------------
   4. PEDIDOS
--------------------------------------------------- */
function cargarPedidos() {
    const datos = leerDatos(CLAVES.pedidos, []);
    const lista = [];
    for (let i = 0; i < datos.length; i++) {
        const d = datos[i];
        lista.push(new Pedido(d.codigo, d.cliente, d.lineas, d.subtotal, d.descuento, d.total, d.estado, d.fecha));
    }
    return lista;
}

function guardarPedidos(lista) {
    guardarDatos(CLAVES.pedidos, lista);
}

// Genera el siguiente codigo de pedido: PED-0001, PED-0002...
function generarCodigoPedido() {
    const lista = cargarPedidos();
    let mayor = 0;
    for (let i = 0; i < lista.length; i++) {
        const numero = Number(lista[i].codigo.replace("PED-", ""));
        if (numero > mayor) {
            mayor = numero;
        }
    }
    return "PED-" + String(mayor + 1).padStart(4, "0");
}


/* ---------------------------------------------------
   5. CARRITO
   Formato: { lineas: [{ codigo, talla, color, cantidad }], cupon: "" }
   El precio NO se guarda: se lee siempre del producto, asi el
   carrito comparte los datos del catalogo.
--------------------------------------------------- */
function cargarCarrito() {
    const carrito = leerDatos(CLAVES.carrito, { lineas: [], cupon: "" });
    if (!Array.isArray(carrito.lineas)) {
        return { lineas: [], cupon: "" };
    }
    return carrito;
}

function guardarCarrito(carrito) {
    guardarDatos(CLAVES.carrito, carrito);
}

// Total de unidades que hay en el carrito (no necesita cargar productos)
function contarProductosCarrito() {
    const carrito = cargarCarrito();
    let total = 0;
    for (let i = 0; i < carrito.lineas.length; i++) {
        total = total + carrito.lineas[i].cantidad;
    }
    return total;
}


/* ---------------------------------------------------
   6. MOVIMIENTOS DE INVENTARIO
   Cada vez que cambia el stock se deja un registro.
--------------------------------------------------- */
function cargarMovimientos() {
    return leerDatos(CLAVES.movimientos, []);
}

function registrarMovimiento(codigo, tipo, cantidad, detalle) {
    const lista = cargarMovimientos();
    lista.push({
        fecha: new Date().toISOString(),
        codigo: codigo,
        tipo: tipo,
        cantidad: cantidad,
        detalle: detalle
    });
    // Se guardan solo los ultimos 200 movimientos
    if (lista.length > 200) {
        lista.splice(0, lista.length - 200);
    }
    guardarDatos(CLAVES.movimientos, lista);
}


/* ---------------------------------------------------
   7. RESTABLECER
   Borra todo lo guardado; al recargar vuelven los datos iniciales.
--------------------------------------------------- */
function restablecerDatos() {
    localStorage.removeItem(CLAVES.productos);
    localStorage.removeItem(CLAVES.clientes);
    localStorage.removeItem(CLAVES.carrito);
    localStorage.removeItem(CLAVES.pedidos);
    localStorage.removeItem(CLAVES.movimientos);
}
