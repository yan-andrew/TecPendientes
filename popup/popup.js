const clavesFuncionalidades = ["actividades", "cursos", "matricula"];
let configuracionPopup = { ...CONFIGURACION_PREDETERMINADA };

function actualizarContador() {
    const cantidad = clavesFuncionalidades.filter(clave =>
        configuracionPopup[clave]
    ).length;
    document.getElementById("contador").textContent =
        `${cantidad} de ${clavesFuncionalidades.length} funcionalidades activadas`;
}

function mostrarConfiguracionPopup(configuracion) {
    configuracionPopup = normalizarConfiguracion(configuracion);
    clavesFuncionalidades.forEach(clave => {
        document.getElementById(clave).checked = configuracionPopup[clave];
    });
    actualizarContador();
}

function mostrarEstadoPopup(mensaje, error = false) {
    const estado = document.getElementById("estado");
    estado.textContent = mensaje;
    estado.classList.toggle("error", error);
}

function habilitarInterruptores(habilitados) {
    clavesFuncionalidades.forEach(clave => {
        document.getElementById(clave).disabled = !habilitados;
    });
}

async function cambiarFuncionalidad(clave, activa) {
    habilitarInterruptores(false);
    const anterior = { ...configuracionPopup };
    try {
        const actual = await obtenerConfiguracion();
        const nueva = { ...actual, [clave]: activa };
        await guardarConfiguracion(nueva);
        mostrarConfiguracionPopup(nueva);
        mostrarEstadoPopup("Configuración guardada automáticamente");

    } catch (error) {
        mostrarConfiguracionPopup(anterior);
        mostrarEstadoPopup("No se pudo guardar la configuración", true);
        console.error("TecPendientes:", error);

    } finally {
        habilitarInterruptores(true);
    }
}

async function iniciarPopup() {
    document.getElementById("version").textContent =
        `v${chrome.runtime.getManifest().version}`;
    try {
        const configuracion = await obtenerConfiguracion();
        mostrarConfiguracionPopup(configuracion);

        clavesFuncionalidades.forEach(clave => {
            const interruptor = document.getElementById(clave);
            interruptor.addEventListener("change", () => {
                cambiarFuncionalidad(clave, interruptor.checked);
            });
        });

        observarConfiguracion(configuracion => {
            mostrarConfiguracionPopup(configuracion);
        });
        
        habilitarInterruptores(true);
        mostrarEstadoPopup("Configuración guardada automáticamente");
    } catch (error) {
        mostrarEstadoPopup("No se pudo cargar la configuración", true);
        console.error("TecPendientes:", error);
    }
}

iniciarPopup();