function extraerDirectorioProfesores(html) {
    const coincidencia = html.match(/var\s+dataSet\s*=\s*(\[[\s\S]*?\]);/);
    if (!coincidencia) {
        throw new Error("No se encontró el directorio de profesores");
    }
    
    const profesores = JSON.parse(coincidencia[1]);
    if (!Array.isArray(profesores) || !profesores.length) {
        throw new Error("El directorio de profesores está vacío");
    }

    const registros = profesores.filter(profesor =>
        profesor &&
        /^\d+$/.test(String(profesor.i)) &&
        typeof profesor.n === "string" &&
        typeof profesor.a === "string"
    );

    if (!registros.length) {
        throw new Error("El directorio no contiene registros válidos");
    }

    return registros.map(profesor => ({
        i: profesor.i,
        n: profesor.n,
        a: profesor.a,
        d: profesor.d,
        m: profesor.m,
        c: profesor.c
    }));
}

async function descargarDirectorioProfesores() {
    const respuesta = await new Promise((resolve, reject) => {
        chrome.runtime.sendMessage({
            accion: "leerDirectorioProfesores"
        }, resultado => {
            const error = chrome.runtime.lastError;
            if (error) {
                reject(new Error(error.message));
                return;
            }
            resolve(resultado);
        });
    });

    if (!respuesta?.ok || typeof respuesta.html !== "string") {
        throw new Error(respuesta?.error || "No se pudo consultar el directorio");
    }

    return extraerDirectorioProfesores(respuesta.html);
}