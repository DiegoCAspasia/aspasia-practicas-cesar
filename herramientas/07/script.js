
let tabActivo =
    document.querySelector(".tabs-nav button.active")?.dataset.tab || "course";

const codigoGenerado = document.getElementById("codigo-generado");
const erroresValidacion = document.getElementById("errores-validacion");
const faqContainer = document.getElementById("lista-faq");
const breadcrumbContainer = document.getElementById("lista-breadcrumb");

const botonCopiar = document.getElementById("copiar-codigo");
const dialogoCopiar = botonCopiar
    ?.closest(".boton")
    ?.querySelector(".dialogo-boton");

// -------------------------
// PESTAÑAS
// -------------------------

document.querySelectorAll(".tabs-nav button[data-tab]").forEach(boton => {
    boton.addEventListener("click", function () {
        tabActivo = this.dataset.tab;
        generarCodigo();
    });
});

// Actualizar el código al modificar los campos
document.getElementById("tabs")?.addEventListener("input", generarCodigo);
document.getElementById("tabs")?.addEventListener("change", generarCodigo);

// -------------------------
// FUNCIONES GENERALES
// -------------------------

function obtenerValor(id) {
    return document.getElementById(id)?.value.trim() || "";
}

function limpiarObjeto(objeto) {
    return Object.fromEntries(
        Object.entries(objeto).filter(([clave, valor]) => {
            if (valor === undefined || valor === null || valor === "") {
                return false;
            }

            if (Array.isArray(valor) && valor.length === 0) {
                return false;
            }

            return true;
        })
    );
}

// Marca la fila que tiene algún campo pendiente y muestra el motivo.
function marcarFila(elemento, error) {
    if (!elemento) return;

    if (error) {
        elemento.classList.add("campo-invalido");
        elemento.dataset.error = error;
    } else {
        elemento.classList.remove("campo-invalido");
        delete elemento.dataset.error;
    }
}

// -------------------------
// VALIDACIÓN
// -------------------------

// Los campos obligatorios son los que pide Google para cada tipo.
// Mientras quede algún error no se genera código ni se permite copiar.

function validarCourse() {
    const errores = [];

    if (!obtenerValor("course-name")) {
        errores.push("Escribe el nombre del curso.");
    }

    if (!obtenerValor("course-description")) {
        errores.push("Escribe la descripción del curso.");
    }

    return errores;
}

function validarFAQ() {
    const errores = [];
    const items = faqContainer
        ? [...faqContainer.querySelectorAll(".faq-item")]
        : [];

    let completas = 0;

    items.forEach((item, indice) => {
        const pregunta =
            item.querySelector(".faq-question")?.value.trim() || "";
        const respuesta =
            item.querySelector(".faq-answer")?.value.trim() || "";

        const faltan = [];

        if (!pregunta) faltan.push("la pregunta");
        if (!respuesta) faltan.push("la respuesta");

        if (faltan.length === 0) {
            completas++;
            marcarFila(item, "");
        } else {
            const motivo = `Falta ${faltan.join(" y ")}.`;
            errores.push(`La pregunta ${indice + 1}: ${motivo}`);
            marcarFila(item, motivo);
        }
    });

    if (completas === 0) {
        errores.push("Añade al menos una pregunta con su respuesta.");
    }

    return errores;
}

function validarArticle() {
    const errores = [];

    if (!obtenerValor("article-headline")) {
        errores.push("Escribe el título del artículo.");
    }

    if (!obtenerValor("article-image")) {
        errores.push("Añade la URL de la imagen del artículo.");
    }

    if (!obtenerValor("article-published")) {
        errores.push("Indica la fecha de publicación.");
    }

    if (!obtenerValor("article-author")) {
        errores.push("Escribe el nombre del autor.");
    }

    return errores;
}

function validarBreadcrumb() {
    const errores = [];
    const items = breadcrumbContainer
        ? [...breadcrumbContainer.querySelectorAll(".breadcrumb-item")]
        : [];

    if (items.length === 0) {
        errores.push("Añade al menos un nivel de navegación.");
    }

    items.forEach((item, indice) => {
        const nombre =
            item.querySelector(".breadcrumb-name")?.value.trim() || "";
        const url =
            item.querySelector(".breadcrumb-url")?.value.trim() || "";

        // Google no exige URL en el último nivel: usa la página actual.
        const esUltimo = indice === items.length - 1;
        const faltan = [];

        if (!nombre) faltan.push("el nombre");
        if (!url && !esUltimo) faltan.push("la URL");

        if (faltan.length === 0) {
            marcarFila(item, "");
        } else {
            const motivo = `Falta ${faltan.join(" y ")}.`;
            errores.push(`El nivel ${indice + 1}: ${motivo}`);
            marcarFila(item, motivo);
        }
    });

    return errores;
}

function validarDatos() {
    if (tabActivo === "course") return validarCourse();
    if (tabActivo === "faq") return validarFAQ();
    if (tabActivo === "article") return validarArticle();
    if (tabActivo === "breadcrumb") return validarBreadcrumb();
    return [];
}

function mostrarErrores(errores) {
    if (!erroresValidacion) return;

    erroresValidacion.replaceChildren();
    erroresValidacion.className =
        errores.length > 0 ? "result danger" : "result";

    if (errores.length === 0) {
        erroresValidacion.textContent =
            "Sin errores. El código está listo para copiar.";
    } else {
        const titulo = document.createElement("div");
        titulo.className = "result-title";
        titulo.textContent = "Revisa estos campos:";

        const lista = document.createElement("ul");

        errores.forEach(error => {
            const li = document.createElement("li");
            li.textContent = error;
            lista.appendChild(li);
        });

        erroresValidacion.append(titulo, lista);
    }

    if (botonCopiar) {
        botonCopiar.disabled = errores.length > 0;
    }
}

// -------------------------
// GENERAR CÓDIGO
// -------------------------

function generarCodigo() {
    const errores = validarDatos();
    mostrarErrores(errores);

    if (errores.length > 0) {
        codigoGenerado.textContent =
            "Corrige los errores indicados arriba para generar el código.";
        return;
    }

    let datos;

    if (tabActivo === "course") {
        datos = generarCourse();
    } else if (tabActivo === "faq") {
        datos = generarFAQ();
    } else if (tabActivo === "article") {
        datos = generarArticle();
    } else if (tabActivo === "breadcrumb") {
        datos = generarBreadcrumb();
    }

    if (!datos) return;

    // Un "</script>" en cualquier campo cerraría el bloque al pegarlo.
    // JSON admite \u003c y sigue siendo válido.
    const json = JSON.stringify(datos, null, 2).replace(/</g, "\\u003c");

    codigoGenerado.textContent =
        `<script type="application/ld+json">\n${json}\n<\/script>`;
}

// -------------------------
// COURSE
// -------------------------

function generarCourse() {
    const curso = {
        "@context": "https://schema.org",
        "@type": "Course",
        name: obtenerValor("course-name"),
        description: obtenerValor("course-description"),
        url: obtenerValor("course-url"),
        image: obtenerValor("course-image")
    };

    const proveedor = obtenerValor("course-provider");
    const fechaInicio = obtenerValor("course-start");
    const fechaFin = obtenerValor("course-end");
    const modalidad = obtenerValor("course-mode");

    if (proveedor) {
        curso.provider = {
            "@type": "Organization",
            name: proveedor
        };
    }

    const modalidades = {
        "Presencial": "Onsite",
        "Online": "Online",
        "Semipresencial": "Blended"
    };

    if (fechaInicio || fechaFin || modalidad) {
        curso.hasCourseInstance = limpiarObjeto({
            "@type": "CourseInstance",
            courseMode: modalidades[modalidad] || modalidad,
            startDate: fechaInicio || undefined,
            endDate: fechaFin || undefined
        });
    }

    return limpiarObjeto(curso);
}

// -------------------------
// FAQ
// -------------------------

function generarFAQ() {
    const preguntas = [];

    faqContainer.querySelectorAll(".faq-item").forEach(elemento => {
        const pregunta =
            elemento.querySelector(".faq-question")?.value.trim() || "";

        const respuesta =
            elemento.querySelector(".faq-answer")?.value.trim() || "";

        // La validación ya garantiza que ambas estén rellenas.
        if (pregunta && respuesta) {
            preguntas.push({
                "@type": "Question",
                name: pregunta,
                acceptedAnswer: {
                    "@type": "Answer",
                    text: respuesta
                }
            });
        }
    });

    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: preguntas
    };
}

// Añadir pregunta
document.getElementById("add-faq")?.addEventListener("click", () => {
    const nuevaFaq = document.createElement("div");
    nuevaFaq.className = "card faq-item";

    const etiquetaPregunta = document.createElement("label");
    etiquetaPregunta.textContent = "Pregunta: *";

    const campoPregunta = document.createElement("input");
    campoPregunta.type = "text";
    campoPregunta.className = "faq-question";
    campoPregunta.placeholder = "Escribe la pregunta";

    etiquetaPregunta.appendChild(campoPregunta);

    const etiquetaRespuesta = document.createElement("label");
    etiquetaRespuesta.textContent = "Respuesta: *";

    const campoRespuesta = document.createElement("textarea");
    campoRespuesta.className = "faq-answer";
    campoRespuesta.placeholder = "Escribe la respuesta";

    etiquetaRespuesta.appendChild(campoRespuesta);

    const botonEliminar = document.createElement("button");
    botonEliminar.type = "button";
    botonEliminar.className = "del-faq";
    botonEliminar.textContent = "Eliminar";

    nuevaFaq.append(
        etiquetaPregunta,
        etiquetaRespuesta,
        botonEliminar
    );

    faqContainer.appendChild(nuevaFaq);
    generarCodigo();
});

// Eliminar pregunta
faqContainer.addEventListener("click", evento => {
    if (evento.target.classList.contains("del-faq")) {
        evento.target.closest(".faq-item").remove();
        generarCodigo();
    }
});

// -------------------------
// ARTICLE
// -------------------------

function generarArticle() {
    const articulo = {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: obtenerValor("article-headline"),
        description: obtenerValor("article-description"),
        url: obtenerValor("article-url"),
        image: obtenerValor("article-image"),
        datePublished: obtenerValor("article-published"),
        dateModified: obtenerValor("article-modified")
    };

    const autor = obtenerValor("article-author");
    const editor = obtenerValor("article-publisher");

    if (autor) {
        articulo.author = {
            "@type": "Person",
            name: autor
        };
    }

    if (editor) {
        articulo.publisher = {
            "@type": "Organization",
            name: editor
        };
    }

    return limpiarObjeto(articulo);
}

// -------------------------
// BREADCRUMB
// -------------------------

function generarBreadcrumb() {
    const enlaces = [];

    breadcrumbContainer
        .querySelectorAll(".breadcrumb-item")
        .forEach(elemento => {
            const nombre =
                elemento.querySelector(".breadcrumb-name")?.value.trim() || "";

            const url =
                elemento.querySelector(".breadcrumb-url")?.value.trim() || "";

            if (nombre) {
                const posicion = enlaces.length + 1;

                enlaces.push({
                    "@type": "ListItem",
                    position: posicion,
                    name: nombre,
                    ...(url ? { item: url } : {})
                });
            }
        });

    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: enlaces
    };
}

// Añadir enlace
document.getElementById("add-breadcrumb")?.addEventListener("click", () => {
    const nuevoEnlace = document.createElement("div");
    nuevoEnlace.className = "card breadcrumb-item";

    const etiquetaEnlace = document.createElement("label");
    etiquetaEnlace.textContent = "Enlace: *";

    const campoNombre = document.createElement("input");
    campoNombre.type = "text";
    campoNombre.className = "breadcrumb-name";
    campoNombre.placeholder = "Nombre del enlace";

    etiquetaEnlace.appendChild(campoNombre);

    const etiquetaUrl = document.createElement("label");
    etiquetaUrl.textContent = "URL: * (no hace falta en el último nivel)";

    const campoUrl = document.createElement("input");
    campoUrl.type = "url";
    campoUrl.className = "breadcrumb-url";
    campoUrl.placeholder = "https://ejemplo.com";

    etiquetaUrl.appendChild(campoUrl);

    const botonEliminar = document.createElement("button");
    botonEliminar.type = "button";
    botonEliminar.className = "del-breadcrumb";
    botonEliminar.textContent = "Eliminar";

    nuevoEnlace.append(
        etiquetaEnlace,
        etiquetaUrl,
        botonEliminar
    );

    breadcrumbContainer.appendChild(nuevoEnlace);
    generarCodigo();
});

// Eliminar enlace
breadcrumbContainer.addEventListener("click", evento => {
    if (evento.target.classList.contains("del-breadcrumb")) {
        evento.target.closest(".breadcrumb-item").remove();
        generarCodigo();
    }
});

// -------------------------
// COPIAR CÓDIGO
// -------------------------

// El aviso se gestiona aquí, igual que en la Tarea 4: base.js sirve para
// el resto de botones, que no copian nada.
let temporizadorCopia;

botonCopiar?.addEventListener("click", async evento => {
    evento.preventDefault();

    // Evita que el aviso genérico de base.js muestre "¡Copiado!" siempre.
    evento.stopImmediatePropagation();

    const errores = validarDatos();

    if (errores.length > 0) {
        generarCodigo();
        return;
    }

    clearTimeout(temporizadorCopia);

    let mensaje;

    try {
        await navigator.clipboard.writeText(codigoGenerado.textContent);
        mensaje = "¡Copiado!";
    } catch {
        mensaje = "No se pudo copiar";
    }

    if (dialogoCopiar) {
        dialogoCopiar.textContent = mensaje;
        dialogoCopiar.classList.add("visible");

        temporizadorCopia = setTimeout(() => {
            dialogoCopiar.classList.remove("visible");
            dialogoCopiar.textContent = "¡Copiado!";
        }, 2000);
    }
});

// -------------------------
// INICIALIZAR
// -------------------------

generarCodigo();
