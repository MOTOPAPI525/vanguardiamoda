/* ====================================================
   js/admin-clientes.js
   Vanguardia Moda S.A.C. - Taller de Programacion Web - Grupo 07
   ADMINISTRACION DE CLIENTES (admin_clientes.html)
   Registrar, buscar, editar, eliminar y mostrar clientes.
   Solo se piden los datos necesarios: nombre, correo y telefono.
   Se carga en: admin_clientes.html
==================================================== */

let listaClientes = [];  // clientes guardados
let idEnEdicion = "";    // id del cliente que se esta editando ("" = ninguno)


/* ---------------------------------------------------
   1. TABLA
--------------------------------------------------- */

// Cuenta cuantos pedidos tiene un cliente
function contarPedidosDeCliente(idCliente, pedidos) {
    let cantidad = 0;
    for (let i = 0; i < pedidos.length; i++) {
        if (pedidos[i].cliente.id === idCliente) {
            cantidad = cantidad + 1;
        }
    }
    return cantidad;
}

function mostrarClientes(lista) {
    const cuerpo = document.getElementById("cuerpoClientes");
    const pedidos = cargarPedidos();
    cuerpo.textContent = "";

    for (let i = 0; i < lista.length; i++) {
        const c = lista[i];
        const datos = [c.id, c.nombre, c.correo, c.telefono, formatearFecha(c.fechaRegistro), contarPedidosDeCliente(c.id, pedidos)];

        const fila = document.createElement("tr");
        for (let j = 0; j < datos.length; j++) {
            const celda = document.createElement("td");
            celda.textContent = datos[j];
            fila.appendChild(celda);
        }

        // Botones Editar y Eliminar
        const celdaAcciones = document.createElement("td");

        const botonEditar = document.createElement("button");
        botonEditar.type = "button";
        botonEditar.className = "boton-tabla";
        botonEditar.textContent = "Editar";
        botonEditar.addEventListener("click", function () {
            editarCliente(c.id);
        });

        const botonEliminar = document.createElement("button");
        botonEliminar.type = "button";
        botonEliminar.className = "boton-tabla boton-peligro";
        botonEliminar.textContent = "Eliminar";
        botonEliminar.addEventListener("click", function () {
            eliminarCliente(c.id);
        });

        celdaAcciones.appendChild(botonEditar);
        celdaAcciones.appendChild(botonEliminar);
        fila.appendChild(celdaAcciones);
        cuerpo.appendChild(fila);
    }

    if (lista.length === 0) {
        const fila = document.createElement("tr");
        const celda = document.createElement("td");
        celda.colSpan = 7;
        celda.textContent = "No hay clientes para mostrar.";
        fila.appendChild(celda);
        cuerpo.appendChild(fila);
    }
}


/* ---------------------------------------------------
   2. FORMULARIO
--------------------------------------------------- */

// Revisa los datos; devuelve el texto del error o "" si todo esta bien
function validarDatosCliente(nombre, correo, telefono) {
    if (nombre.length < 3) {
        return "El nombre debe tener al menos 3 letras.";
    }
    if (correo.indexOf("@") === -1 || correo.indexOf(".") === -1) {
        return "Ingresa un correo válido.";
    }
    if (telefono.length !== 9 || isNaN(Number(telefono))) {
        return "El teléfono debe tener 9 dígitos.";
    }

    // El correo identifica al cliente, no puede repetirse
    const repetido = listaClientes.findIndex(function (c) {
        return c.correo.toLowerCase() === correo.toLowerCase() && c.id !== idEnEdicion;
    });
    if (repetido !== -1) {
        return "Ya existe un cliente con ese correo.";
    }
    return "";
}

function limpiarFormularioCliente() {
    document.getElementById("formCliente").reset();
    document.getElementById("btnIngresarCliente").hidden = false;
    document.getElementById("btnGuardarCliente").hidden = true;
    document.getElementById("btnCancelarCliente").hidden = true;
    idEnEdicion = "";
}


/* ---------------------------------------------------
   3. REGISTRAR, EDITAR Y ELIMINAR
--------------------------------------------------- */
function ingresarCliente() {
    const nombre = document.getElementById("cliNombre").value.trim();
    const correo = document.getElementById("cliCorreo").value.trim();
    const telefono = document.getElementById("cliTelefono").value.trim();

    const error = validarDatosCliente(nombre, correo, telefono);
    if (error !== "") {
        mostrarMensaje("mensajeCliente", error, true);
        return;
    }

    const nuevo = new Cliente(generarIdCliente(), nombre, correo, telefono, new Date().toISOString());
    listaClientes.push(nuevo);
    guardarClientes(listaClientes);

    limpiarFormularioCliente();
    mostrarClientes(listaClientes);
    mostrarMensaje("mensajeCliente", "Cliente " + nuevo.id + " registrado.", false);
}

function editarCliente(id) {
    const indice = listaClientes.findIndex(function (c) {
        return c.id === id;
    });
    const c = listaClientes[indice];

    document.getElementById("cliNombre").value = c.nombre;
    document.getElementById("cliCorreo").value = c.correo;
    document.getElementById("cliTelefono").value = c.telefono;

    idEnEdicion = id;
    document.getElementById("btnIngresarCliente").hidden = true;
    document.getElementById("btnGuardarCliente").hidden = false;
    document.getElementById("btnCancelarCliente").hidden = false;
    mostrarMensaje("mensajeCliente", "Editando " + id + ". Cambia los datos y pulsa «Guardar cambios».", false);
}

function guardarCambiosCliente() {
    const nombre = document.getElementById("cliNombre").value.trim();
    const correo = document.getElementById("cliCorreo").value.trim();
    const telefono = document.getElementById("cliTelefono").value.trim();

    const error = validarDatosCliente(nombre, correo, telefono);
    if (error !== "") {
        mostrarMensaje("mensajeCliente", error, true);
        return;
    }

    const indice = listaClientes.findIndex(function (c) {
        return c.id === idEnEdicion;
    });
    listaClientes[indice].nombre = nombre;
    listaClientes[indice].correo = correo;
    listaClientes[indice].telefono = telefono;
    guardarClientes(listaClientes);

    limpiarFormularioCliente();
    mostrarClientes(listaClientes);
    mostrarMensaje("mensajeCliente", "Cambios guardados.", false);
}

function eliminarCliente(id) {
    if (!confirm("Deseas eliminar al cliente " + id + "? Sus pedidos se conservan en el historial.")) {
        return;
    }

    const indice = listaClientes.findIndex(function (c) {
        return c.id === id;
    });
    listaClientes.splice(indice, 1);
    guardarClientes(listaClientes);

    if (idEnEdicion === id) {
        limpiarFormularioCliente();
    }
    mostrarClientes(listaClientes);
    mostrarMensaje("mensajeListaClientes", "Cliente " + id + " eliminado.", false);
}


/* ---------------------------------------------------
   4. BUSCAR
--------------------------------------------------- */
function buscarClientes() {
    const texto = document.getElementById("txtBuscarCliente").value.trim().toLowerCase();
    if (texto === "") {
        mostrarMensaje("mensajeListaClientes", "Escribe un nombre o correo para buscar.", true);
        return;
    }

    const encontrados = listaClientes.filter(function (c) {
        return c.nombre.toLowerCase().includes(texto) || c.correo.toLowerCase().includes(texto);
    });

    mostrarClientes(encontrados);
    mostrarMensaje("mensajeListaClientes", encontrados.length + " resultado(s) para «" + texto + "».", encontrados.length === 0);
}

function mostrarTodosClientes() {
    document.getElementById("txtBuscarCliente").value = "";
    mostrarClientes(listaClientes);
    mostrarMensaje("mensajeListaClientes", "", false);
}


/* ---------------------------------------------------
   INICIO: se ejecuta cuando el HTML ya cargo
--------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
    listaClientes = cargarClientes();
    mostrarClientes(listaClientes);

    document.getElementById("btnIngresarCliente").addEventListener("click", ingresarCliente);
    document.getElementById("btnGuardarCliente").addEventListener("click", guardarCambiosCliente);
    document.getElementById("btnCancelarCliente").addEventListener("click", function () {
        limpiarFormularioCliente();
        mostrarMensaje("mensajeCliente", "", false);
    });
    document.getElementById("btnBuscarCliente").addEventListener("click", buscarClientes);
    document.getElementById("btnMostrarClientes").addEventListener("click", mostrarTodosClientes);
});
