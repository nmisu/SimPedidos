# SimPedidos
Aplicación web frontend en Vanilla JS para la gestión dinámica de un menú y carrito de pedidos.
#  Simulador de Pedidos y Menú Dinámico

Este proyecto es una aplicación web *frontend* desarrollada con **Vanilla JavaScript** para la gestión dinámica del menú de un restaurante y su carrito de compras. Fue diseñado como práctica universitaria para profundizar en la manipulación avanzada del DOM, la gestión del estado y el manejo de eventos en el navegador.

##  Características Principales

* **Renderizado Dinámico:** Generación automática de la interfaz (tablas, categorías e imágenes) a partir de un conjunto de datos estructurados en JavaScript.
* **Gestión de Pedidos:** Lógica de carrito de compras que permite añadir productos, incrementar unidades dinámicamente y eliminar artículos en tiempo real.
* **Simulador de Stock Estocástico:** Implementación de un algoritmo probabilístico que simula el agotamiento aleatorio de los productos al interactuar con ellos, bloqueando visual y funcionalmente el artículo agotado.
* **Sistema de Filtrado:** Filtros interactivos para mostrar u ocultar productos en tiempo real basándose en atributos de datos (`data-tags`), como opciones para alérgenos o dietas (ej. "vegetariano", "lactosa").

##  Tecnologías Utilizadas

* **JavaScript (ES6+):** Lógica de negocio pura (Vanilla JS), *Event Listeners*, manipulación del DOM, uso de estructuras de datos como diccionarios (`{}`) y conjuntos (`Set()`), ejecutado en modo estricto (`"use strict"`).
* **HTML5:** Estructura base del documento.
* **CSS3 & Bootstrap 5:** Estilizado de la interfaz, clases utilitarias y sistema de cuadrícula (*grid*) para un diseño limpio y responsivo.

##  Cómo ejecutar el proyecto

Al ser un proyecto puramente *frontend*, no requiere de instalaciones de dependencias ni de la configuración de un servidor backend.

1. Clona este repositorio en tu equipo local:
   ```bash
   git clone [https://github.com/nmisu/Simulador-Pedidos-JS.git](https://github.com/nmisu/Simulador-Pedidos-JS.git)
