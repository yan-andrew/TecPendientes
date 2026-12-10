const CLAVE_CONFIGURACION = "tecpendientes:configuracion";
const CONFIGURACION_PREDETERMINADA = Object.freeze({
    actividades: true,
    cursos: true,
    matricula: true
});

function normalizarConfiguracion(configuracion) {
    const resultado = { ...CONFIGURACION_PREDETERMINADA };
    Object.keys(resultado).forEach(clave => {
        if (typeof configuracion?.[clave] === "boolean") {
            resultado[clave] = configuracion[clave];
        }
    });
    return resultado;
}

async function obtenerConfiguracion() {
    return new Promise((resolve, reject) => {
        chrome.storage.local.get(CLAVE_CONFIGURACION, datos => {
            const error = chrome.runtime.lastError;
            if (error) {
                reject(new Error(error.message));
                return;
            }
            resolve(normalizarConfiguracion(datos[CLAVE_CONFIGURACION]));
        });
    });
}

async function guardarConfiguracion(configuracion) {
    return new Promise((resolve, reject) => {
        chrome.storage.local.set({
            [CLAVE_CONFIGURACION]: normalizarConfiguracion(configuracion)
        }, () => {
            const error = chrome.runtime.lastError;
            if (error) {
                reject(new Error(error.message));
                return;
            }
            resolve();
        });
    });
}

function observarConfiguracion(callback) {
    const listener = (cambios, area) => {
        if (area !== "local" || !cambios[CLAVE_CONFIGURACION]) return;

        const cambio = cambios[CLAVE_CONFIGURACION];
        callback(
            normalizarConfiguracion(cambio.newValue),
            normalizarConfiguracion(cambio.oldValue)
        );
    };

    chrome.storage.onChanged.addListener(listener);
    return () => chrome.storage.onChanged.removeListener(listener);
}