# Analizador de densidad de palabras clave

**Qué hace:** mide la densidad de palabras clave y de grupos de palabras en un
texto, detecta las más repetidas y avisa cuando quedan fuera del rango de
densidad configurado.

## Cómo se usa

1. Escribe las palabras clave en el primer recuadro, separadas por comas o por
   saltos de línea.
2. Pega el texto que quieres analizar.
3. Ajusta la **densidad mínima** y la **densidad máxima** en porcentaje.
4. Pulsa **Analizar**.
5. Cambia **Cantidad de palabras por grupo** si quieres analizar grupos de dos,
   tres o más palabras en lugar de palabras sueltas.
6. En la tabla de resultados puedes ordenar por palabra o por cantidad.

## Limitaciones conocidas

- Las stopwords están definidas solo para español. Un texto en otro idioma
  contará artículos y preposiciones como palabras normales.
- Mide frecuencia, no relevancia: no valora la intención de búsqueda ni la
  calidad del texto.
- Los grupos de palabras se construyen con palabras consecutivas; los signos de
  puntuación y los saltos de línea pueden separar grupos que en el texto
  original van juntos.
- No guarda el texto ni los resultados: al recargar se pierden.

## Valores configurables

### Stopwords

Están en `script.js`, en el array `stopwords`:

```js
const stopwords = [
    "de", "la", "que", "el", "en", "y", "los", "para",
    ...
];
```

- Añade o elimina palabras entre comillas.
- Escríbelas sin tildes: el texto se normaliza antes de comparar, así que
  `mas` y `más` se tratan igual.

### Rangos de densidad

Están en `index.html`:

```html
<input type="number" id="densidad-minima" value="0.5">
<input type="number" id="densidad-maxima" value="2.5">
```

Cambia los valores `0.5` y `2.5` para ajustar cuándo se marca una palabra como
fuera de rango. Los porcentajes se muestran sobre el total de palabras.

### Palabras por grupo

Está en `index.html`:

```html
<input type="number" id="numero-palabras" value="1">
```

- `1` analiza palabras sueltas.
- `2`, `3`, etc. analizan grupos de ese tamaño.

## Dependencias

Usa `../../js/utilidades.js` para quitar tildes, mayúsculas y puntuación antes
de contar.

## Archivos

- `index.html`: formulario y tablas.
- `analizador.css`: estilos propios.
- `script.js`: cálculo de frecuencias y densidades.

## Volver

[← Volver al portal](../portal/index.html)
