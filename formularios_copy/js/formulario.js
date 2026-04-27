//////////////// CONFIG GLOBAL DE PASOS //////////////////
const pasos = [
    "formulario_part_1.html",
    "formulario_part_2.html",
    "formulario_part_3.html" //si van agregar mas html con mas preguntas agreguen aqui el html en orden para que lo encuentre amiguito!
];

/////////////////////////////////////////////////////////
//INPUTS SELECCION

//manejo de selección (checkbox o radio) de forma dinámica
function handleInputSelection(input) {
    const container = input.closest('tr') || input.closest('.contenedor-general');
    const inputs = container.querySelectorAll('input'); //busca todos los inputs (checkboxes o radios)
    
    //si es checkbox, solo desmarcar los demás checkboxes
    if (input.type === 'checkbox') {
        inputs.forEach(i => {
            if (i !== input) i.checked = false; //desmarcar los demás
        });
    }
    //si es radio, desmarcar todos los radios de ese grupo (pero no otros checkboxes)
    else if (input.type === 'radio') {
        inputs.forEach(i => {
            if (i !== input) i.checked = false; //desmarcar los demás
        });
    }


    limpiarError(container);
    actualizarProgreso();
}

//limpiar errores (remover mensajes de error)
function limpiarError(elemento) {
    elemento.classList.remove('error');
    const mensaje = elemento.querySelector('.mensaje-error');
    if (mensaje) mensaje.remove();
}

let primerErrorMostrado = false;
//mostrar error de forma animada
function mostrarError(elemento, texto) {
    if (!elemento.querySelector('.mensaje-error')) {
        const mensaje = document.createElement('div');
        mensaje.classList.add('mensaje-error', 'animated', 'fadeIn');
        mensaje.textContent = texto;
        elemento.classList.add('error');
        elemento.appendChild(mensaje);
    }

    if (!primerErrorMostrado) {
        elemento.scrollIntoView({ behavior: 'smooth', block: 'center' });
        primerErrorMostrado = true;
    }
}
/////////////////////////////////////////////////////////
// VALIDAR SOLO EL PASO ACTUAL
function validarPasoActual() {
    let todoBien = true;
    primerErrorMostrado = false;

    document.querySelectorAll('.error').forEach(el => {
        el.classList.remove('error');
        const msg = el.querySelector('.mensaje-error');
        if (msg) msg.remove();
    });

    const contenedores = document.querySelectorAll('.contenedor-general');

    contenedores.forEach(contenedor => {
        if (contenedor.classList.contains('opcional')) return;

        let valido = false;

        const inputs = contenedor.querySelectorAll('input');
        const textarea = contenedor.querySelector('textarea');
        const select = contenedor.querySelector('select');
        const file = contenedor.querySelector('input[type="file"]');

        inputs.forEach(i => {
        if (i.type === 'checkbox' || i.type === 'radio') {
            if (i.checked) valido = true;
            } else {
                if (i.value.trim() !== '') valido = true;
            }
        });
        if (textarea && textarea.value.trim() !== '') valido = true;
        if (select && select.value !== '') valido = true;
        if (file && file.files.length > 0) valido = true;

        if (!valido) {
            todoBien = false;
            mostrarError(contenedor, '⚠️ Completa este campo.');
        }
    });

    return todoBien;
}

//////////////////////////////////////////////////////////
// GUARDAR DATOS DEL PASO
function guardarDatosPaso() {
    const step = document.body.dataset.step;
    const data = JSON.parse(localStorage.getItem('formData')) || {};

    document.querySelectorAll('input, textarea, select').forEach((el, i) => {
        const key = `${step}-${i}`;

        if (el.type === 'radio' || el.type === 'checkbox') {
            data[key] = el.checked;
        } else {
            data[key] = el.value;
        }
    });

    localStorage.setItem('formData', JSON.stringify(data));
}

//////////////////////////////////////////////////////////
// RESTAURAR DATOS
function restaurarDatosPaso() {
    const step = document.body.dataset.step;
    const data = JSON.parse(localStorage.getItem('formData'));

    if (!data) return;

    document.querySelectorAll('input, textarea, select').forEach((el, i) => {
        const key = `${step}-${i}`;

        if (data[key] !== undefined) {
            if (el.type === 'radio' || el.type === 'checkbox') {
                el.checked = data[key];
            } else {
                el.value = data[key];
            }
        }
    });
}

//////////////////////////////////////////////////////////
// NAVEGACIÓN DINÁMICA

function siguientePaso() {
    if (!validarPasoActual()) {
        errorToast();
        return;
    }

    guardarDatosPaso();

    const step = parseInt(document.body.dataset.step);

    if (step < pasos.length - 1) {
        window.location.href = pasos[step + 1];
    } else {
        validarTodo(); // último paso
    }
}

function anteriorPaso() {
    guardarDatosPaso();

    const step = parseInt(document.body.dataset.step);

    if (step > 0) {
        window.location.href = pasos[step - 1];
    }
}

//////////////////////////////////////////////////////////
// VALIDACIÓN FINAL (TODOS LOS PASOS)
function validarTodo() {
    const data = JSON.parse(localStorage.getItem('formData'));

    if (!data) {
        errorToast();
        return;
    }

    // aquí puedes hacer validación global si quieres

    showToast();

    localStorage.removeItem('formData');
}

//////////////////////////////////////////////////////////
// TOASTS
function showToast() {
    const cierre = document.getElementById("ficha-cierre");
    if (cierre) cierre.style.display = "flex";
}

function errorToast() {
    const errorToast = document.getElementById("error-toast");
    if (!errorToast) return;

    errorToast.classList.add("show");
    setTimeout(() => errorToast.classList.remove("show"), 4000);
}

//////////////////////////////////////////////////////////
// PROGRESO GLOBAL (POR PASOS)
function actualizarProgreso() {
    const step = parseInt(document.body.dataset.step);
    const porcentaje = Math.round(((step + 1) / pasos.length) * 100);

    const barra = document.getElementById("barra");
    if (!barra) return;

    barra.style.width = porcentaje + "%";
    barra.textContent = porcentaje + "%";

    // colores
    if (porcentaje <= 30) {
        barra.style.backgroundColor = "#e74c3c";
    } else if (porcentaje <= 65) {
        barra.style.backgroundColor = "#f39c12";
    } else if (porcentaje <= 90) {
        barra.style.backgroundColor = "#f1c40f";
    } else {
        barra.style.backgroundColor = "#2ecc71";
    }
}

//////////////////////////////////////////////////////////
// EVENTOS
document.addEventListener('change', (e) => {
    const target = e.target;

    if (target.matches('input[type="checkbox"], input[type="radio"]')) {
        handleInputSelection(target);
    }

    if (target.matches('select, input[type="file"], textarea')) {
        const contenedor = target.closest('.contenedor-general');
        limpiarError(contenedor);
        actualizarProgreso();
    }
});
/////////////////////////////////////////////////////////
// LOADER (si no lo quiere quitenlo, y pongan la funcion directamente siguientePaso() y anteriorPaso())
function mostrarLoader() {
    let loader = document.getElementById("loader");

    if (!loader) {
        loader = document.createElement("div");
        loader.id = "loader";
        loader.innerHTML = `<div class="spinner"></div>`;
        document.body.appendChild(loader);
    }

    loader.classList.remove("hidden");

    // seguridad anti bug
    setTimeout(() => {
        loader.classList.add("hidden");
    }, 2000);
}
function anteriorPasoConLoader() {
    mostrarLoader();

    setTimeout(() => {
        anteriorPaso(); // cambia de página
    }, 300);
}

function siguientePasoConLoader() {
    if (!validarPasoActual()) {
        errorToast();
        return;
    }

    mostrarLoader();

    setTimeout(() => {
        siguientePaso(); // ya validado
    }, 300);
}

//////////////////////////////////////////////////////////
// INIT
window.addEventListener('DOMContentLoaded', () => {
    restaurarDatosPaso();
    actualizarProgreso();

});
