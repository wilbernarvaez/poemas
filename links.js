// Cargar poemas guardados al abrir la página
window.onload = function () {
    const poemasGuardados = JSON.parse(localStorage.getItem("poemas")) || [];
    poemasGuardados.forEach(poema => mostrarPoema(poema));
};

function guardarPoema() {
    const textarea = document.getElementById("poema");
    const texto = textarea.value.trim();

    if (texto === "") {
        alert("Escribe un poema primero ❤️");
        return;
    }

    const poemas = JSON.parse(localStorage.getItem("poemas")) || [];
    poemas.push(texto);

    localStorage.setItem("poemas", JSON.stringify(poemas));

    mostrarPoema(texto);
    textarea.value = "";
}

function mostrarPoema(texto) {
    const lista = document.getElementById("lista-poemas");

    const div = document.createElement("div");
    div.className = "poema";
    div.innerText = texto;

    lista.prepend(div);
}
