const INTERVALO_ACTUALIZACION = 5 * 60 * 1000;
const usuarioInicial = obtenerUsuarioActual();

let configuracionTecDigital = { ...CONFIGURACION_PREDETERMINADA };
let actualizacionEnCurso = false;
let actualizacionPendiente = false;
let ultimaActualizacion = 0;
let versionConfiguracionTecDigital = 0;

function configuracionTecDigitalVigente(version) {
    return version === versionConfiguracionTecDigital;
}

async function analizarCurso(curso, buscarActividades, version) {
    try {
        if (!configuracionTecDigitalVigente(version)) return null;

        const respuestaCurso = await leerPagina(curso.url);

        if (!respuestaCurso || !respuestaCurso.ok) return null;

        if (!configuracionTecDigitalVigente(version)) return null;
        const contenidoCurso = convertirHTML(respuestaCurso.html);

        if (tieneAdmin(contenidoCurso)) {
            return {
                estado: "administrador",
                calificacion: null,
                actividades: []
            };
        }
        const urlEvaluaciones = obtenerUrlEvaluaciones(contenidoCurso, curso.url);

        if (!urlEvaluaciones) return null;
        const respuestaEvaluaciones = await leerPagina(urlEvaluaciones);

        if (!respuestaEvaluaciones || !respuestaEvaluaciones.ok) return null;

        if (!configuracionTecDigitalVigente(version)) return null;

        const contenidoEvaluaciones = convertirHTML(respuestaEvaluaciones.html);
        const evaluacionesValidas = contenidoEvaluaciones.querySelector("#total_grade, #final_grade");

        if (!evaluacionesValidas) return null;

        const calificacion = obtenerCalificacion(contenidoEvaluaciones);
        const actividades = buscarActividades ? detectarActividades(contenidoEvaluaciones, curso.nombre, curso.url, urlEvaluaciones) : [];

        return {
            estado: "estudiante",
            calificacion: calificacion,
            actividades: actividades
        };
    } catch (error) {
        console.error("TecPendientes: error al analizar", curso.nombre, error);
        return null;
    }
}

function mostrarActividadesDisponibles(actividadesCursos, eventosCalendario, version) {
    if (!configuracionTecDigital.actividades) return;

    if (!configuracionTecDigitalVigente(version)) return;

    const actividades = [...Array.from(actividadesCursos.values()).flat(), ...eventosCalendario];
    const resultado = clasificarActividades(actividades);

    actualizarPanelActividades(resultado);
}

async function actualizarCurso(curso, esActual, usuario, registro, actividadesCursos, configuracion, version) {
    if (!configuracionTecDigitalVigente(version)) return;

    if (!esActual && !configuracion.cursos) return;

    if (!esActual && registro?.definitiva === true) return;

    if (esActual && registro?.definitiva === true) {
        registro = {...registro, definitiva: false};
        await guardarRegistroCurso(usuario, curso, registro);
    }

    if (!configuracionTecDigitalVigente(version)) return;

    const buscarActividades = esActual && configuracion.actividades;
    const resultado = await analizarCurso(curso, buscarActividades, version);

    if (!configuracionTecDigitalVigente(version)) return;

    if (!resultado) {
        if (configuracionTecDigital.cursos && curso.celdaNotaSinPonderar && curso.celdaNotaPonderada) {
            mostrarErrorCalificacion(curso);
        }
        return;
    }

    if (configuracionTecDigital.cursos && curso.celdaNotaSinPonderar && curso.celdaNotaPonderada) {
        actualizarCalificacionCurso(curso, resultado.calificacion);
    }

    if (buscarActividades && configuracionTecDigital.actividades) {
        actividadesCursos.set(curso.url, resultado.actividades);
    }

    await guardarRegistroCurso(usuario, curso, {
        nombre: curso.nombre,
        url: curso.url,
        estado: resultado.estado,
        calificacion: resultado.calificacion,
        actividades: buscarActividades
            ? serializarActividades(resultado.actividades)
            : esActual
                ? registro?.actividades || []
                : [],
        definitiva: !esActual
    });
}

async function iniciar(cargaInicial = true, version = versionConfiguracionTecDigital) {
    const configuracion = { ...configuracionTecDigital };

    if (!configuracion.actividades && !configuracion.cursos) return;

    if (!configuracionTecDigitalVigente(version)) return;

    cargarEstilosTecPendientes();

    if (configuracion.actividades && cargaInicial) {
        mostrarPanelCargando();
    }

    const usuario = obtenerUsuarioActual();
    const periodos = obtenerPeriodosAcademicos();
    const periodoActual = periodos.find(periodo => periodo.actual) || periodos[0];

    if (configuracion.cursos) {
        const comunidades = obtenerComunidades();
        mostrarPanelComunidades(comunidades);
        mostrarPanelCursos(periodos);
    }

    const cache = await cargarCacheUsuario(usuario);

    if (!configuracionTecDigitalVigente(version)) return;

    const actividadesCursos = new Map();
    let eventosCalendario = configuracion.actividades ? recuperarCalendarioCache(cache, usuario) : [];
    let hayCacheActividades = Boolean(
        configuracion.actividades &&
        usuario &&
        cache[obtenerClaveCalendario(usuario)]
    );

    periodos.forEach(periodo => {
        periodo.cursos.forEach(curso => {
            const registro = obtenerRegistroCurso(cache, usuario, curso);
            if (!registro) return;

            if (configuracion.cursos && curso.celdaNotaSinPonderar && curso.celdaNotaPonderada) {
                actualizarCalificacionCurso(curso, registro.calificacion);
            }

            if (configuracion.actividades && periodo === periodoActual) {
                const actividades = recuperarActividades(registro.actividades).map(actividad => ({
                    ...actividad,
                    curso: curso.nombre
                }));
                actividadesCursos.set(curso.url, actividades);
                if (!registro.definitiva) {
                    hayCacheActividades = true;
                }
            }
        });
    });

    if (configuracion.actividades && hayCacheActividades) {
        mostrarActividadesDisponibles(actividadesCursos, eventosCalendario, version);
    }

    const consultasActuales = [];
    const consultasHistoricas = [];

    periodos.forEach(periodo => {
        const esActual = periodo === periodoActual;
        if (!esActual && !configuracion.cursos) return;

        periodo.cursos.forEach(curso => {
            const registro = obtenerRegistroCurso(cache, usuario, curso);
            const consulta = actualizarCurso(
                curso,
                esActual,
                usuario,
                registro,
                actividadesCursos,
                configuracion,
                version
            );

            if (esActual) {
                consultasActuales.push(consulta);
            } else {
                consultasHistoricas.push(consulta);
            }
        });
    });

    const consultaCalendario = configuracion.actividades
        ? (async () => {
            const eventos = await obtenerActividadesCalendario();

            if (!configuracionTecDigitalVigente(version)) return;

            if (eventos !== null) {
                eventosCalendario = eventos;
                await guardarCalendarioCache(usuario, eventos);
            }
        })() : Promise.resolve();

    const limpiezaCache = limpiarCacheCursos(usuario, cache, periodos);
    await Promise.all([...consultasActuales,consultaCalendario]);

    if (configuracion.actividades) {
        mostrarActividadesDisponibles(actividadesCursos, eventosCalendario, version);
    }

    await Promise.all([...consultasHistoricas,limpiezaCache]);
}

async function ejecutarActualizacion(cargaInicial = false) {
    if (actualizacionEnCurso) {
        if (cargaInicial) {
            actualizacionPendiente = true;
        }
        return;
    }

    if (!configuracionTecDigital.actividades && !configuracionTecDigital.cursos) return;

    if (!cargaInicial && document.hidden) return;

    if (obtenerUsuarioActual() !== usuarioInicial) {
        window.location.reload();
        return;
    }

    actualizacionEnCurso = true;
    const version = versionConfiguracionTecDigital;

    try {
        await iniciar(cargaInicial, version);
    } catch (error) {
        console.error("TecPendientes: error durante la actualización", error);
    } finally {
        ultimaActualizacion = Date.now();
        actualizacionEnCurso = false;

        if (actualizacionPendiente) {
            actualizacionPendiente = false;
            ejecutarActualizacion(true);
        }
    }
}

function comprobarActualizacion() {
    if (!configuracionTecDigital.actividades && !configuracionTecDigital.cursos) return;

    if (document.hidden || actualizacionEnCurso) return;

    if (Date.now() - ultimaActualizacion >= INTERVALO_ACTUALIZACION) {
        ejecutarActualizacion();
    }
}

function aplicarConfiguracionTecDigital(configuracion) {
    const anterior = configuracionTecDigital;
    configuracionTecDigital = normalizarConfiguracion(configuracion);

    const cambioActividades = anterior.actividades !== configuracionTecDigital.actividades;
    const cambioCursos = anterior.cursos !== configuracionTecDigital.cursos;

    if (!cambioActividades && !cambioCursos) return;

    versionConfiguracionTecDigital++;

    if (!configuracionTecDigital.actividades) {
        ocultarPanelActividades();
    } else if (cambioActividades) {
        mostrarPanelCargando();
    }

    if (!configuracionTecDigital.cursos) {
        ocultarPanelCursos();
        ocultarPanelComunidades();
    } else if (cambioCursos) {
        cargarEstilosTecPendientes();
        mostrarPanelComunidades(obtenerComunidades());
        mostrarPanelCursos(obtenerPeriodosAcademicos());
    }

    if (configuracionTecDigital.actividades || configuracionTecDigital.cursos) {
        ejecutarActualizacion(true);
    } else {
        actualizacionPendiente = false;
    }
}

async function iniciarTecDigital() {
    try {
        configuracionTecDigital = await obtenerConfiguracion();
    } catch (error) {
        console.error("TecPendientes: error al cargar configuración", error);
    }

    observarConfiguracion(configuracion => {
        aplicarConfiguracionTecDigital(configuracion);
    });

    document.addEventListener("visibilitychange", comprobarActualizacion);
    setInterval(comprobarActualizacion, INTERVALO_ACTUALIZACION);
    ejecutarActualizacion(true);
}

iniciarTecDigital();