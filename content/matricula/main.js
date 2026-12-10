let indiceProfesoresMatricula = null;
let estadoProfesoresMatricula = "cargando";
let versionProfesoresMatricula = 0;
let actualizacionMatriculaProgramada = false;
let matriculaActiva = false;
let observadorMatricula = null;
let versionConfiguracionMatricula = 0;

function mostrarProfesoresMatricula() {
    if (!matriculaActiva) return;
    actualizarProfesoresMatricula(
        indiceProfesoresMatricula,
        estadoProfesoresMatricula,
        versionProfesoresMatricula
    );
}

function establecerDirectorioMatricula(profesores) {
    if (!matriculaActiva) return;
    indiceProfesoresMatricula = crearIndiceProfesores(profesores);
    estadoProfesoresMatricula = "disponible";
    versionProfesoresMatricula++;
    mostrarProfesoresMatricula();
}

function programarActualizacionMatricula() {
    if (!matriculaActiva || actualizacionMatriculaProgramada) return;
    actualizacionMatriculaProgramada = true;
    requestAnimationFrame(() => {
        actualizacionMatriculaProgramada = false;
        if (!matriculaActiva) return;
        mostrarProfesoresMatricula();
    });
}

function observarCambiosMatricula() {
    if (observadorMatricula) return;

    observadorMatricula = new MutationObserver(() => {
        programarActualizacionMatricula();
    });

    observadorMatricula.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true
    });
}

function detenerObservadorMatricula() {
    if (!observadorMatricula) return;

    observadorMatricula.disconnect();
    observadorMatricula = null;
}

function ocultarProfesoresMatricula() {
    document.querySelectorAll(".tableHorarios .tp-profesor-info").forEach(elemento => {elemento.remove();});
    document.querySelectorAll(".tableHorarios td.colHoProfesor").forEach(celda => {delete celda.dataset.tpProfesorFirma;});
}

function configuracionMatriculaVigente(version) {
    return matriculaActiva && version === versionConfiguracionMatricula;
}

async function activarMatricula() {
    if (matriculaActiva) return;

    matriculaActiva = true;
    const version = ++versionConfiguracionMatricula;

    cargarEstilosMatricula();
    observarCambiosMatricula();

    estadoProfesoresMatricula = indiceProfesoresMatricula ? "disponible" : "cargando";
    mostrarProfesoresMatricula();

    try {
        const cache = await leerCacheProfesores();
        if (!configuracionMatriculaVigente(version)) return;
        if (cacheProfesoresValida(cache)) {
            establecerDirectorioMatricula(cache.profesores);
        }
        if (cacheProfesoresVigente(cache)) return;
        const profesores = await actualizarCacheProfesores();
        if (!configuracionMatriculaVigente(version)) return;
        if (profesores) {
            establecerDirectorioMatricula(profesores);
        } else if (!indiceProfesoresMatricula) {
            estadoProfesoresMatricula = "error";
            mostrarProfesoresMatricula();
        }
    } catch (error) {
        console.error("TecPendientes: error al activar matrícula", error);
        if (!configuracionMatriculaVigente(version)) return;
        if (!indiceProfesoresMatricula) {
            estadoProfesoresMatricula = "error";
            mostrarProfesoresMatricula();
        }
    }
}

function desactivarMatricula() {
    matriculaActiva = false;
    versionConfiguracionMatricula++;
    detenerObservadorMatricula();
    ocultarProfesoresMatricula();
}

function aplicarConfiguracionMatricula(configuracion) {
    if (configuracion.matricula) {
        activarMatricula();
    } else {
        desactivarMatricula();
    }
}

async function iniciarMatricula() {
    let configuracion;

    try {
        configuracion = await obtenerConfiguracion();
    } catch (error) {
        console.error("TecPendientes: error al cargar configuración", error);
        configuracion = { ...CONFIGURACION_PREDETERMINADA };
    }

    observarConfiguracion((nueva, anterior) => {
        if (nueva.matricula === anterior.matricula) return;
        aplicarConfiguracionMatricula(nueva);
    });

    aplicarConfiguracionMatricula(configuracion);
}

iniciarMatricula();