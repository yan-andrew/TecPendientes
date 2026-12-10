function obtenerComunidades() {
    const comunidades = [];
    const elementos = document.querySelectorAll("#tree-dotlrn_club > li");
    elementos.forEach((elemento, indice) => {
        const enlace = elemento.querySelector(":scope > a");
        if (!enlace) return;
        const subcomunidades = [];
        elemento.querySelectorAll(":scope > ul > li > a").forEach(subenlace => {
            subcomunidades.push({
                nombre: subenlace.textContent.trim(),
                url: subenlace.href,
                enlace: subenlace.cloneNode(true)
            });
        });
        comunidades.push({
            nombre: enlace.textContent.trim(),
            url: enlace.href,
            enlace: enlace.cloneNode(true),
            desplegado: indice === 0,
            subcomunidades: subcomunidades
        });
    });
    return comunidades;
}