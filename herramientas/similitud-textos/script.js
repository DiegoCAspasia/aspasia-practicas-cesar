import { Utils } from "../../js/utilidades.js";

const textoA = document.getElementById("texto-a");
const textoB = document.getElementById("texto-b");
const botonComparar = document.getElementById("comparar");
const avisoEntrada = document.getElementById("aviso-entrada");
const resultado = document.getElementById("resultado");
const panelResaltados = document.getElementById("resaltados-panel");
const resaltadoA = document.getElementById("texto-a-resaltado");
const resaltadoB = document.getElementById("texto-b-resaltado");

const PALABRAS_POR_GRUPO = 4;
const LIMITE_DISTINTO = 30;
const LIMITE_REVISAR = 60;

function escaparHTML(texto) {
    const entidades = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    };

    return String(texto).replace(/[&<>"']/g, caracter => entidades[caracter]);
}

function tokenizar(texto) {
    const fragmentos = texto.match(/\s+|[^\s]+/g) || [];

    return fragmentos.map(fragmento => {
        const esEspacio = /^\s+$/.test(fragmento);
        const normalizada = Utils.normalizarTexto(fragmento);

        return {
            original: fragmento,
            normalizada,
            esPalabra: !esEspacio && normalizada.length > 0
        };
    });
}

function construirGrupos(tokens) {
    const posicionesPalabra = [];
    const palabras = [];

    tokens.forEach((token, indice) => {
        if (!token.esPalabra) return;
        posicionesPalabra.push(indice);
        palabras.push(token.normalizada);
    });

    const grupos = [];

    for (let i = 0; i <= palabras.length - PALABRAS_POR_GRUPO; i++) {
        grupos.push({
            clave: palabras.slice(i, i + PALABRAS_POR_GRUPO).join(" "),
            posiciones: posicionesPalabra.slice(i, i + PALABRAS_POR_GRUPO)
        });
    }

    return {
        palabras,
        grupos,
        claves: new Set(grupos.map(grupo => grupo.clave))
    };
}

function crearMarcador() {
    const parrafo = document.createElement("p");
    parrafo.className = "result-placeholder";
    parrafo.textContent = "Pega los dos textos y pulsa Comparar.";
    return parrafo;
}

function limpiar() {
    avisoEntrada.hidden = true;
    avisoEntrada.textContent = "";
    avisoEntrada.className = "result";

    resultado.className = "result";
    resultado.replaceChildren(crearMarcador());

    panelResaltados.hidden = true;
    resaltadoA.replaceChildren();
    resaltadoB.replaceChildren();
}

function mostrarAviso(mensaje) {
    avisoEntrada.textContent = mensaje;
    avisoEntrada.className = "result danger";
    avisoEntrada.hidden = false;

    resultado.className = "result";
    resultado.replaceChildren(crearMarcador());
    panelResaltados.hidden = true;
}

function formatearPorcentaje(valor) {
    const redondeado = Math.round(valor * 10) / 10;

    return new Intl.NumberFormat("es-ES", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
    }).format(redondeado) + " %";
}

function interpretar(porcentaje) {
    if (porcentaje < LIMITE_DISTINTO) {
        return {
            clase: "is-distinto",
            nivel: "Textos distintos",
            explicacion: "No se ha detectado contenido repetido de forma destacada."
        };
    }

    if (porcentaje <= LIMITE_REVISAR) {
        return {
            clase: "is-revisar",
            nivel: "Revisar: puede haber contenido repetido",
            explicacion: "Conviene leer los fragmentos marcados antes de publicar."
        };
    }

    return {
        clase: "is-muy-similar",
        nivel: "Contenido muy similar",
        explicacion: "Gran parte del contenido coincide; merece una revisión urgente."
    };
}

function mostrarResultado(porcentaje, comunes, total) {
    const interpretacion = interpretar(porcentaje);

    resultado.className = `result resultado-similitud ${interpretacion.clase}`;

    const titulo = document.createElement("div");
    titulo.className = "result-title";
    titulo.textContent = interpretacion.nivel;

    const valor = document.createElement("div");
    valor.className = "result-value";
    valor.textContent = formatearPorcentaje(porcentaje);

    const detalle = document.createElement("p");
    detalle.textContent =
        `${comunes} de ${total} grupos de cuatro palabras coinciden. ` +
        interpretacion.explicacion;

    resultado.replaceChildren(titulo, valor, detalle);
}

function resaltar(contenedor, tokens, posicionesMarcadas) {
    const partes = tokens.map((token, indice) => {
        const textoSeguro = escaparHTML(token.original);
        return posicionesMarcadas.has(indice)
            ? `<mark>${textoSeguro}</mark>`
            : textoSeguro;
    });

    contenedor.innerHTML = partes.join("");
}

function comparar() {
    limpiar();

    const textoOriginalA = textoA.value;
    const textoOriginalB = textoB.value;

    if (!textoOriginalA.trim() || !textoOriginalB.trim()) {
        mostrarAviso("Pega un texto en cada recuadro para poder comparar.");
        return;
    }

    const tokensA = tokenizar(textoOriginalA);
    const tokensB = tokenizar(textoOriginalB);
    const datosA = construirGrupos(tokensA);
    const datosB = construirGrupos(tokensB);

    if (
        datosA.palabras.length < PALABRAS_POR_GRUPO ||
        datosB.palabras.length < PALABRAS_POR_GRUPO
    ) {
        mostrarAviso(
            `Escribe al menos ${PALABRAS_POR_GRUPO} palabras en cada texto.`
        );
        return;
    }

    const comunes = new Set(
        [...datosA.claves].filter(clave => datosB.claves.has(clave))
    );
    const union = new Set([...datosA.claves, ...datosB.claves]);
    const porcentaje = (comunes.size / union.size) * 100;

    const marcasA = new Set();
    const marcasB = new Set();

    datosA.grupos.forEach(grupo => {
        if (!comunes.has(grupo.clave)) return;
        grupo.posiciones.forEach(posicion => marcasA.add(posicion));
    });

    datosB.grupos.forEach(grupo => {
        if (!comunes.has(grupo.clave)) return;
        grupo.posiciones.forEach(posicion => marcasB.add(posicion));
    });

    mostrarResultado(porcentaje, comunes.size, union.size);
    resaltar(resaltadoA, tokensA, marcasA);
    resaltar(resaltadoB, tokensB, marcasB);
    panelResaltados.hidden = false;
}

botonComparar.addEventListener("click", comparar);
textoA.addEventListener("input", limpiar);
textoB.addEventListener("input", limpiar);

limpiar();
