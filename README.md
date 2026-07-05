# 🧸 [Amigurumi Joy](https://cefariasf.github.io/amigurumi-joy/)

Bienvenidos a **Amigurumi Joy**, una tienda online dedicada a la venta de amigurumis hechos a mano con amor, detalle y materiales de calidad.

## 🌟 Sobre Nosotros

En **Amigurumi Joy** creamos personajes tejidos únicos, tiernos y personalizados para todas las edades. Cada amigurumi está confeccionado artesanalmente utilizando técnicas de crochet y materiales suaves, resistentes y seguros.

Nuestro objetivo es transformar ideas y personajes adorables en compañeros especiales para regalar, decorar o coleccionar.

---

## 🛍️ Productos Disponibles

En nuestra tienda podrás encontrar:

- 🐻 Ositos y animales tiernos
- 🐝 Abejas y criaturas kawaii
- 🦄 Unicornios mágicos
- 🐹 Capibaras y personajes virales
- 🎀 Muñecos personalizados
- 🎁 Regalos para cumpleaños y eventos

---

## 🚚 Envíos

Realizamos envíos a todo el país mediante correo y servicios de mensajería.

- 📦 Envíos seguros y embalados cuidadosamente
- ⏱️ Tiempo de preparación: 3 a 7 días hábiles
- 📍 Seguimiento del pedido disponible

---

## 💳 Métodos de Pago

Aceptamos:

- Tarjetas de crédito y débito
- Transferencia bancaria
- Mercado Pago
- Billeteras virtuales

---

## 📸 Redes Sociales

Seguinos para conocer nuevos lanzamientos, promociones y diseños exclusivos:

- Instagram
- TikTok
- Pinterest

---

## ✨ Personalizaciones

¿Querés un amigurumi único?

En **Amigurumi Joy** realizamos diseños personalizados basados en:

- Mascotas
- Personajes favoritos
- Colores específicos
- Ideas originales

📩 Contactanos para presupuestos personalizados.

---

## 🛒 Funcionalidades

- **Carrito de compras** con persistencia en localStorage
- **Drawer lateral** para gestionar productos agregados
- **Contador de productos** en tiempo real en el header
- **Validación de formulario** con mensajes de error inline
- **Carga dinámica** de productos desde archivo JSON
- **SEO optimizado**: meta tags, sitemap.xml, robots.txt, lazy loading
- **Accesibilidad**: navegación por teclado, atributos ARIA, textos alternativos descriptivos
- **Diseño responsive**: adaptable a mobile, tablet y desktop

---

## 🧵 Tecnologías Utilizadas

Este e-commerce fue desarrollado utilizando:

- HTML5
- CSS3 (con design tokens y sistema de diseño propio)
- JavaScript (ES6+, vanilla)
- Tailwind CSS (CDN, con plugins forms y container-queries)
- Google Fonts (Quicksand, Plus Jakarta Sans, Material Symbols)
- Formspree para envío de formulario de contacto

---

## 📂 Estructura del Proyecto

```
📁 amigurumi-joy
 ├── index.html          # Página principal (SPA)
 ├── styles.css           # Sistema de diseño + componentes
 ├── script.js            # Lógica de productos, carrito, formulario
 ├── products.json        # Datos de productos
 ├── sitemap.xml          # Mapa del sitio para SEO
 ├── robots.txt           # Reglas de indexación
 ├── README.md
 └── 📁 images/
      ├── osi.jpg         # Osito Abrazo
      ├── cone.jpg        # Conejito Saltarín
      ├── dino.jpg        # Dino Aventurero
      ├── lau.jpeg        # Foto cliente Laura
      ├── davi.jpeg       # Foto cliente David
      ├── gab.jpg         # Foto cliente Sofía
      ├── abj.jpeg        # Poster del video hero
      └── Amigurumi-Joy.mp4  # Video hero
```

---

## 📝 Actualizaciones

### v1.0.0 — Julio 2026

- Implementación del carrito de compras con drawer lateral y persistencia en localStorage
- Contador de productos con badge animado en el header
- Carga dinámica de productos desde `products.json` mediante fetch
- Validación JavaScript del formulario de contacto (nombre, email, mensaje)
- Mensajes de error inline con estilos del sistema de diseño
- Toast de notificación al agregar/quitar productos
- SEO: meta description, Open Graph, Twitter Card, sitemap.xml, robots.txt
- Accesibilidad: alt text descriptivos, lazy loading, navegación por teclado (Escape)
- Atributos ARIA en drawer y elementos interactivos
- Eliminación de enlace duplicado de Material Symbols
- Anclas con smooth scroll para navegación interna
