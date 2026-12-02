/* ====================================================
   js/admin-productos.js
   Vanguardia Moda S.A.C. - Taller de Programacion Web - Grupo 07
   ADMINISTRACION DE PRODUCTOS (admin_productos.html)
   Insertar, buscar, editar, eliminar, mostrar y ordenar productos.
   Los productos se convierten en una MATRIZ bidimensional que se
   dibuja en la tabla con bucles anidados. El orden se hace con el
   metodo de la burbuja (sin usar .sort()).
   Se carga en: admin_productos.html (junto con admin-inventario.js)
==================================================== */

let listaProductos = [];  // productos guardados (se lee de localStorage)
let codigoEnEdicion = ""; // codigo del producto que se esta editando ("" = ninguno)


/* ---------------------------------------------------
   1. MATRIZ Y TABLA
--------------------------------------------------- */

// Convierte la lista de objetos Producto en una matriz (arreglo de arreglos)
function convertirAMatriz(productos) {
    const matriz = [];
    for (let i = 0; i < productos.length; i++) {
        matriz[i] = productos[i].aFila();
    }
    return matriz;
}

// Dibuja la matriz en la tabla con dos bucles anidados (filas y columnas)
function mostrarProductos(lista) {
    const matriz = convertirAMatriz(lista);
    const cuerpo = document.getElementById("cuerpoProductos");
    cuerpo.textContent = "";

    for (let i = 0; i < matriz.length; i++) {
        const fila = document.createElement("tr");
        if (matriz[i][8] !== "Normal") {
            fila.classList.add("fila-alerta"); // stock bajo o agotado
        }

        for (let j = 0; j < matriz[i].length; j++) {
            const celda = document.createElement("td");
            // Columnas 3 (precio) y 7 (valor en stock) llevan formato de soles
            celda.textContent = (j === 3 || j === 7) ? formatearPrecio(matriz[i][j]) : matriz[i][j];
            fila.appendChild(celda);
        }

        fila.appendChild(crearCeldaAcciones(matriz[i][0]));
        cuerpo.appendChild(fila);
    }

    // Vista de la matriz tal como esta en memoria (para explicarla en la exposicion)
    const filasTexto = [];
    for (let i = 0; i < matriz.length; i++) {
        filasTexto.push("  " + JSON.stringify(matriz[i]));
    }
    document.getElementById("vistaMatriz").textContent = "[\n" + filasTexto.join(",\n") + "\n]";
}

// Celda con los botones Editar y Eliminar de una fila
function crearCeldaAcciones(codigo) {
    const celda = document.createElement("td");

    const botonEditar = document.createElement("button");
    botonEditar.type = "button";
    botonEditar.className = "boton-tabla";
    botonEditar.textContent = "Editar";
    botonEditar.addEventListener("click", function () {
        editarProducto(codigo);
    });

    const botonEliminar = document.createElement("button");
    botonEliminar.type = "button";
    botonEliminar.className = "boton-tabla boton-peligro";
    botonEliminar.textContent = "Eliminar";
    botonEliminar.addEventListener("click", function () {
        eliminarProducto(codigo);
    });

    celda.appendChild(botonEditar);
    celda.appendChild(botonEliminar);
    return celda;
}

// Vuelve a mostrar todo (tabla, resumen y movimientos)
function refrescarAdminProductos() {
    mostrarProductos(listaProductos);
    actualizarResumenInventario();
    mostrarMovimientos();
}


/* ---------------------------------------------------
   2. FORMULARIO: LEER, LIMPIAR, EDITAR
--------------------------------------------------- */

// Convierte "35, 36, 37" en ["35", "36", "37"]
function textoAArreglo(texto) {
    const partes = texto.split(",");
    const lista = [];
    for (let i = 0; i < partes.length; i++) {
        if (partes[i].trim() !== "") {
            lista.push(partes[i].trim());
        }
    }
    return lista;
}

// Lee y valida el formulario. Devuelve { error: "texto", producto: Producto }
function leerFormularioProducto() {
    const codigo = document.getElementById("prodCodigo").value.trim().toUpperCase();
    const nombre = document.getElementById("prodNombre").value.trim();
    const precio = parseFloat(document.getElementById("prodPrecio").value);
    const cantidad = parseFloat(document.getElementById("prodCantidad").value);

    if (codigo === "" || nombre === "") {
        return { error: "El código y el nombre son obligatorios.", producto: null };
    }
    if (isNaN(precio) || precio <= 0) {
        return { error: "El precio debe ser un número mayor que 0.", producto: null };
    }
    if (isNaN(cantidad) || cantidad < 0 || !Number.isInteger(cantidad)) {
        return { error: "La cantidad debe ser un número entero de 0 o más.", producto: null };
    }

    const producto = new Producto(
        codigo,
        nombre,
        document.getElementById("prodCategoria").value,
        document.getElementById("prodSubcategoria").value.trim(),
        precio,
        cantidad,
        textoAArreglo(document.getElementById("prodTallas").value),
        textoAArreglo(document.getElementById("prodColores").value),
        document.getElementById("prodDescripcion").value.trim(),
        document.getElementById("prodImagen").value.trim()
    );
    return { error: "", producto: producto };
}

function limpiarFormularioProducto() {
    document.getElementById("formProducto").reset();
    document.getElementById("prodCodigo").disabled = false;
    document.getElementById("btnIngresarProducto").hidden = false;
    document.getElementById("btnGuardarCambios").hidden = true;
    document.getElementById("btnCancelarEdicion").hidden = true;
    codigoEnEdicion = "";
}

// Pasa los datos de un producto al formulario para modificarlos
function editarProducto(codigo) {
    const indice = listaProductos.findIndex(function (p) {
        return p.codigo === codigo;
    });
    const p = listaProductos[indice];

    document.getElementById("prodCodigo").value = p.codigo;
    document.getElementById("prodCodigo").disabled = true; // el codigo no se cambia
    document.getElementById("prodNombre").value = p.nombre;
    document.getElementById("prodCategoria").value = p.categoria;
    document.getElementById("prodSubcategoria").value = p.subcategoria;
    document.getElementById("prodPrecio").value = p.precio;
    document.getElementById("prodCantidad").value = p.cantidad;
    document.getElementById("prodTallas").value = p.tallas.join(", ");
    document.getElementById("prodColores").value = p.colores.join(", ");
    document.getElementById("prodDescripcion").value = p.descripcion;
    document.getElementById("prodImagen").value = p.imagen;

    codigoEnEdicion = codigo;
    document.getElementById("btnIngresarProducto").hidden = true;
    document.getElementById("btnGuardarCambios").hidden = false;
    document.getElementById("btnCancelarEdicion").hidden = false;
    mostrarMensaje("mensajeProducto", "Editando " + codigo + ". Cambia los datos y pulsa «Guardar cambios».", false);
    document.getElementById("formProducto").scrollIntoView({ behavior: "smooth" });
}


/* ---------------------------------------------------
   3. INSERTAR, GUARDAR CAMBIOS Y ELIMINAR
--------------------------------------------------- */
function ingresarProducto() {
    const lectura = leerFormularioProducto();
    if (lectura.error !== "") {
        mostrarMensaje("mensajeProducto", lectura.error, true);
        return;
    }

    const repetido = listaProductos.findIndex(function (p) {
        return p.codigo === lectura.producto.codigo;
    });
    if (repetido !== -1) {
        mostrarMensaje("mensajeProducto", "Ya existe un producto con el código " + lectura.producto.codigo + ".", true);
        return;
    }

    listaProductos.push(lectura.producto);
    guardarProductos(listaProductos);
    registrarMovimiento(lectura.producto.codigo, "Alta de producto", lectura.producto.cantidad, "Producto nuevo");

    limpiarFormularioProducto();
    refrescarAdminProductos();
    mostrarMensaje("mensajeProducto", "Producto ingresado correctamente.", false);
}

function guardarCambiosProducto() {
    const lectura = leerFormularioProducto();
    if (lectura.error !== "") {
        mostrarMensaje("mensajeProducto", lectura.error, true);
        return;
    }

    const indice = listaProductos.findIndex(function (p) {
        return p.codigo === codigoEnEdicion;
    });
    const cantidadAnterior = listaProductos[indice].cantidad;

    listaProductos[indice] = lectura.producto;
    guardarProductos(listaProductos);

    // Si cambio la cantidad, se deja constancia en los movimientos
    if (lectura.producto.cantidad !== cantidadAnterior) {
        registrarMovimiento(codigoEnEdicion, "Ajuste manual", lectura.producto.cantidad - cantidadAnterior, "Edición desde administración");
    }

    limpiarFormularioProducto();
    refrescarAdminProductos();
    mostrarMensaje("mensajeProducto", "Cambios guardados.", false);
}

function eliminarProducto(codigo) {
    if (!confirm("Deseas eliminar el producto " + codigo + "?")) {
        return;
    }

    const indice = listaProductos.findIndex(function (p) {
        return p.codigo === codigo;
    });
    const eliminado = listaProductos[indice];
    listaProductos.splice(indice, 1);
    guardarProductos(listaProductos);
    registrarMovimiento(codigo, "Baja de producto", eliminado.cantidad, "Producto eliminado");

    if (codigoEnEdicion === codigo) {
        limpiarFormularioProducto();
    }
    refrescarAdminProductos();
    mostrarMensaje("mensajeLista", "Producto " + codigo + " eliminado.", false);
}


/* ---------------------------------------------------
   4. BUSCAR Y FILTRAR
--------------------------------------------------- */
function buscarProductos(criterio) {
    const texto = document.getElementById("txtBuscarProducto").value.trim().toLowerCase();
    if (texto === "") {
        mostrarMensaje("mensajeLista", "Escribe un texto para buscar.", true);
        return;
    }

    const encontrados = listaProductos.filter(function (p) {
        const campo = (criterio === "codigo") ? p.codigo : p.nombre;
        return campo.toLowerCase().includes(texto);
    });

    mostrarProductos(encontrados);
    mostrarMensaje("mensajeLista", encontrados.length + " resultado(s) para «" + texto + "».", encontrados.length === 0);
}

function mostrarTodosProductos() {
    document.getElementById("txtBuscarProducto").value = "";
    mostrarProductos(listaProductos);
    mostrarMensaje("mensajeLista", "Mostrando los " + listaProductos.length + " productos.", false);
}

// Muestra solo los productos con stock bajo o agotados
function mostrarStockBajo() {
    const bajos = listaProductos.filter(function (p) {
        return p.tieneStockBajo();
    });
    mostrarProductos(bajos);
    mostrarMensaje("mensajeLista", bajos.length + " producto(s) con stock bajo (" + STOCK_MINIMO + " unidades o menos).", false);
}


/* ---------------------------------------------------
   5. ORDENAR CON EL METODO DE LA BURBUJA
--------------------------------------------------- */

// Compara dos productos por un criterio: numero negativo, cero o positivo
function compararProductos(a, b, criterio) {
    if (criterio === "precio" || criterio === "cantidad") {
        return a[criterio] - b[criterio];
    }
    return a[criterio].localeCompare(b[criterio]);
}

// Burbuja: recorre la lista varias veces intercambiando vecinos desordenados
function ordenarBurbuja(lista, criterio, ascendente) {
    const n = lista.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            const comparacion = compararProductos(lista[j], lista[j + 1], criterio);
            const debeIntercambiar = ascendente ? comparacion > 0 : comparacion < 0;

            if (debeIntercambiar) {
                const aux = lista[j];
                lista[j] = lista[j + 1];
                lista[j + 1] = aux;
            }
        }
    }
}

function ordenarProductos() {
    const criterio = document.getElementById("selCriterio").value;
    const ascendente = document.getElementById("selOrden").value === "asc";

    ordenarBurbuja(listaProductos, criterio, ascendente);
    guardarProductos(listaProductos); // el orden tambien se conserva

    mostrarProductos(listaProductos);
    mostrarMensaje("mensajeLista", "Productos ordenados por " + criterio + " (" + (ascendente ? "ascendente" : "descendente") + ") con el método de la burbuja.", false);
}


/* ---------------------------------------------------
   INICIO: se ejecuta cuando el HTML ya cargo
--------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
    listaProductos = cargarProductos();
    refrescarAdminProductos();

    document.getElementById("btnIngresarProducto").addEventListener("click", ingresarProducto);
    document.getElementById("btnGuardarCambios").addEventListener("click", guardarCambiosProducto);
    document.getElementById("btnCancelarEdicion").addEventListener("click", function () {
        limpiarFormularioProducto();
        mostrarMensaje("mensajeProducto", "", false);
    });
    document.getElementById("btnBuscarCodigo").addEventListener("click", function () {
        buscarProductos("codigo");
    });
    document.getElementById("btnBuscarNombre").addEventListener("click", function () {
        buscarProductos("nombre");
    });
    document.getElementById("btnMostrarTodos").addEventListener("click", mostrarTodosProductos);
    document.getElementById("btnStockBajo").addEventListener("click", mostrarStockBajo);
    document.getElementById("btnOrdenar").addEventListener("click", ordenarProductos);
});
