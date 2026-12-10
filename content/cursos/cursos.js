function obtenerPeriodo(url) {
    const resultado = url.match(/S-\d-\d{4}/);

    if (resultado) {
        return resultado[0];
    }

    return null;
}


function obtenerCursosActuales() {
    const enlaces = document.querySelectorAll("a");
    let periodoActual = null;
    const cursos = [];
    const urlsEncontradas = new Set();

    for (const enlace of enlaces) {
        const url = enlace.href;

        if (url.startsWith("https://tecdigital.tec.ac.cr/dotlrn/classes/")) {
            periodoActual = obtenerPeriodo(url);

            if (periodoActual !== null) {
                break;
            }
        }
    }

    enlaces.forEach((enlace) => {
        const url = enlace.href;
        const nombre = enlace.innerText.trim();
        const periodo = obtenerPeriodo(url);

        if (periodo === periodoActual && nombre !== "" &&!urlsEncontradas.has(url)) {
            urlsEncontradas.add(url);
            cursos.push({
                nombre: nombre,
                url: url
            });
        }
    });

    return cursos;
}

function tieneAdmin(contenidoCurso) {
    const enlaces = contenidoCurso.querySelectorAll("a");

    for (const enlace of enlaces) {
        const texto = enlace.textContent.trim();

        if (texto === "Admin") {
            return true;
        }
    }

    return false;
}

function obtenerPeriodosAcademicos() {
    const periodos = [];
    const elementos = document.querySelectorAll("#tree-dotlrn_class_instance > li");
    elementos.forEach((elemento, indice) => {
        const listaCursos = elemento.querySelector(":scope > ul");
        if (!listaCursos) return;
        const copia = elemento.cloneNode(true);
        copia.querySelector(":scope > ul")?.remove();
        const nombre = copia.textContent.replace(/\s+/g, " ").trim();
        const cursos = [];
        listaCursos.querySelectorAll(":scope > li > a").forEach(enlace => {
            const copiaEnlace = enlace.cloneNode(true);
            copiaEnlace.querySelectorAll(".checkpointIcon").forEach(icono => icono.remove());
            cursos.push({
                nombre: copiaEnlace.textContent.trim(),
                url: enlace.href,
                enlace: enlace.cloneNode(true),
                calificacion: null,
                urlEvaluaciones: null
            });
        });
        periodos.push({
            nombre: nombre,
            actual: elemento.getAttribute("name") === "current",
            desplegado: indice === 0,
            cursos: cursos
        });
    });
    return periodos;
}