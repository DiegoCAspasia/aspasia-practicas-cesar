# Previsualizador de resultados en Google (SERP snippet)

**Qué hace:** simula cómo se verán el título, la URL y la descripción de una
página en los resultados de Google, en escritorio y en móvil, y avisa cuando se
acercan o superan los límites de píxeles.

## Cómo se usa

1. Escribe la URL de la página.
2. Escribe el título.
3. Escribe la descripción.
4. Alterna entre las pestañas **Escritorio** y **Móvil**.
5. Revisa las barras de progreso: se ponen en aviso al acercarse al límite y en
   rojo al superarlo. El texto que no cabe se recorta por palabras.

## Limitaciones conocidas

- Los límites son orientativos: Google los cambia de vez en cuando y varían
  según el dispositivo y el tipo de resultado.
- La simulación usa la fuente Arial y un ancho fijo; el resultado real puede
  cambiar por tipografía, idioma o fragmentos enriquecidos.
- No consulta Google ni comprueba que la URL exista o esté indexada.
- El favicon de ejemplo se carga desde Google; sin conexión no se muestra.
- No guarda los datos introducidos.

## Valores configurables

Los límites están en `script.js`:

```js
const limites = {
    desktop: { titulo: 580, descripcion: 920 },
    mobile: { titulo: 580, descripcion: 720 }
};
```

Los valores están en píxeles. Si cambias los límites, ajusta también las fuentes
de medición para que la simulación siga siendo coherente:

```js
const fuentes = {
    titulo: "20px Arial",
    descripcion: "14px Arial"
};
```

- `titulo`: ancho máximo del título.
- `descripcion`: ancho máximo de la descripción.
- `desktop` y `mobile`: límites para cada pestaña.

## Archivos

- `index.html`: formulario y snippets de ejemplo.
- `snippets.css`: estilos de la previsualización.
- `script.js`: medición con `canvas`, recorte y barras de progreso.

## Volver

[← Volver al portal](../portal/index.html)
