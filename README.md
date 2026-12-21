# Práctica: Introducción a Bootstrap y Tailwind

Web hecha con Express y EJS (express-generator) que muestra el mismo contenido (header, listado de tarjetas y footer) maquetado dos veces: una con Bootstrap y otra con Tailwind. Las dos vistas reciben los mismos datos de `data/club.json` a través de `data/data.js`. Ambos frameworks se cargan por CDN.

## Cómo arrancar el proyecto

Requisitos: Node.js y npm instalados.

```bash
git clone https://github.com/OmarTagnaout/practica-bootstrap-tailwind.git
cd practica-bootstrap-tailwind
npm install
npm start
```

- Versión Bootstrap: http://localhost:3000/bootstrap
- Versión Tailwind: http://localhost:3000/tailwind

## CSS propio

No se ha usado ninguna línea de CSS propio: todo el diseño está hecho con clases de los frameworks.

## Comparativa

Con Bootstrap me resultó más cómodo montar la estructura rápido: `container`, `row-cols-*` y `card` resuelven la rejilla y las tarjetas con muy pocas clases.
Con Tailwind fue más cómodo el control fino: cada espaciado, color o borde se decide directamente en el HTML, sin depender de cómo esté diseñado un componente.
La diferencia principal es que Bootstrap da componentes ya hechos (una `card` trae padding, borde y radio), mientras que Tailwind solo da clases utilitarias y el componente lo construyes tú combinándolas.
Un problema que encontré es que, en Tailwind v4, los puntos de corte personalizados deben ir en la misma unidad que los suyos (`rem`); si no, se ordenan mal y la rejilla no cambia de columnas cuando debe.
En resumen: Bootstrap es más rápido para prototipar y Tailwind da más libertad para un diseño propio.