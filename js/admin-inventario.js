/* ====================================================
   js/admin-inventario.js
   Vanguardia Moda S.A.C. - Taller de Programacion Web - Grupo 07
   INVENTARIO (admin_productos.html)
   Resumen del inventario, historial de movimientos de stock y
   restablecimiento de los datos de ejemplo.
   Se carga en: admin_productos.html (junto con admin-productos.js)
==================================================== */

// Calcula y muestra: productos, unidades, productos con stock bajo y valor total
function actualizarResumenInventario() {
    const productos = cargarProductos();
    let unidades = 0;
    let stockBajo = 0;
    let valor = 0;

    for (let i = 0; i < productos.length; i++) {
        unidades = unidades + productos[i].cantidad;
        valor = valor + productos[i].valorInventario();
        if (productos[i].tieneStockBajo()) {
            stockBajo = stockBajo + 1;
        }
    }

    document.getElementById("invProductos").textContent = productos.length;
    document.getElementById("invUnidades").textContent = unidades;
    document.getElementById("invBajo").textContent = stockBajo;
    document.getElementById("invValor").textContent = formatearPrecio(valor);
}

// Muestra los ultimos 10 movimientos de stock (el mas reciente primero)
function mostrarMovimientos() {
    const movimientos = cargarMovimientos();
    const cuerpo = document.getElementById("cuerpoMovimientos");
    cuerpo.textContent = "";

    if (movimientos.length === 0) {
        const fila = document.createElement("tr");
        const celda = document.createElement("td");
        celda.colSpan = 5;
        celda.textContent = "Todavía no hay movimientos.";
        fila.appendChild(celda);
        cuerpo.appendChild(fila);
        return;
    }

    const desde = Math.max(0, movimientos.length - 10);
    for (let i = movimientos.length - 1; i >= desde; i--) {
        const m = movimientos[i];
        const datos = [formatearFecha(m.fecha), m.codigo, m.tipo, m.cantidad, m.detalle];

        const fila = document.createElement("tr");
        for (let j = 0; j < datos.length; j++) {
            const celda = document.createElement("td");
            celda.textContent = datos[j];
            fila.appendChild(celda);
        }
        cuerpo.appendChild(fila);
    }
}

// Borra todo lo guardado (productos, clientes, pedidos, carrito) y vuelve a los datos iniciales
function restablecerDatosEjemplo() {
    if (confirm("Esto borra productos, clientes, pedidos y carrito guardados y vuelve a los datos iniciales. Continuar?")) {
        restablecerDatos();
        location.reload();
    }
}

document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("btnRestablecer").addEventListener("click", restablecerDatosEjemplo);
});
