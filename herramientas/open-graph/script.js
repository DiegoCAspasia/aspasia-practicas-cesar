
// El script se carga con defer: el DOM ya existe y podemos registrar los
// listeners antes de que base.js añada el aviso genérico en DOMContentLoaded.
start();

function start() {
    let urlInput = document.getElementById("url");
    let tituloInput = document.getElementById("titulo");
    let descripcionInput = document.getElementById("descripcion");
    let nombreInput = document.getElementById("nombre");
    let tipoInput = document.getElementById("tipo");
    let imagenInput = document.getElementById("imagen");
    let urlImagenInput = document.getElementById("url-imagen");

    let linkedinEmbed = document.getElementById("linkedin");
    let facebookEmbed = document.getElementById("facebook");
    let twitterEmbed = document.getElementById("twitter");

    let codigoGenerado = document.getElementById("codigo-generado");

    let analizar = document.getElementById("analizar");

    let avisoProporcion = document.getElementById("aviso-proporcion");
    let proporcionDisplay = document.getElementById("proporcion");
    let mensajeProporcion = document.getElementById("mensaje-proporcion");

    function obtenerDatos() {
        return {
            url: urlInput.value.trim(),
            titulo: tituloInput.value.trim(),
            descripcion: descripcionInput.value.trim(),
            nombre: nombreInput.value.trim(),
            tipo: tipoInput.value,
            imagen: urlImagenInput.value.trim()
        };
    }

    function copiarTextos() {
        const datos = obtenerDatos();

        copiarAEmbed(linkedinEmbed, datos);
        copiarAEmbed(facebookEmbed, datos);
        copiarAEmbed(twitterEmbed, datos);

        generarCodigo(datos);
    }

    function copiarAEmbed(embed, datos) {
        let embedUrl = embed.querySelector(`#embed-domain-${embed.id}`);
        let embedTitulo = embed.querySelector(`#embed-title-${embed.id}`);
        let embedDescripcion = embed.querySelector(`#embed-description-${embed.id}`);
        let embedNombre = embed.querySelector(`#embed-site-name-${embed.id}`);
        let embedTipo = embed.querySelector(`#embed-type-${embed.id}`);

        embedUrl.textContent = datos.url;
        embedTitulo.textContent = datos.titulo;
        embedDescripcion.textContent = datos.descripcion;
        embedNombre.textContent = datos.nombre;
        embedTipo.textContent = datos.tipo === "website" ? "Web" : "Artículo";
    }

    function copiarImagen() {
        let archivo = imagenInput.files[0];

        if (!archivo) {
            return;
        }

        if (!archivo.type.startsWith("image/")) {
            alert("Selecciona un archivo de imagen.");
            return;
        }

        let reader = new FileReader();

        reader.onload = function () {
            let urlImagen = reader.result;

            linkedinEmbed.querySelector("#embed-image-linkedin").src = urlImagen;
            facebookEmbed.querySelector("#embed-image-facebook").src = urlImagen;
            twitterEmbed.querySelector("#embed-image-twitter").src = urlImagen;

            let imagen = new Image();

            imagen.onload = function () {
                let proporcion = proporcionImagen(imagen);
                mostrarProporcion(proporcion);
            };

            imagen.onerror = function () {
                alert("No se pudo cargar la imagen.");
            };

            imagen.src = urlImagen;
        };

        reader.onerror = function () {
            alert("No se pudo leer el archivo.");
        };

        reader.readAsDataURL(archivo);
    }

    function proporcionImagen(imagen) {
        let ancho = imagen.naturalWidth;
        let alto = imagen.naturalHeight;

        return ancho / alto;
    }

    function mostrarProporcion(proporcion) {
        if (proporcion < 1.85 || proporcion > 1.96) {
            avisoProporcion.className = "result danger";
            mensajeProporcion.textContent =
                "La proporción no es adecuada. Se recomienda 1200 × 630 px.";
        } else {
            avisoProporcion.className = "result";
            mensajeProporcion.textContent = "La proporción es adecuada.";
        }

        proporcionDisplay.textContent = proporcion.toFixed(2) + ":1";
    }

    function escaparHTML(texto) {
        return String(texto).replace(/[&<>"']/g, caracter => {
            const entidades = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            };

            return entidades[caracter];
        });
    }

    // Un único bloque con todas las etiquetas, válido para las tres redes.
    function generarCodigo(datos = obtenerDatos()) {
        codigoGenerado.textContent = `<!-- Open Graph -->
<meta property="og:url" content="${escaparHTML(datos.url)}">
<meta property="og:type" content="${escaparHTML(datos.tipo)}">
<meta property="og:title" content="${escaparHTML(datos.titulo)}">
<meta property="og:description" content="${escaparHTML(datos.descripcion)}">
<meta property="og:image" content="${escaparHTML(datos.imagen)}">
<meta property="og:site_name" content="${escaparHTML(datos.nombre)}">

<!-- X / Twitter Cards -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escaparHTML(datos.titulo)}">
<meta name="twitter:description" content="${escaparHTML(datos.descripcion)}">
<meta name="twitter:image" content="${escaparHTML(datos.imagen)}">`;
    }

    function cargarPrevisualizaciones() {
        let tabs = document.getElementById("tabs");

        tabs.style.display = "block";
        avisoProporcion.style.display = "block";

        copiarImagen();
        copiarTextos();
    }

    // La copia se gestiona aquí, no en base.js: ese aviso genérico sirve
    // para el resto de botones, que no copian nada.
    const botonCopiar = document.getElementById("copiar-codigo");
    const dialogoCopiar = botonCopiar
        ?.closest(".boton")
        ?.querySelector(".dialogo-boton");

    let temporizadorCopia;

    botonCopiar?.addEventListener("click", async evento => {
        evento.preventDefault();

        // El listener de base.js se registra después: se evita así que
        // muestre "¡Copiado!" aunque la copia haya fallado.
        evento.stopImmediatePropagation();

        clearTimeout(temporizadorCopia);

        let mensaje;

        try {
            await navigator.clipboard.writeText(codigoGenerado.textContent);
            mensaje = "¡Copiado!";
        } catch {
            mensaje = "No se pudo copiar";
        }

        dialogoCopiar.textContent = mensaje;
        dialogoCopiar.classList.add("visible");

        temporizadorCopia = setTimeout(() => {
            dialogoCopiar.classList.remove("visible");
            dialogoCopiar.textContent = "¡Copiado!";
        }, 2000);
    });

    analizar.addEventListener("click", cargarPrevisualizaciones);
    urlImagenInput.addEventListener("input", () => generarCodigo());
}
