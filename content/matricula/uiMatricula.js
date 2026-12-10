function obtenerNombresCeldaProfesor(celda) {
    const copia = celda.cloneNode(true);
    copia.querySelectorAll(".tp-profesor-info").forEach(elemento => elemento.remove());
    copia.querySelectorAll("br").forEach(salto => {
        salto.replaceWith(document.createTextNode("\n"));
    });
    return copia.textContent
        .split("\n")
        .map(nombre => nombre.replace(/\s+/g, " ").trim())
        .filter(nombre => nombre && nombre.split(" ").length >= 2);
}

function obtenerClaseCalificacionProfesor(calificacion) {
    if (calificacion === null) return "tp-profesor-neutro";
    if (calificacion >= 8) return "tp-profesor-bueno";
    if (calificacion >= 6) return "tp-profesor-regular";
    return "tp-profesor-bajo";
}

function crearInformacionProfesor(profesor, estado) {
    const contenedor = document.createElement("span");
    contenedor.className = "tp-profesor-info";
    if (!profesor) {
        contenedor.classList.add("tp-profesor-neutro");
        contenedor.textContent = estado === "cargando"
            ? "Cargando..."
            : estado === "error"
                ? "No disponible"
                : "Sin información";
        return contenedor;
    }

    const calificacion = obtenerCalificacionProfesor(profesor);
    const opiniones = obtenerCantidadOpiniones(profesor);
    const nota = document.createElement("span");
    nota.className = obtenerClaseCalificacionProfesor(calificacion);
    nota.textContent = calificacion === null
        ? "Sin calificación"
        : `${calificacion.toFixed(1)} / 10`;

    const enlace = document.createElement("a");
    enlace.href = obtenerUrlProfesor(profesor);
    enlace.target = "_blank";
    enlace.rel = "noopener noreferrer";
    enlace.className = "tp-profesor-opiniones";
    enlace.textContent = `${opiniones} ${opiniones === 1 ? "opinión" : "opiniones"}`;
    enlace.title = `Ver perfil de ${profesor.n} ${profesor.a}`;
    enlace.addEventListener("click", evento => {
        evento.stopPropagation();
    });

    contenedor.append(nota, document.createTextNode(" | "), enlace);
    return contenedor;
}

function actualizarCeldaProfesor(celda, indice, estado, version) {
    const nombres = obtenerNombresCeldaProfesor(celda);
    if (!nombres.length) return;

    const firma = JSON.stringify([version, estado, nombres]);
    const elementosExistentes = celda.querySelectorAll(".tp-profesor-info");
    if (celda.dataset.tpProfesorFirma === firma &&
        elementosExistentes.length === nombres.length) {
        return;
    }

    elementosExistentes.forEach(elemento => elemento.remove());
    celda.dataset.tpProfesorFirma = firma;
    const nodos = Array.from(celda.childNodes);
    let nombreActual = "";
    let posicion = 0;

    function insertarInformacion(referencia) {
        const nombre = nombreActual.replace(/\s+/g, " ").trim();
        nombreActual = "";
        if (!nombre || nombre.split(" ").length < 2) return;
        const profesor = indice ? buscarProfesor(nombre, indice) : null;
        const informacion = crearInformacionProfesor(profesor, estado);
        celda.insertBefore(informacion, referencia);
        posicion++;
    }

    nodos.forEach(nodo => {
        if (nodo.nodeName === "BR") {
            insertarInformacion(nodo);
        } else {
            nombreActual += nodo.textContent || "";
        }
    });

    if (nombreActual.trim()) {
        insertarInformacion(null);
    }

    if (posicion === 0) {
        nombres.forEach(nombre => {
            const profesor = indice ? buscarProfesor(nombre, indice) : null;
            celda.appendChild(crearInformacionProfesor(profesor, estado));
        });
    }
}

function actualizarProfesoresMatricula(indice, estado, version) {
    const celdas = document.querySelectorAll(".tableHorarios tbody td.colHoProfesor");
    celdas.forEach(celda => {
        actualizarCeldaProfesor(celda, indice, estado, version);
    });
}