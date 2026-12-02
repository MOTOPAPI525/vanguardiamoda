/* ====================================================
   js/datos.js
   Vanguardia Moda S.A.C. - Taller de Programacion Web - Grupo 07
   DATOS INICIALES de la tienda.
   Son los 15 productos que ya existian en los catalogos de las
   entregas anteriores (mismos codigos, nombres, precios, tallas e
   imagenes). Solo se agregaron: cantidad inicial (stock), descripcion
   corta y, en los disfraces, los colores. Esos tres datos son de
   ejemplo y se pueden editar desde Administracion.
   Se usan UNA sola vez: almacen.js los copia a localStorage la
   primera vez que se abre la tienda.
==================================================== */

const productosIniciales = [
    // ----- Dama -----
    { codigo: "DAM-001", nombre: "Tacon Elegante", categoria: "dama", subcategoria: "Calzado", precio: 135.00, cantidad: 12,
      tallas: ["35", "36", "37", "38"], colores: ["Negro"],
      descripcion: "Tacon de diseno elegante para dama.", imagen: "imagenes/tacon-elegante.jpg" },
    { codigo: "DAM-002", nombre: "Sandalia de Cuero", categoria: "dama", subcategoria: "Calzado", precio: 120.00, cantidad: 8,
      tallas: ["36", "37", "38", "39"], colores: ["Marron"],
      descripcion: "Sandalia de cuero comoda para el dia a dia.", imagen: "imagenes/sandalia-cuero.jpg" },
    { codigo: "DAM-003", nombre: "Botin Casual", categoria: "dama", subcategoria: "Calzado", precio: 165.00, cantidad: 10,
      tallas: ["35", "37", "38", "39"], colores: ["Beige"],
      descripcion: "Botin casual para cualquier ocasion.", imagen: "imagenes/botin-casual.jpg" },

    // ----- Caballero -----
    { codigo: "CAB-001", nombre: "Zapato Oxford Formal", categoria: "caballero", subcategoria: "Calzado", precio: 150.00, cantidad: 15,
      tallas: ["39", "40", "41", "42"], colores: ["Negro"],
      descripcion: "Modelo formal para caballero.", imagen: "imagenes/zapato-oxford.jpg" },
    { codigo: "CAB-002", nombre: "Botin de Cuero", categoria: "caballero", subcategoria: "Calzado", precio: 185.00, cantidad: 4,
      tallas: ["40", "41", "43"], colores: ["Marron"],
      descripcion: "Botin de cuero resistente.", imagen: "imagenes/botin-cuero.jpg" },

    // ----- Disfraces -----
    { codigo: "DIS-001", nombre: "Disfraz de Superheroe", categoria: "disfraces", subcategoria: "Superheroes", precio: 120.00, cantidad: 6,
      tallas: ["S", "M", "L", "XL"], colores: ["Rojo", "Azul"],
      descripcion: "Ideal para eventos y fiestas.", imagen: "imagenes/disfraz-superheroe.jpg" },
    { codigo: "DIS-002", nombre: "Disfraz de Pirata", categoria: "disfraces", subcategoria: "Aventura", precio: 110.00, cantidad: 9,
      tallas: ["S", "M", "L"], colores: ["Negro", "Marron"],
      descripcion: "Disfraz de pirata para fiestas tematicas.", imagen: "imagenes/disfraz-pirata.jpg" },
    { codigo: "DIS-003", nombre: "Disfraz de Princesa", categoria: "disfraces", subcategoria: "Fantasia", precio: 115.00, cantidad: 7,
      tallas: ["S", "M", "L"], colores: ["Rosado", "Celeste"],
      descripcion: "Disfraz de princesa para ninas y eventos escolares.", imagen: "imagenes/disfraz-princesa.jpg" },
    { codigo: "DIS-004", nombre: "Disfraz de Vampiro", categoria: "disfraces", subcategoria: "Terror", precio: 125.00, cantidad: 3,
      tallas: ["M", "L", "XL"], colores: ["Negro"],
      descripcion: "Disfraz de vampiro para Halloween.", imagen: "imagenes/disfraz-vampiro.jpg" },

    // ----- Accesorios -----
    { codigo: "ACC-001", nombre: "Cinturón de Cuero", categoria: "accesorios", subcategoria: "Accesorios de vestir", precio: 45.00, cantidad: 20,
      tallas: [], colores: ["Negro"],
      descripcion: "Cinturon de cuero para vestir.", imagen: "imagenes/cinturon-cuero.jpg" },
    { codigo: "ACC-002", nombre: "Cartera de Dama", categoria: "accesorios", subcategoria: "Accesorios de vestir", precio: 89.90, cantidad: 10,
      tallas: [], colores: ["Rojo"],
      descripcion: "Cartera de dama para el dia a dia.", imagen: "imagenes/cartera-dama.jpg" },
    { codigo: "ACC-003", nombre: "Bufanda de Invierno", categoria: "accesorios", subcategoria: "Accesorios de vestir", precio: 39.90, cantidad: 14,
      tallas: [], colores: ["Azul"],
      descripcion: "Bufanda abrigadora para el invierno.", imagen: "imagenes/bufanda-invierno.jpg" },
    { codigo: "ACC-004", nombre: "Gorro de Lana", categoria: "accesorios", subcategoria: "Accesorios de vestir", precio: 29.90, cantidad: 25,
      tallas: [], colores: ["Verde"],
      descripcion: "Gorro de lana para el frio.", imagen: "" },
    { codigo: "ACC-005", nombre: "Correa para Reloj", categoria: "accesorios", subcategoria: "Accesorios de vestir", precio: 25.00, cantidad: 18,
      tallas: [], colores: ["Marrón"],
      descripcion: "Correa de repuesto para reloj.", imagen: "" },

    // ----- Outlet -----
    { codigo: "OUT-01", nombre: "Zapatilla Urbana Descontinuada", categoria: "outlet", subcategoria: "Calzado", precio: 69.90, cantidad: 5,
      tallas: ["41"], colores: [],
      descripcion: "Ultimo par a precio de costo.", imagen: "imagenes/zapatilla-outlet.jpg" }
];
