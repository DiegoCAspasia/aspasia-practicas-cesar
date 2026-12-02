# Calculadora de tiempo de lectura y métricas de texto

**Qué hace:** calcula el tiempo de lectura y las métricas básicas de un texto:
caracteres con y sin espacios, palabras, frases y párrafos.

## Cómo se usa

1. Pega el texto en el recuadro **Texto a analizar**.
2. Elige la velocidad de lectura: lenta (180 ppm), media (230 ppm) o rápida
   (280 ppm).
3. Las métricas se actualizan mientras escribes.
4. Pulsa **Copiar métricas al portapapeles** si quieres reutilizarlas.

## Limitaciones conocidas

- Es una estimación basada en una velocidad media; no mide comprensión ni
  legibilidad.
- Las frases se detectan por los signos `.`, `?` y `!`; las abreviaturas o los
  decimales pueden alterar el conteo.
- No guarda el texto: al recargar la página se pierde.
- El botón de copiar necesita HTTPS o `localhost`; abriendo el archivo con
  `file://` puede no funcionar.

## Valores configurables

Las velocidades están en `index.html`, dentro de `<select id="velocidad">`:

```html
<option value="180">Lenta (180 ppm)</option>
<option value="230" selected>Media (230 ppm)</option>
<option value="280">Rápida (280 ppm)</option>
```

- Para añadir una velocidad, duplica una línea y cambia el valor y el texto.
- Para cambiar la opción seleccionada por defecto, mueve `selected` a otra
  opción.

## Archivos

- `index.html`: estructura y controles.
- `calculadora.css`: estilos propios.
- `script.js`: cálculo de métricas y copiado.

## Volver

[← Volver al portal](../portal/index.html)
