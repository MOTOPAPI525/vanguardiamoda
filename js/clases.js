/* ====================================================
   js/clases.js
   Vanguardia Moda S.A.C. - Taller de Programacion Web - Grupo 07
   CLASES DEL NEGOCIO: Producto, Cliente y Pedido
   Se carga primero (antes de datos.js y almacen.js) en las
   paginas que trabajan con productos, clientes o pedidos.
==================================================== */

// Cantidad igual o menor a este numero se considera "stock bajo"
const STOCK_MINIMO = 5;

// Estados por los que puede pasar un pedido
const ESTADOS_PEDIDO = ["Pendiente", "En preparación", "Enviado", "Entregado", "Cancelado"];


/* ---------------------------------------------------
   CLASE PRODUCTO
   Representa un articulo del catalogo (calzado, disfraz,
   accesorio u outlet).
--------------------------------------------------- */
class Producto {
    constructor(codigo, nombre, categoria, subcategoria, precio, cantidad, tallas, colores, descripcion, imagen) {
        this.codigo = codigo;
        this.nombre = nombre;
        this.categoria = categoria;       // dama, caballero, disfraces, accesorios u outlet
        this.subcategoria = subcategoria; // Calzado, Terror, etc.
        this.precio = precio;             // en soles
        this.cantidad = cantidad;         // unidades disponibles (stock)
        this.tallas = tallas;             // arreglo, vacio si no corresponde
        this.colores = colores;           // arreglo, vacio si no corresponde
        this.descripcion = descripcion;
        this.imagen = imagen;             // ruta de la imagen, vacia si no tiene
    }

    // Indica si quedan pocas unidades
    tieneStockBajo() {
        return this.cantidad <= STOCK_MINIMO;
    }

    // Texto del estado del stock
    estadoStock() {
        if (this.cantidad === 0) {
            return "Agotado";
        }
        return this.tieneStockBajo() ? "Stock bajo" : "Normal";
    }

    // Valor del inventario de este producto (precio x cantidad)
    valorInventario() {
        return this.precio * this.cantidad;
    }

    // Resta unidades vendidas
    descontarStock(unidades) {
        this.cantidad = this.cantidad - unidades;
    }

    // Suma unidades devueltas (por ejemplo, al cancelar un pedido)
    reponerStock(unidades) {
        this.cantidad = this.cantidad + unidades;
    }

    // Convierte el producto en una fila de matriz (arreglo bidimensional)
    aFila() {
        return [
            this.codigo,
            this.nombre,
            this.categoria,
            this.precio,
            this.cantidad,
            this.tallas.join(", "),
            this.colores.join(", "),
            this.valorInventario(),
            this.estadoStock()
        ];
    }
}


/* ---------------------------------------------------
   CLASE CLIENTE
   Datos minimos de una persona que compra.
--------------------------------------------------- */
class Cliente {
    constructor(id, nombre, correo, telefono, fechaRegistro) {
        this.id = id;
        this.nombre = nombre;
        this.correo = correo;
        this.telefono = telefono;
        this.fechaRegistro = fechaRegistro; // texto ISO de new Date()
    }

    // Texto corto para mostrar en listas
    resumen() {
        return this.nombre + " (" + this.correo + ")";
    }
}


/* ---------------------------------------------------
   CLASE PEDIDO
   Compra confirmada desde el carrito. Guarda una copia de los
   datos del cliente y de cada linea para que el historial no
   cambie aunque despues se edite el producto.
   lineas: [{ codigo, nombre, talla, color, cantidad, precioUnitario, subtotal }]
--------------------------------------------------- */
class Pedido {
    constructor(codigo, cliente, lineas, subtotal, descuento, total, estado, fecha) {
        this.codigo = codigo;
        this.cliente = cliente; // { id, nombre, correo, telefono }
        this.lineas = lineas;
        this.subtotal = subtotal;
        this.descuento = descuento;
        this.total = total;
        this.estado = estado;
        this.fecha = fecha;
    }

    // Suma de unidades de todas las lineas
    totalUnidades() {
        let unidades = 0;
        for (let i = 0; i < this.lineas.length; i++) {
            unidades = unidades + this.lineas[i].cantidad;
        }
        return unidades;
    }

    // Un pedido entregado o ya cancelado no se puede cancelar
    puedeCancelarse() {
        return this.estado !== "Cancelado" && this.estado !== "Entregado";
    }
}
