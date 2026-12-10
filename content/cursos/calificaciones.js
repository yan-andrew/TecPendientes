function extraerValorCalificacion(elemento) {
    if (!elemento) return null;
    const texto = elemento.textContent.trim().replace(",", ".");
    const coincidencia = texto.match(/^(\d+(?:\.\d+)?)/);
    if (!coincidencia) return null;
    const valor = Number(coincidencia[1]);
    return Number.isFinite(valor) ? valor : null;
}

function obtenerCalificacion(contenidoEvaluaciones) {
    return {
        sinPonderar: extraerValorCalificacion(contenidoEvaluaciones.querySelector("#total_grade")),
        ponderada: extraerValorCalificacion(contenidoEvaluaciones.querySelector("#final_grade"))
    };
}

function actualizarCalificacionCurso(curso, calificacion) {
    curso.calificacion = calificacion;
    const sinPonderar = calificacion?.sinPonderar;
    const ponderada = calificacion?.ponderada;
    const celdaSinPonderar = curso.celdaNotaSinPonderar || curso.celdaNota;

    if (celdaSinPonderar) {
        celdaSinPonderar.textContent = Number.isFinite(sinPonderar)
            ? sinPonderar.toFixed(2)
            : "Sin nota";
    }

    if (curso.celdaNotaPonderada) {
        curso.celdaNotaPonderada.textContent = Number.isFinite(ponderada)
            ? ponderada.toFixed(0)
            : "Sin nota";
    }
}

function mostrarErrorCalificacion(curso) {
    const celdaSinPonderar = curso.celdaNotaSinPonderar || curso.celdaNota;

    if (celdaSinPonderar?.textContent === "Cargando...") {
        celdaSinPonderar.textContent = "No disponible";
    }

    if (curso.celdaNotaPonderada?.textContent === "Cargando...") {
        curso.celdaNotaPonderada.textContent = "No disponible";
    }
}