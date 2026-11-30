window.onload = start;

function start() {
    // Límites orientativos en píxeles: Google los cambia de vez en cuando.
    const limites = {
        desktop: { titulo: 580, descripcion: 920 },
        mobile: { titulo: 580, descripcion: 720 }
    };

    // El canvas mide con la misma fuente que se ve en cada elemento.
    const fuentes = {
        titulo: "20px Arial",
        descripcion: "14px Arial"
    };

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    let urlInput = document.getElementById("url");
    let tituloInput = document.getElementById("titulo");
    let descripcionInput = document.getElementById("descripcion");

    let barraTitulo = document.getElementById("barra-titulo");
    let barraDescripcion = document.getElementById("barra-descripcion");

    let desktopPage = document.getElementById("desktop-page");
    let mobilePage = document.getElementById("mobile-page");

    let desktop = true;

    function medirTexto(texto, fuente) {
        ctx.font = fuente;
        return ctx.measureText(texto).width;
    }

    // Google recorta por palabras, nunca por letras.
    function recortarTexto(texto, limite, fuente) {
        if (medirTexto(texto, fuente) <= limite) return texto;

        const palabras = texto.split(/\s+/).filter(Boolean);

        while (palabras.length > 1) {
            palabras.pop();

            const candidato = `${palabras.join(" ")}…`;

            if (medirTexto(candidato, fuente) <= limite) {
                return candidato;
            }
        }

        // Una palabra suelta más ancha que el límite: recortarla como último recurso.
        let palabra = palabras[0] || "";

        while (palabra.length > 1 && medirTexto(`${palabra}…`, fuente) > limite) {
            palabra = palabra.slice(0, -1);
        }

        return `${palabra}…`;
    }

    function setProgressBar(textoOriginal, barra, limite, fuente) {
        const ancho = medirTexto(textoOriginal, fuente);
        const ratio = limite ? ancho / limite : 0;

        barra.style.setProperty("--progress", Math.min(ratio * 100, 100));
        barra.classList.toggle("cerca-limite", ratio > 0.85 && ratio <= 1);
        barra.classList.toggle("sobre-limite", ratio > 1);
    }

    function setTextsSnippet(snippetId, url, titulo, descripcion) {
        let snippet = document.getElementById(snippetId);

        snippet.querySelector(".snippet-url").textContent = url;
        snippet.querySelector(".snippet-title").textContent = titulo;
        snippet.querySelector(".snippet-description").textContent = descripcion;
    }

    function procesar() {
        let url = urlInput.value;
        let titulo = tituloInput.value;
        let descripcion = descripcionInput.value;

        const vista = desktop ? "desktop" : "mobile";

        // Las barras se calculan sobre el texto original, no sobre el recortado.
        setProgressBar(titulo, barraTitulo, limites[vista].titulo, fuentes.titulo);
        setProgressBar(
            descripcion,
            barraDescripcion,
            limites[vista].descripcion,
            fuentes.descripcion
        );

        setTextsSnippet(
            "google-snippet-desktop",
            url,
            recortarTexto(titulo, limites.desktop.titulo, fuentes.titulo),
            recortarTexto(
                descripcion,
                limites.desktop.descripcion,
                fuentes.descripcion
            )
        );

        setTextsSnippet(
            "google-snippet-mobile",
            url,
            recortarTexto(titulo, limites.mobile.titulo, fuentes.titulo),
            recortarTexto(
                descripcion,
                limites.mobile.descripcion,
                fuentes.descripcion
            )
        );
    }

    urlInput.addEventListener("input", procesar);
    tituloInput.addEventListener("input", procesar);
    descripcionInput.addEventListener("input", procesar);

    desktopPage.addEventListener("click", () => {
        desktop = true;
        procesar();
    });

    mobilePage.addEventListener("click", () => {
        desktop = false;
        procesar();
    });
}
