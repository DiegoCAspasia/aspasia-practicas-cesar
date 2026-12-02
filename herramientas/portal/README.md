# Portal de herramientas

**Qué hace:** reúne las nueve herramientas del curso en una única página con
tarjetas de acceso. Cada tarjeta muestra el nombre, una descripción breve y la
categoría, y lleva a la herramienta al hacer clic en cualquier parte de ella.

## Cómo se usa

1. Abre `index.html` desde el navegador o entra en la URL publicada.
2. Localiza la herramienta que necesites por su nombre o por la categoría
   (Contenido, SEO, Redes sociales o Técnico).
3. Pulsa sobre la tarjeta para abrir la herramienta.
4. Desde cada herramienta puedes volver al portal con el enlace **Volver al
   portal**.

No necesita JavaScript: funciona aunque el navegador lo tenga desactivado.

## Cómo añadir o modificar una tarjeta

Las tarjetas están en `index.html`, dentro de `<ul class="portal-grid">`. Cada
una sigue esta estructura:

```html
<li>
    <article class="portal-card">
        <span class="portal-badge">SEO</span>
        <h2>
            <a class="portal-link" href="../nombre-herramienta/index.html">
                Nombre de la herramienta
            </a>
        </h2>
        <p class="portal-desc">
            Descripción en una frase.
        </p>
        <span class="portal-cta" aria-hidden="true">Abrir herramienta →</span>
    </article>
</li>
```

- Copia un bloque `<li>` completo y cambia la categoría, el nombre, la
  descripción y el `href`.
- El enlace debe ser relativo a esta carpeta, por ejemplo
  `../tiempo-lectura/index.html`.
- Mantén un solo enlace por tarjeta: el CSS estira ese enlace para que toda la
  tarjeta sea clicable.
- Las categorías actuales son `Contenido`, `SEO`, `Redes sociales` y `Técnico`.

## Diseño

Los estilos están en `portal.css` y se apoyan en `../../css/base.css`, que no se
modifica.

- Tres columnas en escritorio (a partir de 1000 px).
- Dos columnas en tablet (650–999 px).
- Una columna en móvil (menos de 650 px).
- Efecto de elevación y foco visible en las tarjetas.
- Respeta `prefers-reduced-motion`.

## Limitaciones conocidas

- No tiene buscador ni filtros por categoría; las tarjetas se recorren visualmente.
- El contenido es estático: para añadir una herramienta hay que editar el HTML.
- Los enlaces son relativos porque el sitio se publica en un subdirectorio. No
  uses rutas que empiecen por `/`.
- El portal no comprueba el estado de las herramientas ni ejecuta pruebas sobre
  ellas.

## Publicación

El portal se publica con el resto del repositorio en GitHub Pages, desde la rama
`main` y la raíz del proyecto. No hay compilación ni dependencias que instalar.

URL publicada:

```text
https://diegocaspasia.github.io/aspasia-practicas-cesar/herramientas/portal/
```

Para actualizarlo, sube los cambios a `main` y espera a que GitHub Pages
regenere el sitio.

## Valores configurables

No hay valores de configuración funcionales. Los únicos valores ajustables son
los puntos de ruptura del grid en `portal.css`:

```css
@media (max-width: 999px) { ... }
@media (max-width: 649px) { ... }
```

Cambia esos anchos si quieres que el portal pase a dos o una columna antes o
después.

## Archivos

- `index.html`: tarjetas y estructura del portal.
- `portal.css`: rejilla, tarjetas y estilos propios.

## Volver

[← Volver al inicio del repositorio](../../README.md)
