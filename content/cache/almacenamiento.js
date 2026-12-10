const VERSION_CACHE = 2;

function obtenerPrefijoCache(usuario) {
    return `tecpendientes:v${VERSION_CACHE}:${encodeURIComponent(usuario)}:`;
}

function obtenerClaveCurso(usuario, curso) {
    return `${obtenerPrefijoCache(usuario)}curso:${encodeURIComponent(curso.url)}`;
}

function obtenerClaveCalendario(usuario) {
    return `${obtenerPrefijoCache(usuario)}calendario`;
}

async function leerAlmacenamiento(claves = null) {
    try {
        return await new Promise((resolve, reject) => {
            chrome.storage.local.get(claves, datos => {
                const error = chrome.runtime.lastError;
                if (error) {
                    reject(new Error(error.message));
                    return;
                }
                resolve(datos);
            });
        });
    } catch (error) {
        console.error("TecPendientes: error al leer la caché", error);
        return {};
    }
}

async function escribirAlmacenamiento(datos) {
    try {
        await new Promise((resolve, reject) => {
            chrome.storage.local.set(datos, () => {
                const error = chrome.runtime.lastError;
                if (error) {
                    reject(new Error(error.message));
                    return;
                }
                resolve();
            });
        });
    } catch (error) {
        console.error("TecPendientes: error al guardar la caché", error);
    }
}

async function eliminarAlmacenamiento(claves) {
    if (!claves.length) return;
    try {
        await new Promise((resolve, reject) => {
            chrome.storage.local.remove(claves, () => {
                const error = chrome.runtime.lastError;
                if (error) {
                    reject(new Error(error.message));
                    return;
                }
                resolve();
            });
        });
    } catch (error) {
        console.error("TecPendientes: error al eliminar registros", error);
    }
}

async function cargarCacheUsuario(usuario) {
    if (!usuario) return {};
    const datos = await leerAlmacenamiento();
    const prefijo = obtenerPrefijoCache(usuario);

    return Object.fromEntries(
        Object.entries(datos).filter(([clave]) => clave.startsWith(prefijo))
    );
}

function serializarActividades(actividades) {
    return actividades.map(actividad => ({...actividad,
        fechaEntrega: actividad.fechaEntrega instanceof Date
            ? actividad.fechaEntrega.toISOString()
            : actividad.fechaEntrega
    }));
}

function recuperarActividades(actividades) {
    if (!Array.isArray(actividades)) return [];
    
    return actividades.map(actividad => ({...actividad, fechaEntrega: new Date(actividad.fechaEntrega)})).filter(
        actividad => !Number.isNaN(actividad.fechaEntrega.getTime()));
}

function obtenerRegistroCurso(cache, usuario, curso) {
    if (!usuario) return null;

    return cache[obtenerClaveCurso(usuario, curso)] || null;
}

async function guardarRegistroCurso(usuario, curso, registro) {
    if (!usuario) return;

    await escribirAlmacenamiento({
        [obtenerClaveCurso(usuario, curso)]: {
            ...registro,
            ultimaActualizacion: Date.now()
        }
    });
}

async function guardarCalendarioCache(usuario, actividades) {
    if (!usuario) return;

    await escribirAlmacenamiento({
        [obtenerClaveCalendario(usuario)]: {
            actividades: serializarActividades(actividades),
            ultimaActualizacion: Date.now()
        }
    });
}

function recuperarCalendarioCache(cache, usuario) {
    if (!usuario) return [];
    const registro = cache[obtenerClaveCalendario(usuario)];

    return recuperarActividades(registro?.actividades);
}

function estructuraAcademicaValida(periodos) {
    const lista = document.querySelector("#tree-dotlrn_class_instance");

    if (!lista || !periodos.length) return false;

    const elementos = lista.querySelectorAll(":scope > li");

    if (elementos.length !== periodos.length) return false;

    if (periodos.filter(periodo => periodo.actual).length !== 1) return false;

    return periodos.every(periodo =>
        periodo.nombre &&
        periodo.cursos.length > 0 &&
        periodo.cursos.every(curso => curso.url && curso.nombre)
    );
}

async function limpiarCacheCursos(usuario, cache, periodos) {
    if (!usuario || !estructuraAcademicaValida(periodos)) return;

    const prefijo = `${obtenerPrefijoCache(usuario)}curso:`;

    const clavesActuales = new Set(
        periodos.flatMap(periodo =>
            periodo.cursos.map(curso => obtenerClaveCurso(usuario, curso))
        )
    );

    const clavesObsoletas = Object.keys(cache).filter(clave =>
        clave.startsWith(prefijo) && !clavesActuales.has(clave)
    );

    await eliminarAlmacenamiento(clavesObsoletas);
}