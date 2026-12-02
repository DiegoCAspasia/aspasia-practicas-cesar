# Constructor de plantillas HTML para blog

**Qué hace:** construye una entrada de blog a partir de bloques (H2, H3,
párrafo, lista, imagen y CTA), permite reordenarlos, genera un índice y produce
el HTML listo para copiar.

## Cómo se usa

1. Escribe el **título del artículo**; se usará como H1.
2. Añade bloques con los botones **Añadir H2**, **Añadir H3**, **Añadir
   párrafo**, **Añadir lista**, **Añadir imagen** y **Añadir CTA**.
3. Rellena el contenido de cada bloque.
4. Usa los botones de subir, bajar y eliminar para ordenar la entrada.
5. Marca **Generar índice** si quieres que se añada un índice con los H2 y H3.
6. Revisa la vista previa y el código generado.
7. Pulsa **Copiar código** y pégalo en la entrada del blog.

El borrador se guarda automáticamente en el navegador mientras trabajas.

## Limitaciones conocidas

- El borrador se guarda en `localStorage`: solo existe en ese navegador y en ese
  equipo. No se sincroniza ni se comparte.
- Las imágenes se insertan por URL; la herramienta no las sube.
- El HTML generado no incluye estilos ni scripts: solo la estructura del
  artículo.
- No valida que las URLs de las imágenes existan.
- El botón de copiar necesita HTTPS o `localhost`; con `file://` puede no
  funcionar.
- No publica la entrada ni la guarda en el servidor.

## Valores configurables

La clave con la que se guarda el borrador está en `script.js`:

```js
const CLAVE_ALMACENAMIENTO = "constructor-articulos";
```

- Cambia el texto para usar un borrador distinto.
- Si la cambias, el borrador anterior dejará de cargarse, aunque seguirá en el
  almacenamiento del navegador.
- Para borrar el borrador actual, elimina la clave desde las herramientas de
  desarrollo del navegador o cambia la clave.

Los tipos de bloque están definidos en `index.html` (botones) y en `script.js`
(modelo y renderizado). Añadir un tipo nuevo requiere crear el botón, el modelo
del bloque y su salida HTML.

## Archivos

- `index.html`: formulario, botones y plantilla de bloque.
- `constructor.css`: estilos del constructor.
- `script.js`: modelo de bloques, guardado, vista previa y generación de HTML.

## Volver

[← Volver al portal](../portal/index.html)
