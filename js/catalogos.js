/* ====================================================
   js/catalogos.js
   Vanguardia Moda S.A.C. - Taller de Programacion Web - Grupo 07
   CATALOGOS DE PRODUCTOS
   Catalogos desde los productos guardados (Dama, Caballero, Disfraces, Accesorios, Outlet),
   total rapido por casillas, agregar al carrito y cupon de Accesorios.
   Se carga en: caballero.html, dama.html, disfraces.html, accesorios.html, outlet.html
==================================================== */

/* ---------------------------------------------------
7. CATALOGO DE ACCESORIOS Y CUPON DE DESCUENTO (accesorios.html)
   Los accesorios ya no viven en un arreglo propio: se toman de los
   productos guardados (almacen.js) y se convierten en una MATRIZ 2D.
   El cupon usa la misma logica del carrito (aplicarCupon en carrito.js).
--------------------------------------------------- */
function mostrarAccesorios() {
    const cuerpoTabla = document.getElementById("cuerpoTablaAccesorios");
    if (!cuerpoTabla) {
        return;
    }

    // Matriz: cada fila es [codigo, nombre, color, precio, stock]
    const productos = cargarProductos();
    const matriz = [];
    for (let i = 0; i < productos.length; i++) {
        if (productos[i].categoria === "accesorios") {
            matriz.push([productos[i].codigo, productos[i].nombre, productos[i].colores.join(", "), productos[i].precio, productos[i].cantidad]);
        }
    }

    cuerpoTabla.textContent = "";
    let totalCatalogo = 0;

    for (let i = 0; i < matriz.length; i++) {
        const fila = document.createElement("tr");

        for (let j = 0; j < matriz[i].length; j++) {
            const celda = document.createElement("td");
            celda.textContent = (j === 3) ? formatearPrecio(matriz[i][j]) : matriz[i][j];
            fila.appendChild(celda);
        }

        // Ultima columna: boton para agregar al carrito
        const celdaBoton = document.createElement("td");
        celdaBoton.appendChild(crearBotonAgregar(matriz[i][0], matriz[i][4]));
        fila.appendChild(celdaBoton);

        cuerpoTabla.appendChild(fila);
        totalCatalogo = totalCatalogo + matriz[i][3];
    }

    const salidaTotal = document.getElementById("totalAccesorios");
    if (salidaTotal) {
        salidaTotal.textContent = "Valor total del catálogo: " + formatearPrecio(totalCatalogo);
    }
}

// Cupon de la seccion de Accesorios: usa el mismo cupon del carrito
function aplicarDescuentoAccesorios() {
    const resultado = aplicarCupon(document.getElementById("inputCuponAccesorio").value);
    alert(resultado.mensaje);
}


/* ---------------------------------------------------
   7B. CATALOGOS DE CALZADO Y DISFRACES DESDE LOS PRODUCTOS
   La tabla se llena con los productos de la categoria indicada en
   data-categoria del <tbody>. Cada fila permite elegir talla,
   color y cantidad, y agregar al carrito.
--------------------------------------------------- */

// Crea una celda <td> con texto
function crearCeldaTexto(texto) {
    const celda = document.createElement("td");
    celda.textContent = texto;
    return celda;
}

// Crea un <select> con una lista de opciones
function crearSelector(clase, opciones) {
    const selector = document.createElement("select");
    selector.className = clase;
    for (let i = 0; i < opciones.length; i++) {
        const opcion = document.createElement("option");
        opcion.value = opciones[i];
        opcion.textContent = opciones[i];
        selector.appendChild(opcion);
    }
    return selector;
}

// Boton "Agregar" para tarjetas y tablas: agrega 1 unidad de la primera talla y color
function crearBotonAgregar(codigo, stock) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "boton-tabla";
    if (stock === 0) {
        boton.textContent = "Agotado";
        boton.disabled = true;
    } else {
        boton.textContent = "Agregar";
        boton.addEventListener("click", function () {
            agregarDesdeTarjeta(codigo);
        });
    }
    return boton;
}

function crearFilaCatalogo(p) {
    const fila = document.createElement("tr");

    // Casilla "Elegir" (sirve para el total rapido de calcularTotalGeneral)
    const celdaCasilla = document.createElement("td");
    const casilla = document.createElement("input");
    casilla.type = "checkbox";
    casilla.className = "producto-check";
    casilla.setAttribute("data-precio", p.precio.toFixed(2));
    celdaCasilla.appendChild(casilla);
    fila.appendChild(celdaCasilla);

    // Imagen
    const celdaImagen = document.createElement("td");
    if (p.imagen !== "") {
        const imagen = document.createElement("img");
        imagen.src = p.imagen;
        imagen.alt = p.nombre;
        imagen.className = "producto-mini";
        celdaImagen.appendChild(imagen);
    }
    fila.appendChild(celdaImagen);

    // Codigo, modelo, tallas, color o categoria, precio y stock
    fila.appendChild(crearCeldaTexto(p.codigo));
    fila.appendChild(crearCeldaTexto(p.nombre));
    fila.appendChild(crearCeldaTexto(p.tallas.length > 0 ? p.tallas.join(", ") : "-"));
    fila.appendChild(crearCeldaTexto(p.categoria === "disfraces" ? p.subcategoria : p.colores.join(", ")));
    fila.appendChild(crearCeldaTexto(p.precio.toFixed(2)));

    const celdaStock = crearCeldaTexto(p.cantidad + " ");
    if (p.estadoStock() !== "Normal") {
        const etiqueta = document.createElement("span");
        etiqueta.className = "etiqueta-stock";
        etiqueta.textContent = p.estadoStock();
        celdaStock.appendChild(etiqueta);
    }
    fila.appendChild(celdaStock);

    // Opciones: talla y color (solo si corresponde)
    const celdaOpciones = document.createElement("td");
    if (p.tallas.length > 0) {
        celdaOpciones.appendChild(crearSelector("sel-talla", p.tallas));
    }
    if (p.colores.length > 1) {
        celdaOpciones.appendChild(crearSelector("sel-color", p.colores));
    }
    if (p.tallas.length === 0 && p.colores.length <= 1) {
        celdaOpciones.textContent = "-";
    }
    fila.appendChild(celdaOpciones);

    // Cantidad y boton agregar
    const celdaCompra = document.createElement("td");
    const cantidad = document.createElement("input");
    cantidad.type = "number";
    cantidad.min = 1;
    cantidad.value = 1;
    cantidad.className = "input-cantidad";
    celdaCompra.appendChild(cantidad);

    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "boton-tabla";
    if (p.cantidad === 0) {
        boton.textContent = "Agotado";
        boton.disabled = true;
    } else {
        boton.textContent = "Agregar";
        boton.addEventListener("click", function () {
            agregarDesdeFila(p.codigo, fila);
        });
    }
    celdaCompra.appendChild(boton);
    fila.appendChild(celdaCompra);

    return fila;
}

function mostrarCatalogo() {
    const cuerpo = document.getElementById("cuerpoTablaCatalogo");
    if (!cuerpo) {
        return;
    }

    const categoria = cuerpo.getAttribute("data-categoria");
    const productos = cargarProductos();

    cuerpo.textContent = "";
    for (let i = 0; i < productos.length; i++) {
        if (productos[i].categoria === categoria) {
            cuerpo.appendChild(crearFilaCatalogo(productos[i]));
        }
    }
}

// Agrega al carrito lo elegido en una fila de la tabla (talla, color y cantidad)
function agregarDesdeFila(codigo, fila) {
    const producto = buscarProductoPorCodigo(codigo);
    const selectorTalla = fila.querySelector(".sel-talla");
    const selectorColor = fila.querySelector(".sel-color");
    const cantidad = fila.querySelector(".input-cantidad").value;

    const talla = selectorTalla ? selectorTalla.value : "";
    let color = "";
    if (selectorColor) {
        color = selectorColor.value;
    } else if (producto !== null && producto.colores.length > 0) {
        color = producto.colores[0];
    }

    const resultado = agregarAlCarrito(codigo, talla, color, cantidad);
    mostrarMensaje("mensajeCatalogo", resultado.mensaje, !resultado.ok);
}

// Agrega 1 unidad con la primera talla y el primer color (tarjetas de Accesorios y Outlet)
function agregarDesdeTarjeta(codigo) {
    const producto = buscarProductoPorCodigo(codigo);
    if (producto === null) {
        mostrarMensaje("mensajeCatalogo", "El producto ya no existe en el catalogo.", true);
        return;
    }

    const talla = producto.tallas.length > 0 ? producto.tallas[0] : "";
    const color = producto.colores.length > 0 ? producto.colores[0] : "";
    const resultado = agregarAlCarrito(codigo, talla, color, 1);
    mostrarMensaje("mensajeCatalogo", resultado.mensaje, !resultado.ok);
}


// Tarjetas fijas del HTML (Accesorios y Outlet): se completan con el precio
// y el boton "Agregar" del producto guardado. Si el producto fue eliminado
// desde administracion, la tarjeta se oculta.
function prepararTarjetas() {
    const tarjetas = document.querySelectorAll("[data-codigo-tarjeta]");

    tarjetas.forEach(function (tarjeta) {
        const producto = buscarProductoPorCodigo(tarjeta.getAttribute("data-codigo-tarjeta"));
        if (producto === null) {
            tarjeta.hidden = true;
            return;
        }

        const precio = tarjeta.querySelector(".precio-tarjeta");
        if (precio) {
            precio.textContent = formatearPrecio(producto.precio);
        }

        const acciones = tarjeta.querySelector(".acciones-tarjeta");
        if (acciones) {
            acciones.textContent = "";
            acciones.appendChild(crearBotonAgregar(producto.codigo, producto.cantidad));
        }
    });
}


/* ---------------------------------------------------
8. CALCULADORA DE CARRITO - Catálogos (Caballero, Dama, Disfraces)
--------------------------------------------------- */
function calcularTotalCaballero() {
    calcularTotalGeneral("producto-check", "totalCarritoCaballero");
}

function calcularTotalDama() {
    calcularTotalGeneral("producto-check", "totalCarritoDama");
}

function calcularTotalDisfraces() {
    calcularTotalGeneral("producto-check", "totalCarritoDisfraces");
}

function calcularTotalGeneral(claseCheck, idSalida) {
    var casillas = document.getElementsByClassName(claseCheck);
    var total = 0;
    var cantidadSeleccionada = 0;

    for (var i = 0; i < casillas.length; i++) {
        if (casillas[i].checked === true) {
            var precioProducto = Number(casillas[i].getAttribute("data-precio"));
            total = total + precioProducto;
            cantidadSeleccionada = cantidadSeleccionada + 1;
        }
    }

    var salida = document.getElementById(idSalida);
    if (!salida) return;

    if (cantidadSeleccionada === 0) {
        salida.innerHTML = "No has seleccionado ningún producto todavía.";
    } else {
        salida.innerHTML =
            "Seleccionaste " + cantidadSeleccionada + " producto(s). Total aproximado: S/. " + total.toFixed(2);
    }
}


/* ---------------------------------------------------
   INICIO: se ejecuta cuando el HTML ya cargo
--------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
    mostrarAccesorios();
    mostrarCatalogo();
    prepararTarjetas();
});
