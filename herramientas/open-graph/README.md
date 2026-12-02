# Generador de etiquetas Open Graph

**Qué hace:** genera las etiquetas Open Graph y Twitter Cards de una página y
las previsualiza como tarjetas de LinkedIn, Facebook y X (Twitter).

## Cómo se usa

1. Rellena la URL, el título, la descripción y el nombre de la página.
2. Elige el tipo: **Web** o **Artículo**.
3. Añade una imagen de una de estas dos formas:
   - súbela desde tu equipo con el selector de archivo, o
   - escribe una URL pública de imagen.
4. Pulsa **Generar**.
5. Revisa las pestañas de LinkedIn, Facebook y X.
6. Comprueba el aviso de proporción de la imagen.
7. Pulsa **Copiar código** y pega las etiquetas en el `<head>` de la página.

## Limitaciones conocidas

- La imagen subida desde el equipo solo se usa para la vista previa local. Para
  que las redes la muestren, el código final debe llevar una URL pública.
- Cada red recorta la imagen y muestra los textos de forma distinta; la
  previsualización es una aproximación.
- No sube la imagen, no publica la página y no comprueba cómo la verá cada red.
- Hasta que se elige una imagen, la vista previa puede mostrar un hueco.
- El portapapeles necesita HTTPS o `localhost`; con `file://` puede no funcionar.
- No guarda los datos introducidos.

## Valores configurables

La proporción recomendada está en `script.js`:

```js
if (proporcion < 1.85 || proporcion > 1.96) {
    ...
    "La proporción no es adecuada. Se recomienda 1200 × 630 px.";
}
```

- `1.85` y `1.96` son los límites de proporción aceptados.
- El mensaje y la medida recomendada (`1200 × 630 px`) se pueden cambiar en el
  mismo bloque.
- La comprobación solo afecta al aviso visual: no bloquea la generación del
  código.

## Buenas prácticas

- Usa URLs absolutas para `og:url` y `og:image`.
- La imagen debería ser pública, en formato JPG o PNG y de al menos
  1200 × 630 px.
- El título y la descripción deben coincidir con el contenido real de la página.

## Archivos

- `index.html`: formulario y previsualizaciones.
- `opengraph.css`: estilos de las tarjetas sociales.
- `script.js`: generación de etiquetas, lectura de imagen y proporción.

## Volver

[← Volver al portal](../portal/index.html)
