
import { Utils } from "../../js/utilidades.js";

window.onload = start;

function start() {
    const gridMetrica = document.getElementById("grid-metrica");
    const cuerpoTabla = document.getElementById("tabla-cuerpo");
    const keywordsTextArea = document.getElementById("keywords");
    const textoInput = document.getElementById("parrafo");
    const numeroPalabrasInput = document.getElementById("numero-palabras");
    const analizarBoton = document.getElementById("analizar");
    const sortPalabra = document.getElementById("sortPalabra");
    const sortCantidad = document.getElementById("sortCantidad");
    const densidadMinimaInput = document.getElementById("densidad-minima");
    const densidadMaximaInput = document.getElementById("densidad-maxima");
    
    const stopwords = [
        "de", "la", "que", "el", "en", "y", "los", "para",
        "del", "las", "un", "una", "uno", "unos", "unas",
        "por", "con", "no", "se", "es", "al", "lo", "como",
        "más", "pero", "sus", "le", "ya", "o", "este", "esta",
        "entre", "cuando", "también", "sin", "sobre", "ser",
        "son", "su", "ha", "hay", "fue", "muy", "hasta",
        "desde", "todo", "todos", "nos", "mi", "me", "te"
    ];

    // El texto se normaliza antes de contar, así que las stopwords también
    // deben ir sin tildes para que "más" o "también" se excluyan del ranking.
    const stopwordsNormalizadas = stopwords.map(
        palabra => Utils.normalizarTexto(palabra)
    );

    let frecuenciaKeywords = new Map();
    let frecuencia = new Map();
    let totalPalabras = 0;

    function updateKeywords() {
        return keywordsTextArea.value
            .split(/[,\r\n]+/)
            .map(keyword => Utils.normalizarTexto(keyword.trim()))
            .filter(keyword => keyword !== "");
    }

    // Devuelve las palabras del texto normalizado: las keywords se buscan
    // por palabras completas, nunca como fragmentos dentro de otra palabra.
    function obtenerPalabras(texto) {
        return texto.match(/\b[\p{L}\p{N}]+\b/gu) || [];
    }

    function contarOcurrenciasKeyword(palabras, keyword) {
        const terminos = obtenerPalabras(keyword);

        if (terminos.length === 0) return 0;

        let apariciones = 0;

        for (let i = 0; i <= palabras.length - terminos.length; i++) {
            const coincide = terminos.every(
                (termino, indice) => palabras[i + indice] === termino
            );

            if (coincide) {
                apariciones++;
                i += terminos.length - 1; // las ocurrencias no se solapan
            }
        }

        return apariciones;
    }

    function calcularFrecuenciaKeywords(texto, keywords) {
        frecuenciaKeywords = new Map();
        const palabras = obtenerPalabras(texto);

        keywords.forEach(keyword => {
            frecuenciaKeywords.set(
                keyword,
                contarOcurrenciasKeyword(palabras, keyword)
            );
        });
    }

    function calcularFrecuenciaNgramas(texto, n, keywords) {
        frecuencia = new Map();

        const palabras = texto.match(/\b[\p{L}\p{N}]+\b/gu) || [];

        for (let i = 0; i <= palabras.length - n; i++) {
            const conjunto = palabras.slice(i, i + n).join(" ");

            // Comprobar si el n-grama contiene alguna stopword
            const contieneStopword = palabras
                .slice(i, i + n)
                .some(palabra => stopwordsNormalizadas.includes(palabra));

            // Comprobar si es una keyword del usuario
            const esKeyword = keywords.includes(conjunto);

            if (contieneStopword && !esKeyword) continue;

            frecuencia.set(
                conjunto,
                (frecuencia.get(conjunto) || 0) + 1
            );
        }
    }

    function pintarMetricas(keywords) {
        gridMetrica.innerHTML = "";

        const densidadMinima = Number(densidadMinimaInput.value);
        const densidadMaxima = Number(densidadMaximaInput.value);

        keywords.forEach(keyword => {
            const metricCard = document.createElement("div");
            metricCard.className = "metric-card";

            const span = document.createElement("span");
            span.textContent = keyword;

            const strong = document.createElement("strong");
            const frecuenciaKeyword = frecuenciaKeywords.get(keyword);
            const palabrasKeyword = obtenerPalabras(keyword).length;

            // Fórmula del plan: apariciones × palabras de la keyword
            // ÷ total de palabras × 100.
            const porcentajeKeyword = totalPalabras
                ? Number(
                    ((frecuenciaKeyword * palabrasKeyword) / totalPalabras * 100)
                        .toFixed(2)
                )
                : 0;

            if (porcentajeKeyword < densidadMinima || porcentajeKeyword > densidadMaxima) {
                metricCard.className = `${metricCard.className} danger`;
            }

            strong.textContent = `${frecuenciaKeyword} veces, ${porcentajeKeyword}%`;

            metricCard.append(span, strong);
            gridMetrica.append(metricCard);
        });
    }

    function pintarTabla(sort = 1) {
        cuerpoTabla.innerHTML = "";

        const totalNgramas = [...frecuencia.values()]
            .reduce((a, b) => a + b, 0);

        const arrayFrecuencias = [...frecuencia.entries()]
            .sort((a, b) => sort === 0
                ? a[0].localeCompare(b[0])
                : b[1] - a[1]
            );

        arrayFrecuencias.slice(0, 20).forEach(([key, value]) => {
            const tr = document.createElement("tr");

            const conjunto = document.createElement("td");
            conjunto.textContent = key;

            const cantidad = document.createElement("td");
            cantidad.textContent = value;

            const porcentaje = document.createElement("td");
            porcentaje.textContent = totalNgramas
                ? `${((value / totalNgramas) * 100).toFixed(2)}%`
                : "0%";

            tr.append(conjunto, cantidad, porcentaje);
            cuerpoTabla.append(tr);
        });
    }

    function analizar() {
        const texto = Utils.normalizarTexto(textoInput.value);
        totalPalabras = obtenerPalabras(texto).length;
        const keywords = updateKeywords();
        const numeroPalabras = Math.max(
            1,
            Math.floor(Number(numeroPalabrasInput.value) || 1)
        );

        calcularFrecuenciaKeywords(texto, keywords);
        calcularFrecuenciaNgramas(texto, numeroPalabras, keywords);
        pintarMetricas(keywords);
        pintarTabla();
    }

    analizarBoton.addEventListener("click", analizar);
    sortPalabra.addEventListener("click", () => { pintarTabla(0) });
    sortCantidad.addEventListener("click", () => { pintarTabla() });

}
