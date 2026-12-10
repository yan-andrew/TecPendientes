const URL_DIRECTORIO_PROFESORES = "https://costarica.misprofesores.com/escuelas/ITCR-Instituto-Tecnologico-de-Costa-Rica_1135";
let solicitudDirectorioProfesores = null;

chrome.runtime.onMessage.addListener((mensaje, sender, sendResponse) => {
    if (mensaje.accion === "leerPagina") {
        leerPagina(mensaje.url).then(sendResponse);
        return true;
    }

    if (mensaje.accion === "leerDirectorioProfesores") {
        leerDirectorioProfesores().then(sendResponse);
        return true;
    }
});

async function leerPagina(url, intento = 1) {
    console.log("Consultando:", url);
    const controlador = new AbortController();
    const timeout = setTimeout(() => {
        controlador.abort();
    }, 8000);

    try {
        const respuesta = await fetch(url, {
            method: "GET",
            credentials: "include",
            signal: controlador.signal
        });

        const html = await respuesta.text();
        console.log("Status:", respuesta.status);

        return {
            ok: respuesta.ok,
            status: respuesta.status,
            url: respuesta.url,
            html: html
        };
    } catch (error) {
        console.log("Error consultando página:", error);

        if (intento < 2) {
            console.log("Reintentando:", url);
            return leerPagina(url, intento + 1);
        }

        return {
            ok: false,
            error: error.message
        };
    } finally {
        clearTimeout(timeout);
    }
}

async function leerDirectorioProfesores() {
    if (solicitudDirectorioProfesores) {
        return solicitudDirectorioProfesores;
    }

    solicitudDirectorioProfesores = (async () => {
        const controlador = new AbortController();
        const timeout = setTimeout(() => {controlador.abort();}, 15000);

        try {
            const respuesta = await fetch(URL_DIRECTORIO_PROFESORES, {
                method: "GET",
                credentials: "omit",
                signal: controlador.signal
            });

            if (!respuesta.ok) {
                return {
                    ok: false,
                    status: respuesta.status,
                    error: `Error HTTP ${respuesta.status}`
                };
            }

            const html = await respuesta.text();

            return {
                ok: true,
                status: respuesta.status,
                url: respuesta.url,
                html: html
            };
        } catch (error) {
            console.error("TecPendientes: error al consultar Mis Profesores", error);
            return {
                ok: false,
                error: error.message
            };

        } finally {
            clearTimeout(timeout);
            solicitudDirectorioProfesores = null;
        }
    })();
    return solicitudDirectorioProfesores;
}