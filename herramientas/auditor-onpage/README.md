# Auditor on-page de código HTML

Esta herramienta revisa los elementos SEO básicos de una página y muestra un
informe fácil de leer, sin necesidad de instalar nada ni usar servicios de pago.

## Qué revisa

- **Título y descripción:** muestra su texto y avisa si son demasiado cortos o
  demasiado largos.
- **Indexación y URL preferida:** detecta si la página indica a los buscadores
  que no debe aparecer y comprueba la URL preferida (canonical), incluidas las
  URLs relativas.
- **Encabezados:** cuenta los títulos principales (H1) y muestra el árbol de
  encabezados del H1 al H6. Avisa si se salta algún nivel.
- **Imágenes:** distingue las que tienen texto alternativo, las que lo tienen
  vacío y las que no tienen el atributo. Las puedes revisar en una tabla.
- **Enlaces:** separa los enlaces internos, externos, las anclas de la propia
  página y otros destinos (por ejemplo, correos electrónicos). También cuenta
  los enlaces con `nofollow`.
- **Idiomas alternativos (hreflang):** indica cuántas etiquetas están completas
  y cuántas incompletas.

Cada resultado lleva un indicador verde (correcto), naranja (revisar) o rojo
(error). Las tablas de imágenes y enlaces se pueden consultar por páginas.

## Cómo se usa

1. Escribe el dominio de la página, por ejemplo `aspasia.es`.
2. Abre la página que quieres revisar en el navegador, pulsa `Ctrl+U`, copia
   todo el código y pégalo en el recuadro de la herramienta.
3. Pulsa **Analizar**.
4. Abre las secciones del informe que te interesen.

## Valores configurables

Las longitudes de referencia están en `script.js`:

```js
textoTitle.length > 60
// ...
"Como referencia orientativa, suele recomendarse una longitud aproximada de 50-60 caracteres."

textoDescription.length > 160
// ...
"La longitud orientativa suele situarse entre 120 y 160 caracteres."
```

- Cambia `60` y `160` para modificar cuándo aparece el aviso.
- Actualiza también el texto del mensaje para que explique el nuevo rango.
- Son referencias orientativas, no errores: la herramienta no bloquea el
  análisis si se superan.

## Limitaciones conocidas

- La herramienta solo ve el código que le pegas. Si una parte de la página se
  crea después en el navegador, puede no aparecer en el informe.
- No comprueba bloqueos que estén en la configuración del servidor ni si Google
  ha indexado realmente la página.
- No comprueba que las etiquetas de idiomas coincidan entre las distintas
  páginas.
- Los enlaces a subdominios del mismo dominio se cuentan como internos (por
  ejemplo, `campus.aspasia.es` si el dominio es `aspasia.es`). Las anclas como
  `#temario` se cuentan aparte.

## Volver

[← Volver al portal](../portal/index.html)
