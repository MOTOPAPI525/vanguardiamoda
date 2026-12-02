# Vanguardia Moda S.A.C. – Tienda virtual (Entrega 4 / Proyecto final)

Taller de Programación Web – Grupo 07. Docente: Rene Alonso Nieto Valencia.

Tienda virtual de calzado, moda, disfraces y accesorios hecha solo con **HTML, CSS y JavaScript** (sin frameworks ni librerías externas). Los datos se guardan en el navegador con `localStorage`.

## Cómo abrirla

1. Copia dentro de esta carpeta tus carpetas **`imagenes/`**, **`audio/`** y **`videos/`** de las entregas anteriores (ver los `LEEME.txt` de cada una: indican los nombres exactos que usa el sitio).
2. Abre `index.html` con doble clic (funciona sin servidor) o con Live Server.

Si todavía no copias las imágenes, el sitio funciona igual; solo se verán los cuadros de imagen vacíos.

## Páginas (15)

| Pública / interna | Archivo | Contenido |
| --- | --- | --- |
| Pública | `index.html` | Inicio: ventana flotante, buscador, destacados, mapa, audio |
| Pública | `dama.html`, `caballero.html`, `disfraces.html` | Catálogos generados desde los productos guardados, con «Agregar» al carrito |
| Pública | `accesorios.html` | Tarjetas, video, tabla (matriz) y cupón de descuento |
| Pública | `outlet.html` | Remates (OUT-01) con «Agregar» al carrito |
| Pública | `promociones.html` | Videos, contador, ofertas relámpago, generador de cupón |
| Pública | `blog.html` | Artículos con «Leer más» y música |
| Pública | `nosotros.html` | Misión, visión, valores y **Trabaja con nosotros** (`#trabaja`) |
| Pública | `atencion_cliente.html` | Tallas (`#tallas`), preguntas (`#preguntas`), cambios (`#cambios`), reclamos (`#reclamos`) |
| Pública | `contacto.html` | Formulario de contacto y mapa |
| Pública | `carrito.html` | Carrito, cupón, resumen y confirmación del pedido |
| Interna | `admin_productos.html` | CRUD de productos, inventario, stock bajo, orden burbuja, movimientos |
| Interna | `admin_pedidos.html` | Consulta, detalle, estado y cancelación de pedidos |
| Interna | `admin_clientes.html` | CRUD de clientes |

Las páginas de administración se enlazan desde el pie de página y **no tienen inicio de sesión** (es un proyecto de práctica; ver `docs/cumplimiento-y-cambios.md`).

## Estructura de carpetas

```
index.html ... (15 páginas HTML)
estilos.css            Estilos (los de las entregas anteriores + sección «Entrega 4» al final)
js/                    17 archivos JavaScript, uno por responsabilidad
fonts/                 Open Sans (licencia OFL) para los títulos
iconos/favicon.svg     Icono de la pestaña
imagenes/ audio/ videos/   Recursos multimedia (copiar los tuyos aquí; ver LEEME.txt)
docs/                  Documentación
```

## Cómo funciona (resumen)

* `clases.js` define `Producto`, `Cliente` y `Pedido`. `datos.js` trae 15 productos iniciales.
* `almacen.js` los guarda y lee de `localStorage` (claves `vm_productos`, `vm_clientes`, `vm_carrito`, `vm_pedidos`, `vm_movimientos`). Los datos iniciales se cargan **solo si no existen**, por eso no se duplican al recargar.
* Los catálogos, el carrito y la administración leen **los mismos productos**: si cambias un precio o stock en administración, se refleja en la tienda.
* El carrito guarda solo código, talla, color y cantidad; el precio se lee siempre del producto.
* Cupón: escribe **`VANGUARDIA`** (mayúsculas o minúsculas) en el carrito o en Accesorios: 10 % de descuento sobre el subtotal, una sola vez.
* Al confirmar un pedido se registra el cliente, se descuenta el stock y se anota el movimiento. Cancelarlo en administración devuelve el stock.

## Volver a los datos de ejemplo

En `admin_productos.html` (parte inferior): botón **Restablecer datos de ejemplo**. También sirve si modificas `js/datos.js`, porque el navegador conserva los datos ya guardados.

## Documentación

* `docs/organizacion-javascript.md` – archivos JS, funciones y páginas que los usan
* `docs/guia-exposicion.md` – explicación para la exposición
* `docs/cumplimiento-y-cambios.md` – qué se conservó, qué se cambió y por qué
* `docs/registro-pruebas.md` – pruebas realizadas y pendientes
