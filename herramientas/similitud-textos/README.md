# Comparador de similitud entre textos

**Qué hace:** compara dos textos, calcula el porcentaje de similitud a partir de
grupos de palabras coincidentes y resalta los fragmentos comunes.

## Cómo se usa

1. Pega el primer texto en **Texto A**.
2. Pega el segundo texto en **Texto B**.
3. Pulsa **Comparar**.
4. Lee el porcentaje y su interpretación: textos distintos, a revisar o
   similares.
5. Revisa los fragmentos resaltados para ver qué partes coinciden.

## Limitaciones conocidas

- Compara coincidencias literales de grupos de 4 palabras. No detecta
  paráfrasis, sinónimos ni el significado del texto.
- Cambiar el orden de las frases o usar sinónimos reduce la similitud aunque el
  contenido sea el mismo.
- Textos muy largos pueden tardar en procesarse.
- No comprueba Internet ni detecta plagio: solo compara los dos textos pegados.
- No guarda los textos.

## Valores configurables

Los tres valores están en `script.js`:

```js
const PALABRAS_POR_GRUPO = 4;
const LIMITE_DISTINTO = 30;
const LIMITE_REVISAR = 60;
```

- `PALABRAS_POR_GRUPO`: tamaño del grupo que se compara. Un valor más alto exige
  coincidencias más largas y suele bajar el porcentaje.
- `LIMITE_DISTINTO`: por debajo de este porcentaje, el resultado se considera
  distinto.
- `LIMITE_REVISAR`: hasta este porcentaje, el resultado se considera “a
  revisar”; por encima, “similar”.
- Mantén `LIMITE_DISTINTO` menor que `LIMITE_REVISAR`.

## Dependencias

Usa `../../js/utilidades.js` para normalizar mayúsculas, tildes y puntuación
antes de comparar.

## Archivos

- `index.html`: formulario y paneles de resultado.
- `similitud.css`: estilos propios.
- `script.js`: agrupación de palabras, cálculo y resaltado.

## Volver

[← Volver al portal](../portal/index.html)
