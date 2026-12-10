const CLAVE_CACHE_PROFESORES = "tecpendientes:matricula:profesores:v1";
const DURACION_CACHE_PROFESORES = 24 * 60 * 60 * 1000;
let consultaDirectorioProfesores = null;

async function leerCacheProfesores() {
    try {
        return await new Promise((resolve, reject) => {
            chrome.storage.local.get(CLAVE_CACHE_PROFESORES, datos => {
                const error = chrome.runtime.lastError;
                if (error) {
                    reject(new Error(error.message));
                    return;
                }
                resolve(datos[CLAVE_CACHE_PROFESORES] || null);
            });
        });
    } catch (error) {
        console.error("TecPendientes: error al leer profesores", error);
        return null;
    }
}

async function guardarCacheProfesores(profesores) {
    try {
        await new Promise((resolve, reject) => {
            chrome.storage.local.set({
                [CLAVE_CACHE_PROFESORES]: {
                    profesores: profesores,
                    ultimaActualizacion: Date.now()
                }
            }, () => {
                const error = chrome.runtime.lastError;
                if (error) {
                    reject(new Error(error.message));
                    return;
                }
                resolve();
            });
        });
    } catch (error) {
        console.error("TecPendientes: error al guardar profesores", error);
    }
}

function cacheProfesoresValida(cache) {
    return Boolean(
        cache &&
        Array.isArray(cache.profesores) &&
        cache.profesores.length > 0 &&
        Number.isFinite(cache.ultimaActualizacion)
    );
}

function cacheProfesoresVigente(cache) {
    return cacheProfesoresValida(cache) &&
        Date.now() - cache.ultimaActualizacion < DURACION_CACHE_PROFESORES;
}

async function actualizarCacheProfesores() {
    if (consultaDirectorioProfesores) {
        return consultaDirectorioProfesores;
    }
    consultaDirectorioProfesores = (async () => {
        try {
            const profesores = await descargarDirectorioProfesores();
            await guardarCacheProfesores(profesores);
            return profesores;
        } catch (error) {
            console.error("TecPendientes: error al actualizar profesores", error);
            return null;
        } finally {
            consultaDirectorioProfesores = null;
        }
    })();
    return consultaDirectorioProfesores;
}