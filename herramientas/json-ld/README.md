# Generador de datos estructurados (JSON-LD)

Esta herramienta crea el bloque de datos que se añade a una página para que
Google entienda mejor su contenido: un curso, unas preguntas frecuentes, un
artículo o la ruta de navegación. No hace falta escribir código.

## Cómo se usa

1. Elige la pestaña del tipo de contenido que quieres describir.
2. Rellena los campos marcados con asterisco (`*`). Los demás son opcionales.
3. En preguntas frecuentes y ruta de navegación, usa los botones para añadir
   filas o quitar las que no quieras.
4. Mira el aviso que aparece bajo los formularios. Si falta algo, se indica qué
   campo hay que revisar y el botón **Copiar código** queda desactivado.
5. Cuando no haya errores, copia el bloque y pégalo en el código de la página,
   en la sección de cabecera.

Los campos opcionales que dejes vacíos no se incluyen en el resultado.

## Qué rellenar en cada pestaña

### Curso

- **Nombre del curso** y **Descripción** (obligatorios). Google muestra la
  descripción recortada si es larga: conviene que sea corta, de unas 60 letras.
- Opcionales: nombre del centro o proveedor, URL del curso, URL de la imagen,
  fechas de inicio y fin, y modalidad. La modalidad se convierte
  automáticamente a los valores que espera Google: presencial, online o
  semipresencial.

### Preguntas frecuentes

- Añade al menos una pregunta con su **pregunta** y su **respuesta**
  (obligatorias). Una fila a medias se señala y no se genera el código.
- Puedes añadir todas las preguntas que quieras. El número de orden se pone
  automáticamente.

### Artículo

- **Título del artículo**, **URL de la imagen**, **fecha de publicación** y
  **nombre del autor** (obligatorios para que el resultado sea completo).
- Opcionales: resumen, URL del artículo, fecha de modificación y nombre del
  editor o empresa.

### Ruta de navegación

- Añade al menos un nivel con **nombre** (obligatorio).
- La **URL** es obligatoria en todos los niveles excepto en el último: Google
  entiende que el último es la página actual.
- Escribe los niveles de mayor a menor importancia (por ejemplo: Inicio,
  Cursos, SEO). La posición de cada uno se pone automáticamente.

## Cómo comprobar el resultado

La herramienta revisa que los campos obligatorios estén rellenos, pero la
comprobación final se hace en estos dos servicios gratuitos:

1. **Prueba de resultados enriquecidos de Google**
   (`search.google.com/test/rich-results`): pega el bloque en la opción de
   código. Si la página ya está publicada, también puedes poner su URL.
2. **Validador de Schema.org** (`validator.schema.org`): pega el mismo bloque
   para comprobar que no hay errores en los tipos y las propiedades.

Si alguno señala un problema, corrígelo en el formulario, vuelve a copiar el
código y comprueba otra vez.

## Valores configurables

No tiene valores técnicos configurables: todo se rellena desde los formularios.
Los tipos disponibles (Curso, Preguntas frecuentes, Artículo y Ruta de
navegación) están definidos en `script.js`. Añadir un tipo nuevo requiere crear
su formulario en `index.html` y su generador en `script.js`.

## Limitaciones conocidas

- Los datos deben coincidir con lo que se ve en la página. No describas un
  curso o un artículo que no esté en ella.
- La imagen debe ser una dirección pública de la web.
- Google no garantiza que vaya a mostrar un resultado enriquecido aunque el
  código sea correcto.
- Esta herramienta solo genera el bloque: no publica la página ni comprueba si
  Google la ha visitado.

## Volver

[← Volver al portal](../portal/index.html)
