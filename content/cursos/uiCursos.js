function crearFilaCurso(curso) {
    const fila = document.createElement("tr");
    fila.dataset.cursoUrl = curso.url;
    const celdaCurso = document.createElement("td");
    const celdaNotaSinPonderar = document.createElement("td");
    const celdaNotaPonderada = document.createElement("td");

    celdaCurso.appendChild(curso.enlace.cloneNode(true));
    celdaNotaSinPonderar.className = "tp-nota-curso";
    celdaNotaPonderada.className = "tp-nota-curso";
    celdaNotaSinPonderar.textContent = "Cargando...";
    celdaNotaPonderada.textContent = "Cargando...";

    curso.celdaNotaSinPonderar = celdaNotaSinPonderar;
    curso.celdaNotaPonderada = celdaNotaPonderada;

    fila.append(celdaCurso, celdaNotaSinPonderar, celdaNotaPonderada);
    return fila;
}

function crearTablaPeriodo(periodo) {
    const contenedor = document.createElement("div");
    contenedor.className = "tp-periodo";

    const encabezado = document.createElement("button");
    encabezado.type = "button";
    encabezado.className = "tp-periodo-encabezado";

    const titulo = document.createElement("span");
    titulo.textContent = `${periodo.nombre} (${periodo.cursos.length})`;

    const indicador = document.createElement("span");
    indicador.textContent = periodo.desplegado ? "−" : "+";
    encabezado.append(titulo, indicador);
    encabezado.setAttribute("aria-expanded", String(periodo.desplegado));

    const tabla = document.createElement("table");
    tabla.className = "tp-tabla-cursos";
    tabla.hidden = !periodo.desplegado;
    tabla.innerHTML = "<thead><tr><th>Curso</th><th>Nota total</th><th>Nota final</th></tr></thead>";

    const cuerpo = document.createElement("tbody");
    periodo.cursos.forEach(curso => {
        cuerpo.appendChild(crearFilaCurso(curso));
    });

    tabla.appendChild(cuerpo);

    encabezado.addEventListener("click", () => {
        tabla.hidden = !tabla.hidden;
        indicador.textContent = tabla.hidden ? "+" : "−";
        encabezado.setAttribute("aria-expanded", String(!tabla.hidden));
    });

    contenedor.append(encabezado, tabla);
    return contenedor;
}

function mostrarPanelCursos(periodos) {
    const listaOriginal = document.querySelector("#tree-dotlrn_class_instance");

    if (!listaOriginal || !periodos.length) return;
    const panelExistente = document.getElementById("tec-pendientes-cursos");

    if (panelExistente) {
        const filas = new Map(
            Array.from(panelExistente.querySelectorAll("tr[data-curso-url]")).map(fila => [
                fila.dataset.cursoUrl,
                fila
            ])
        );

        periodos.forEach(periodo => {
            periodo.cursos.forEach(curso => {
                const fila = filas.get(curso.url);
                if (!fila) return;
                curso.celdaNotaSinPonderar = fila.cells[1];
                curso.celdaNotaPonderada = fila.cells[2];
            });
        });
        return;
    }

    const panel = document.createElement("div");
    panel.id = "tec-pendientes-cursos";

    periodos.forEach(periodo => {
        panel.appendChild(crearTablaPeriodo(periodo));
    });

    listaOriginal.after(panel);
    listaOriginal.hidden = true;
}


function crearTablaComunidad(comunidad) {
    const contenedor = document.createElement("div");
    contenedor.className = "tp-periodo";

    const encabezado = document.createElement("div");
    encabezado.className = "tp-periodo-encabezado";
    encabezado.appendChild(comunidad.enlace.cloneNode(true));
    contenedor.appendChild(encabezado);

    if (!comunidad.subcomunidades.length) return contenedor;

    const indicador = document.createElement("button");
    indicador.type = "button";
    indicador.className = "tp-comunidad-indicador";
    indicador.textContent = comunidad.desplegado ? "−" : "+";
    indicador.setAttribute("aria-expanded", String(comunidad.desplegado));
    indicador.setAttribute("aria-label", `Desplegar o contraer ${comunidad.nombre}`);
    encabezado.appendChild(indicador);

    const tabla = document.createElement("table");
    tabla.className = "tp-tabla-comunidades";
    tabla.hidden = !comunidad.desplegado;

    const cuerpo = document.createElement("tbody");
    comunidad.subcomunidades.forEach(subcomunidad => {
        const fila = document.createElement("tr");
        const celda = document.createElement("td");
        celda.appendChild(subcomunidad.enlace.cloneNode(true));
        fila.appendChild(celda);
        cuerpo.appendChild(fila);
    });

    tabla.appendChild(cuerpo);
    indicador.addEventListener("click", () => {
        tabla.hidden = !tabla.hidden;
        indicador.textContent = tabla.hidden ? "+" : "−";
        indicador.setAttribute("aria-expanded", String(!tabla.hidden));
    });

    contenedor.appendChild(tabla);
    return contenedor;
}

function mostrarPanelComunidades(comunidades) {
    const listaOriginal = document.querySelector("#tree-dotlrn_club");

    if (!listaOriginal || !comunidades.length || document.getElementById("tec-pendientes-comunidades")) return;

    const panel = document.createElement("div");
    panel.id = "tec-pendientes-comunidades";
    comunidades.forEach(comunidad => {
        panel.appendChild(crearTablaComunidad(comunidad));
    });

    listaOriginal.after(panel);
    listaOriginal.hidden = true;
}

function ocultarPanelCursos() {
    document.getElementById("tec-pendientes-cursos")?.remove();
    const listaOriginal = document.querySelector("#tree-dotlrn_class_instance");
    
    if (listaOriginal) {
        listaOriginal.hidden = false;
    }
}
function ocultarPanelComunidades() {
    document.getElementById("tec-pendientes-comunidades")?.remove();
    const listaOriginal = document.querySelector("#tree-dotlrn_club");

    if (listaOriginal) {
        listaOriginal.hidden = false;
    }
}