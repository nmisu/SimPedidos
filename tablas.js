"use strict"; // Modo estricto para evitar errores comunes

// Cantidad que define la probabilidad de que un producto se agote
let simula_agotados = 3; // 0 = sin simulación, mayor valor = menor probabilidad de agotamiento

// Validación de la variable
if (!Number.isInteger(simula_agotados) || simula_agotados < 0) {
  throw new Error("La variable simula_agotados debe ser un número entero positivo.");
}

// Conjunto para almacenar productos agotados
let productosAgotados = new Set();

// Lista de categorías y productos con etiquetas
let lista_menu = [
  ["Hamburguesas",
    { nombre: "Cheeseburguer", tags: ["lactosa"] },
    { nombre: "Doble Cheeseburguer", tags: ["lactosa"]},
    { nombre: "Crispy Chicken", tags: []},
    { nombre: "Doble chickenburguer",tags: []},
    { nombre: "Chickenburguer", tags: []},
    { nombre: "Burguer con huevo", tags: []},
    { nombre: "Burguer con aguacate", tags: ["vegetariano"] },
    { nombre: "Burguer con bacon", tags: ["cerdo"] }
  ],
  ["Pizzas",
    { nombre: "Margarita", tags: ["gluten", "vegetariano"] },
    { nombre: "Pepperoni", tags: ["cerdo"] },
    { nombre: "Hawaiana", tags: []},
    { nombre: "4 Quesos", tags: ["lactosa, vegetariano"] },
    { nombre: "Vegetariana", tags: ["vegetariano"] },
    { nombre: "Pollo bbq", tags: []},
    { nombre: "Jamón y queso", tags: ["cerdo", "lactosa"] },
    { nombre: "Marinera", tags: []},
    { nombre: "6 Quesos", tags: ["lactosa"] },
    { nombre: "Trufa y Queso", tags: ["lactosa"] }
  ],
  ["Kebabs",
    { nombre: "Durum", tags: []},
    { nombre: "Durum doble", tags: []},
    { nombre: "Durum queso cabra", tags: ["lactosa"] },
    { nombre: "Kebab", tags: []},
    { nombre: "Kebab doble", tags: [] },
    { nombre: "Kebab queso cabra", tags: ["lactosa"] },
    { nombre: "Plato kebab", tags: [] },
    { nombre: "Plato con arroz y patatas", tags: [] },
    { nombre: "Box Kebab", tags: [] },
    { nombre: "Lahmacun", tags: [] }
  ]
];

// Objeto para almacenar los pedidos
let pedidos = {};

// Elimina tildes y caracteres no válidos de los nombres (para imágenes)
function limpiarNombre(nombre) {
  return nombre
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "")
    .replace(/[^a-zA-Z0-9]/g, "");
}

// Crea un icono (imagen) de categoría
function crearIconoCat(nombre, tipo = "") {
  let img = document.createElement("img");
  let nombreLimpio = limpiarNombre(nombre);
  img.src = `images/${tipo}${nombreLimpio}.png`;
  img.alt = nombre;
  img.style.width = "200px";
  img.style.height = "200px";
  img.style.marginRight = "20px";
  return img;
}

// Crea un icono (imagen) de producto
function crearIconoProducto(nombre, tipo = "") {
  let img = document.createElement("img");
  let nombreLimpio = limpiarNombre(nombre);
  img.src = `images/${tipo}${nombreLimpio}.png`;
  img.alt = nombre;
  img.style.width = "100px";
  img.style.height = "100px";
  img.style.marginRight = "6px";
  return img;
}

// Crea una tabla HTML para productos o pedidos
function crearTabla(titulo) {
  let tabla = document.createElement("table");
  tabla.className = "table table-striped table-bordered mb-4";
  tabla.id = `tabla-${titulo.replace(/\s+/g, "")}`;

  let thead = document.createElement("thead");
  let tr = document.createElement("tr");

  if (titulo.startsWith("Pedidos")) {
    // Tabla de pedidos: Unidades, Producto, Acción
    let thUnidades = document.createElement("th");
    thUnidades.textContent = "Unidades";
    let thProducto = document.createElement("th");
    thProducto.textContent = "Producto";
    let thAccion = document.createElement("th");
    thAccion.textContent = "Acción";
    tr.appendChild(thUnidades);
    tr.appendChild(thProducto);
    tr.appendChild(thAccion);
  } else {
    // Tabla de productos: solo un encabezado con imagen y texto
    let th = document.createElement("th");
    th.className = "text-center";
    th.colSpan = 1;

    let span = document.createElement("span");
    span.style.display = "inline-flex";
    span.style.alignItems = "center";

    span.appendChild(crearIconoCat(titulo, "Cat_"));
    span.appendChild(document.createTextNode(titulo));
    th.appendChild(span);

    tr.appendChild(th);
  }

  thead.appendChild(tr);
  tabla.appendChild(thead);

  let tbody = document.createElement("tbody");
  tabla.appendChild(tbody);

  return tabla;
}

// Genera un identificador único para un producto
function productoAgotado(categoria, producto) {
  return `${categoria}::${producto}`;
}

// Comprueba si el producto está agotado
function estaAgotado(categoria, producto) {
  return productosAgotados.has(productoAgotado(categoria, producto));
}

// Marca visualmente un producto como agotado
function marcarAgotado(celda, nombreCategoria, productoNombre) {
  const clave = productoAgotado(nombreCategoria, productoNombre);
  productosAgotados.add(clave);

  const mensaje = document.createElement("div");
  mensaje.textContent = "¡Producto agotado!";
  mensaje.className = "text-danger font-weight-bold mt-2";
  celda.appendChild(mensaje);

  const img = celda.querySelector("img");
  if (img) {
    console.log(`Cambiando imagen de ${img.alt} a imagen de agotado`);
    img.src = `images/producto_agotado.png`;
  }
  
  celda.style.pointerEvents = "none";
  celda.style.opacity = "0.6";
}

// Simula el agotamiento aleatorio de un producto
function intentarAgotar(categoria, producto, celda) {
  if (simula_agotados === 0 || estaAgotado(categoria, producto)) return;

  const numero = Math.floor(Math.random() * simula_agotados) + 1;
  if (numero === 1) {
    marcarAgotado(celda, categoria, producto);
  }
}

// Genera todas las tablas dinámicamente
function generarTablas(lista) {
  let contenedorProductos = document.getElementById("contenedor-productos");
  let contenedorPedidos = document.getElementById("contenedor-pedidos");

  for (let categoria of lista) {
    let nombreCategoria = categoria[0];
    let productos = categoria.slice(1);

    // Tabla de productos
    let tablaProductos = crearTabla(nombreCategoria);
    let tbodyProd = tablaProductos.querySelector("tbody");

    for (let producto of productos) {
      let fila = document.createElement("tr");
      let celda = document.createElement("td");
      celda.classList.add("producto");
      celda.dataset.tags = producto.tags.join(",");

      let span = document.createElement("span");
      span.style.display = "inline-flex";
      span.style.alignItems = "center";

      let icono = crearIconoProducto(producto.nombre);
      span.appendChild(icono);
      span.appendChild(document.createTextNode(producto.nombre));
      celda.appendChild(span);

      // Al hacer clic, añade a pedidos y simula agotamiento
      celda.addEventListener("click", () => {
        if (estaAgotado(nombreCategoria, producto.nombre)) return;
        agregarAPedidos(nombreCategoria, producto.nombre);
        intentarAgotar(nombreCategoria, producto.nombre, celda);
      });

      fila.appendChild(celda);
      tbodyProd.appendChild(fila);
    }

    contenedorProductos.appendChild(tablaProductos);

    // Tabla de pedidos vacía por categoría
    let tablaPedidos = crearTabla("Pedidos " + nombreCategoria);
    contenedorPedidos.appendChild(tablaPedidos);
    pedidos[nombreCategoria] = {};
  }
}

// Añade un producto a la tabla de pedidos
function agregarAPedidos(categoria, producto) {
  let tablaPedidos = document.getElementById(`tabla-Pedidos${categoria.replace(/\s+/g, "")}`);
  if (!tablaPedidos) return;

  let tbody = tablaPedidos.querySelector("tbody");
  let categoriaPedidos = pedidos[categoria];

  if (categoriaPedidos[producto]) {
    // Ya existe, aumenta la cantidad
    categoriaPedidos[producto].cantidad += 1;
    categoriaPedidos[producto].celdaCantidad.textContent = categoriaPedidos[producto].cantidad;
  } else {
    // Nuevo producto en pedidos
    let fila = document.createElement("tr");

    let celdaCantidad = document.createElement("td");
    celdaCantidad.textContent = "1";

    let celdaProducto = document.createElement("td");
    celdaProducto.textContent = producto;

    let celdaBorrar = document.createElement("td");
    let boton = document.createElement("button");
    boton.innerHTML = "Borrar";
    boton.className = "btn btn-danger btn-sm";
    boton.addEventListener("click", () => eliminarProductoDePedido(categoria, producto, fila));
    celdaBorrar.appendChild(boton);

    fila.appendChild(celdaCantidad);
    fila.appendChild(celdaProducto);
    fila.appendChild(celdaBorrar);
    tbody.appendChild(fila);

    // Guardamos referencia
    categoriaPedidos[producto] = {
      cantidad: 1,
      fila: fila,
      celdaCantidad: celdaCantidad
    };
  }
}

// Reduce cantidad o elimina producto de la tabla de pedidos
function eliminarProductoDePedido(categoria, producto, fila) {
  let categoriaPedidos = pedidos[categoria];
  if (!categoriaPedidos[producto]) return;

  if (categoriaPedidos[producto].cantidad > 1) {
    categoriaPedidos[producto].cantidad -= 1;
    categoriaPedidos[producto].celdaCantidad.textContent = categoriaPedidos[producto].cantidad;
  } else {
    fila.remove();
    delete categoriaPedidos[producto];
  }
}

// Muestra u oculta productos con un tag concreto
function toggleProductosPorTag(tag, boton) {
  let productos = document.querySelectorAll(".producto");
  let ocultando = boton.dataset.ocultando === "true";

  productos.forEach(p => {
    let tags = p.dataset.tags.split(",");
    if (tags.includes(tag)) {
      p.parentElement.style.display = ocultando ? "" : "none";
    }
  });

  boton.textContent = ocultando ? `Ocultar productos con ${tag}` : `Mostrar productos con ${tag}`;
  boton.dataset.ocultando = (!ocultando).toString();
}

// Crea botones para filtrar por etiquetas
function crearBotonesFiltros() {
  let contenedor = document.createElement("div");
  contenedor.className = "mb-4";

  let filtros = ["lactosa", "vegetariano", "cerdo"];

  filtros.forEach(tag => {
    let boton = document.createElement("button");
    boton.textContent = `Ocultar productos con ${tag}`;
    boton.className = "btn btn-secondary mr-2 mb-2";
    boton.dataset.ocultando = "false";

    boton.addEventListener("click", () => toggleProductosPorTag(tag, boton));
    contenedor.appendChild(boton);
  });

  document.querySelector(".container").prepend(contenedor);
}

// Al cargar la página, genera las tablas y los filtros
document.addEventListener("DOMContentLoaded", function () {
  generarTablas(lista_menu);
  crearBotonesFiltros();
});
