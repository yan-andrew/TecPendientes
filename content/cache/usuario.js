function obtenerUsuarioActual() {
    const contenedor = document.querySelector("#platform_user_info");
    
    if (!contenedor) return null;

    const texto = contenedor.textContent.trim();
    const coincidencia = texto.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);

    return coincidencia ? coincidencia[0].toLowerCase() : null;
}