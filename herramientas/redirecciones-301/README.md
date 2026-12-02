# Generador de reglas de redirección 301

**Qué hace:** convierte una lista de parejas origen/destino en reglas de
redirección para Apache (`.htaccess`) y Nginx, y avisa de duplicados,
autorredirecciones, bucles y cadenas.

## Cómo se usa

1. Carga un archivo CSV o pega las parejas en el recuadro, una por línea:
   ```text
   /curso-antiguo,https://ejemplo.com/curso-nuevo
   ```
2. Pulsa **Validar**.
3. Revisa el resumen y la tabla de incidencias.
4. Si hay cadenas de redirecciones, usa **Resolver cadenas**.
5. Revisa el código de Apache y el de Nginx.
6. Descarga el archivo que necesites con los botones de descarga.

### Formato del CSV

- La primera fila puede ser una cabecera.
- Se aceptan estas cabeceras de origen: `origen`, `source`, `from`,
  `url origen`.
- Se aceptan estas cabeceras de destino: `destino`, `target`, `to`,
  `url destino`.
- Sin cabecera, se usan las dos primeras columnas.

## Limitaciones conocidas

- No comprueba que las URLs existan, respondan o estén publicadas.
- La detección de bucles y cadenas es básica; conviene revisar el resultado
  antes de aplicarlo.
- No conoce las reglas que ya tenga el servidor: las generadas se añaden aparte.
- La lectura de CSV usa PapaParse desde una CDN. Si no carga, la herramienta
  intenta leer el texto pegado con un método manual más limitado.
- No guarda las parejas introducidas.

## Valores configurables

### Cabeceras aceptadas

Están en `script.js`:

```js
const CABECERAS_ORIGEN = ["origen", "source", "from", "url origen"];
const CABECERAS_DESTINO = ["destino", "target", "to", "url destino"];
```

Añade o quita valores entre comillas para aceptar otros nombres de columna. Los
nombres se comparan sin distinguir mayúsculas.

### CDN de PapaParse

Está en `index.html`:

```html
<script src="https://cdn.jsdelivr.net/npm/papaparse@5.4.1/papaparse.min.js"></script>
```

Si necesitas trabajar sin conexión, descarga esa versión y cambia la ruta por
una local.

## Archivos

- `index.html`: carga de CSV, pegado de parejas y paneles de resultado.
- `redirecciones.css`: estilos propios.
- `script.js`: validación, detección de incidencias y generación de reglas.

## Volver

[← Volver al portal](../portal/index.html)
