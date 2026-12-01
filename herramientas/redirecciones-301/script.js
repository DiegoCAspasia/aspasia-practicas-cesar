const archivoInput = document.getElementById("archivo-csv");
const textoInput = document.getElementById("parejas-texto");
const mensajeEntrada = document.getElementById("mensaje-entrada");
const botonValidar = document.getElementById("validar");
const botonResolver = document.getElementById("resolver-cadenas");
const resumen = document.getElementById("resumen");
const tablaIncidencias = document.getElementById("tabla-incidencias");
const codigoApache = document.getElementById("codigo-apache");
const codigoNginx = document.getElementById("codigo-nginx");
const botonDescargarApache = document.getElementById("descargar-apache");
const botonDescargarNginx = document.getElementById("descargar-nginx");

const CABECERAS_ORIGEN = ["origen", "source", "from", "url origen"];
const CABECERAS_DESTINO = ["destino", "target", "to", "url destino"];

let erroresFormato = [];
let incidencias = [];
let parejas = [];
let hayCadenas = false;
let cadenasResueltas = false;
let observadorTabla = null;

function mostrarMensaje(texto, tipo = "warning") {
    mensajeEntrada.textContent = texto;
    mensajeEntrada.className = `alert alert-${tipo}`;
    mensajeEntrada.hidden = false;
}

function ocultarMensaje() {
    mensajeEntrada.hidden = true;
    mensajeEntrada.textContent = "";
    mensajeEntrada.className = "alert";
}

function baseUrl() {
    const origin = window.location?.origin;

    return origin && origin !== "null"
        ? origin
        : "https://ejemplo.com";
}

function claveDe(valor) {
    try {
        const url = new URL(String(valor), baseUrl());
        return url.pathname + url.search;
    } catch {
        return null;
    }
}

function limpiarCabecera(valor) {
    return String(valor || "")
        .trim()
        .toLowerCase()
        .replace(/[\s_]+/g, " ");
}

function esCabecera(fila) {
    if (!Array.isArray(fila) || fila.length < 2) return false;

    const origen = limpiarCabecera(fila[0]);
    const destino = limpiarCabecera(fila[1]);

    return (
        CABECERAS_ORIGEN.includes(origen) &&
        CABECERAS_DESTINO.includes(destino)
    );
}

function parsearTexto(texto, alTerminar) {
    if (!window.Papa) {
        const filas = texto
            .split(/\r?\n/)
            .map(linea => linea.split(","));
        alTerminar(filas);
        return;
    }

    window.Papa.parse(texto, {
        skipEmptyLines: false,
        complete: resultados => alTerminar(resultados.data || [])
    });
}

function parsearArchivo(archivo, alTerminar) {
    if (!window.Papa) {
        mostrarMensaje(
            "No se pudo cargar PapaParse desde la CDN. Puedes pegar las parejas en el recuadro.",
            "error"
        );
        archivoInput.disabled = true;
        return;
    }

    window.Papa.parse(archivo, {
        skipEmptyLines: false,
        complete: resultados => alTerminar(resultados.data || [])
    });
}

function procesarEntrada() {
    if (textoInput.value.trim() !== "") {
        parsearTexto(textoInput.value, analizarFilas);
        return;
    }

    const archivo = archivoInput.files && archivoInput.files[0];

    if (archivo) {
        parsearArchivo(archivo, analizarFilas);
        return;
    }

    analizarFilas([]);
}

function analizarFilas(filas) {
    erroresFormato = [];
    incidencias = [];
    parejas = [];
    hayCadenas = false;
    cadenasResueltas = false;

    const empiezaEn = filas.length > 0 && esCabecera(filas[0]) ? 1 : 0;

    filas.forEach((fila, indice) => {
        if (indice < empiezaEn) return;

        const numeroFila = indice + 1;
        const origen = Array.isArray(fila) ? String(fila[0] || "").trim() : "";
        const destino = Array.isArray(fila) ? String(fila[1] || "").trim() : "";

        if (
            !Array.isArray(fila) ||
            fila.length !== 2 ||
            origen === "" ||
            destino === ""
        ) {
            erroresFormato.push({
                Fila: numeroFila,
                Origen: origen || "—",
                Destino: destino || "—",
                Problema: "Fila vacía o mal formada: se esperan dos columnas.",
                Tipo: "Error"
            });
            return;
        }

        const claveOrigen = claveDe(origen);
        const claveDestino = claveDe(destino);

        if (!claveOrigen || !claveDestino) {
            erroresFormato.push({
                Fila: numeroFila,
                Origen: origen,
                Destino: destino,
                Problema: "URL no válida: no se puede convertir en una ruta.",
                Tipo: "Error"
            });
            return;
        }

        parejas.push({
            fila: numeroFila,
            origenOriginal: origen,
            destinoOriginal: destino,
            claveOrigen,
            claveDestino,
            destinoFinal: destino
        });
    });

    validar();
}

function destinoFinalDe(pareja, porOrigen) {
    let actual = pareja;
    const visitadas = [];

    while (true) {
        if (visitadas.includes(actual.claveOrigen)) {
            return { final: null, ciclo: true, visitadas };
        }

        visitadas.push(actual.claveOrigen);

        const siguiente = porOrigen.get(actual.claveDestino);

        if (!siguiente) {
            return { final: actual.destinoOriginal, ciclo: false, visitadas };
        }

        if (siguiente === pareja) {
            return {
                final: null,
                ciclo: true,
                visitadas: [...visitadas, pareja.claveOrigen]
            };
        }

        actual = siguiente;
    }
}

function validar() {
    incidencias = [];
    hayCadenas = false;

    const porOrigen = new Map();
    const autoRedirecciones = new Set();

    parejas.forEach(pareja => {
        if (porOrigen.has(pareja.claveOrigen)) {
            const primera = porOrigen.get(pareja.claveOrigen);

            incidencias.push({
                Fila: pareja.fila,
                Origen: pareja.origenOriginal,
                Destino: pareja.destinoOriginal,
                Problema: `Origen duplicado: ya aparece en la fila ${primera.fila}.`,
                Tipo: "Error"
            });
            return;
        }

        porOrigen.set(pareja.claveOrigen, pareja);

        if (pareja.claveOrigen === pareja.claveDestino) {
            autoRedirecciones.add(pareja.claveOrigen);

            incidencias.push({
                Fila: pareja.fila,
                Origen: pareja.origenOriginal,
                Destino: pareja.destinoOriginal,
                Problema: "La URL redirige a sí misma.",
                Tipo: "Error"
            });
        }
    });

    const buclesVistos = new Set();

    parejas.forEach(pareja => {
        if (autoRedirecciones.has(pareja.claveOrigen)) return;

        const resultado = destinoFinalDe(pareja, porOrigen);
        pareja.destinoFinal = resultado.final || pareja.destinoOriginal;

        if (resultado.ciclo) {
            const firma = [...new Set(resultado.visitadas)].sort().join("|");

            if (!buclesVistos.has(firma)) {
                incidencias.push({
                    Fila: pareja.fila,
                    Origen: pareja.origenOriginal,
                    Destino: pareja.destinoOriginal,
                    Problema: "Bucle detectado: la cadena vuelve a una URL ya visitada.",
                    Tipo: "Error"
                });
                buclesVistos.add(firma);
            }

            return;
        }

        if (pareja.destinoFinal !== pareja.destinoOriginal) {
            hayCadenas = true;

            if (!cadenasResueltas) {
                incidencias.push({
                    Fila: pareja.fila,
                    Origen: pareja.origenOriginal,
                    Destino: pareja.destinoOriginal,
                    Problema:
                        `Cadena detectada: ${pareja.origenOriginal} → ` +
                        `${pareja.destinoOriginal} → ${pareja.destinoFinal}.`,
                    Tipo: "Aviso"
                });
            }
        }
    });

    pintarResultado();
}

function todasLasIncidencias() {
    return [...erroresFormato, ...incidencias];
}

function marcarFilas() {
    const filas = tablaIncidencias.querySelectorAll(
        ".tabla-paginada-datos tbody tr"
    );

    filas.forEach(fila => {
        const celdas = fila.querySelectorAll("td");
        const tipo = celdas.length
            ? celdas[celdas.length - 1].textContent.trim()
            : "";

        fila.classList.toggle("fila-error", tipo === "Error");
        fila.classList.toggle("fila-aviso", tipo === "Aviso");
    });
}

function pintarIncidencias(lista) {
    if (observadorTabla) {
        observadorTabla.disconnect();
        observadorTabla = null;
    }

    tablaIncidencias.replaceChildren();

    if (lista.length === 0) {
        const aviso = document.createElement("p");
        aviso.className = "alert alert-success";
        aviso.textContent = "No se han encontrado incidencias.";
        tablaIncidencias.appendChild(aviso);
        return;
    }

    if (typeof window.crearTablaPaginada !== "function") {
        const listaSimple = document.createElement("ul");

        lista.forEach(item => {
            const elemento = document.createElement("li");
            elemento.textContent =
                `Fila ${item.Fila}: ${item.Problema} (${item.Tipo}).`;
            listaSimple.appendChild(elemento);
        });

        tablaIncidencias.appendChild(listaSimple);
        return;
    }

    window.crearTablaPaginada(tablaIncidencias, lista, 10, 1);
    marcarFilas();

    if (typeof MutationObserver !== "undefined") {
        const cuerpo = tablaIncidencias.querySelector(
            ".tabla-paginada-datos tbody"
        );

        if (cuerpo) {
            observadorTabla = new MutationObserver(marcarFilas);
            observadorTabla.observe(cuerpo, { childList: true });
        }
    }
}

function generarApache() {
    if (parejas.length === 0) {
        return "# No hay reglas generadas.";
    }

    const lineas = ["# Reglas generadas por Aspasia"];

    parejas.forEach(pareja => {
        lineas.push(
            `Redirect 301 "${pareja.claveOrigen}" "${pareja.destinoFinal}"`
        );
    });

    return lineas.join("\n");
}

function generarNginx() {
    if (parejas.length === 0) {
        return "# No hay reglas generadas.";
    }

    const lineas = ["# Reglas generadas por Aspasia"];

    parejas.forEach(pareja => {
        lineas.push(`location = "${pareja.claveOrigen}" {`);
        lineas.push(`    return 301 ${pareja.destinoFinal};`);
        lineas.push("}");
        lineas.push("");
    });

    return lineas.join("\n").trimEnd();
}

function pintarResultado() {
    const lista = todasLasIncidencias();
    const errores = lista.filter(item => item.Tipo === "Error").length;
    const avisos = lista.filter(item => item.Tipo === "Aviso").length;
    const listo = parejas.length > 0 && errores === 0;

    const textoParejas = `${parejas.length} ${parejas.length === 1 ? "pareja" : "parejas"}`;
    const textoErrores = `${errores} ${errores === 1 ? "error" : "errores"}`;
    const textoAvisos = `${avisos} ${avisos === 1 ? "aviso" : "avisos"}`;

    if (parejas.length === 0 && errores === 0 && avisos === 0) {
        resumen.className = "alert alert-warning";
        resumen.textContent = "Todavía no hay parejas para revisar.";
    } else if (errores > 0) {
        resumen.className = "alert alert-error";
        resumen.textContent =
            `${textoParejas} · ${textoErrores} · ${textoAvisos}. ` +
            "Corrige los errores para poder descargar las reglas.";
    } else if (avisos > 0) {
        resumen.className = "alert alert-warning";
        resumen.textContent =
            `${textoParejas} · ${textoErrores} · ${textoAvisos}. ` +
            "Revisa los avisos antes de descargar.";
    } else {
        resumen.className = "alert alert-success";
        resumen.textContent = `${textoParejas} · Sin errores ni avisos.`;
    }

    pintarIncidencias(lista);

    codigoApache.textContent = listo ? generarApache() : "# Corrige los errores para generar las reglas.";
    codigoNginx.textContent = listo ? generarNginx() : "# Corrige los errores para generar las reglas.";

    botonDescargarApache.disabled = !listo;
    botonDescargarNginx.disabled = !listo;
    botonResolver.disabled = !hayCadenas || cadenasResueltas;
}

function descargar(nombre, contenido) {
    const blob = new Blob([contenido], {
        type: "text/plain;charset=utf-8"
    });
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement("a");

    enlace.href = url;
    enlace.download = nombre;
    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();

    setTimeout(() => URL.revokeObjectURL(url), 0);
}

botonValidar.addEventListener("click", () => {
    ocultarMensaje();
    procesarEntrada();
});

archivoInput.addEventListener("change", () => {
    const archivo = archivoInput.files && archivoInput.files[0];

    if (!archivo) return;

    textoInput.value = "";
    ocultarMensaje();
    parsearArchivo(archivo, analizarFilas);
});

botonResolver.addEventListener("click", () => {
    if (!hayCadenas) return;

    cadenasResueltas = true;
    validar();
});

botonDescargarApache.addEventListener("click", () => {
    descargar("redirecciones.htaccess", generarApache());
});

botonDescargarNginx.addEventListener("click", () => {
    descargar("redirecciones-nginx.conf", generarNginx());
});

if (!window.Papa) {
    archivoInput.disabled = true;
    mostrarMensaje(
        "No se pudo cargar PapaParse desde la CDN. Puedes pegar las parejas en el recuadro.",
        "warning"
    );
}

pintarResultado();
