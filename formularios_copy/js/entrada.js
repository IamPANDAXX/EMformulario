function iniciarFormulario() {
    const loader = document.getElementById("loader");
    if (loader) loader.classList.remove("hidden");

    setTimeout(() => {
        localStorage.setItem("form_iniciado", "1");
        window.location.href = "formulario_part_1.html";
    }, 600);
}