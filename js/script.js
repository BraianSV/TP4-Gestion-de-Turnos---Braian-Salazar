// Recuperar datos guardados
let fila = JSON.parse(localStorage.getItem("turnos")) || [];

const input = document.getElementById("nombre");

const btnAnotar = document.getElementById("anotar");
const btnAtender = document.getElementById("atender");
const btnResetear = document.getElementById("resetear");
const btnPausa = document.getElementById("pausa");

const visor = document.getElementById("visor");
const lista = document.getElementById("lista");
const contador = document.getElementById("contador");

const seccionAnotar = document.getElementById("seccion-anotar");


// ACTUALIZAR LISTA
function actualizarLista() {
    lista.innerHTML = "";

    fila.forEach(nombre => {
        const li = document.createElement("li");
        li.textContent = nombre;
        lista.appendChild(li);
    });

    // Actualizar contador
    contador.textContent =
        "Personas en espera: " + fila.length;

    // Guardar en LocalStorage
    localStorage.setItem(
        "turnos",
        JSON.stringify(fila)
    );
}


// Mostrar al iniciar
actualizarLista();


// ANOTAR
btnAnotar.addEventListener("click", () => {
    const nombre = input.value.trim();

    if (nombre === "") return;

    // Evitar repetidos
    if (fila.includes(nombre)) {
        alert("Ese nombre ya está en la lista");
        return;
    }

    fila.push(nombre);

    input.value = "";

    actualizarLista();
});


// ENTER para agregar
input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        btnAnotar.click();
    }
});


// ATENDER
btnAtender.addEventListener("click", () => {
    if (fila.length > 0) {
        const atendido = fila.shift();

        visor.textContent = atendido;

        actualizarLista();
    } else {
        visor.textContent = "No hay nadie en la fila";
    }
});


// PAUSAR / REANUDAR
btnPausa.addEventListener("click", () => {

    seccionAnotar.classList.toggle("pausado");

    // Bloquear solo input y botón anotar
    input.disabled = !input.disabled;
    btnAnotar.disabled = !btnAnotar.disabled;

    if (input.disabled) {
        btnPausa.textContent =
            "Reanudar Entrada";
    } else {
        btnPausa.textContent =
            "Pausar Entrada";
    }
});


// REINICIAR
btnResetear.addEventListener("click", () => {

    const confirmar = confirm(
        "¿Seguro que desea reiniciar la lista?"
    );

    if (confirmar) {
        localStorage.removeItem("turnos");

        fila = [];

        actualizarLista();

        visor.textContent = "---";
    }
});