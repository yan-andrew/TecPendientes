function normalizarNombreProfesor(nombre) {
    return String(nombre || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function obtenerClaveNombreCompleto(nombre) {
    return normalizarNombreProfesor(nombre)
        .split(" ")
        .filter(Boolean)
        .sort()
        .join(" ");
}

function obtenerDatosNombreProfesor(nombreCompleto) {
    const partes = normalizarNombreProfesor(nombreCompleto)
        .split(" ")
        .filter(Boolean);
    if (partes.length < 2) return null;

    return {
        primerApellido: partes[0],
        segundoApellido: partes.length >= 3 ? partes[1] : null,
        nombre: partes.length >= 3 ? partes[2] : partes[1]
    };
}

function crearIndiceProfesores(profesores) {
    const indice = {
        completos: new Map(),
        principales: new Map(),
        secundarios: new Map()
    };

    profesores.forEach(profesor => {
        const nombres = normalizarNombreProfesor(profesor.n).split(" ").filter(Boolean);
        const apellidos = normalizarNombreProfesor(profesor.a).split(" ").filter(Boolean);
            
        if (!nombres.length || !apellidos.length) return;

        const claveCompleta = obtenerClaveNombreCompleto(
            `${profesor.n} ${profesor.a}`
        );

        if (!indice.completos.has(claveCompleta)) {
            indice.completos.set(claveCompleta, profesor);
        }
        const clavePrincipal = `${nombres[0]}|${apellidos[0]}`;

        if (!indice.principales.has(clavePrincipal)) {
            indice.principales.set(clavePrincipal, profesor);
        }

        apellidos.slice(1).forEach(apellido => {
            const claveSecundaria = `${nombres[0]}|${apellido}`;
            if (!indice.secundarios.has(claveSecundaria)) {
                indice.secundarios.set(claveSecundaria, profesor);
            }
        });
    });
    return indice;
}

function buscarProfesor(nombreCompleto, indice) {
    const claveCompleta = obtenerClaveNombreCompleto(nombreCompleto);
    const coincidenciaCompleta = indice.completos.get(claveCompleta);

    if (coincidenciaCompleta) {
        return coincidenciaCompleta;
    }

    const datos = obtenerDatosNombreProfesor(nombreCompleto);

    if (!datos) return null;

    const clavePrincipal = `${datos.nombre}|${datos.primerApellido}`;
    const coincidenciaPrincipal = indice.principales.get(clavePrincipal);

    if (coincidenciaPrincipal) {
        return coincidenciaPrincipal;
    }

    const coincidenciaInvertida = indice.secundarios.get(clavePrincipal);
    if (coincidenciaInvertida) {
        return coincidenciaInvertida;
    }

    if (datos.segundoApellido) {
        const claveSecundaria = `${datos.nombre}|${datos.segundoApellido}`;
        return indice.principales.get(claveSecundaria) ||
            indice.secundarios.get(claveSecundaria) ||
            null;
    }
    return null;
}

function obtenerUrlProfesor(profesor) {
    const nombre = `${profesor.n} ${profesor.a}`
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim()
        .replace(/\s+/g, "-");
    return `https://costarica.misprofesores.com/profesores/${encodeURIComponent(nombre)}_${profesor.i}`;
}

function obtenerCalificacionProfesor(profesor) {
    if (profesor.c === null || profesor.c === undefined || profesor.c === "") {
        return null;
    }

    const calificacion = Number(profesor.c);
    return Number.isFinite(calificacion) && calificacion >= 0 && calificacion <= 10
        ? calificacion
        : null;
}

function obtenerCantidadOpiniones(profesor) {
    const cantidad = Number(profesor.m);
    return Number.isInteger(cantidad) && cantidad >= 0 ? cantidad : 0;
}