/* =========================
   CONFIGURACIÓN DE SERIE
========================= */

let serieActual = "shadowhunters";
let PERSONAJES = SERIES[serieActual];

/* =========================
   ELEMENTOS DEL DOM
========================= */

const pantallaInicio = document.getElementById("pantalla-inicio");
const juego = document.getElementById("juego");
const tablero = document.getElementById("tablero");
const jugadorActual = document.getElementById("jugador-actual");
const imagenSecreta = document.getElementById("imagen-secreta");
const botonReiniciar = document.getElementById("reiniciar");
const botonVolverInicio = document.getElementById("volver-inicio");

let indiceSecreto = null;
let jugadorSeleccionado = null;

/* =========================
   SELECCIÓN DE SERIE
========================= */

function elegirSerie(serie) {
  serieActual = serie;
  PERSONAJES = SERIES[serie];
  document.getElementById("selector-serie").value = serie; // sincroniza el select
}

/* =========================
   SELECCIÓN DE JUGADOR
========================= */

function elegirJugador(jugador) {
  jugadorSeleccionado = jugador;
  pantallaInicio.style.display = "none";
  juego.style.display = "block";
  jugadorActual.textContent = "Eres el Jugador " + jugador;

  iniciarPartida();
}

/* =========================
   INICIAR / REINICIAR
========================= */

function iniciarPartida() {
  indiceSecreto = Math.floor(Math.random() * PERSONAJES.length);
  imagenSecreta.src = PERSONAJES[indiceSecreto].imagen;
  imagenSecreta.alt = PERSONAJES[indiceSecreto].nombre;

  crearTablero();
}

function reiniciarPartida() {
  iniciarPartida();
}

botonReiniciar.addEventListener("click", reiniciarPartida);

/* =========================
   VOLVER A INICIO
========================= */

function volverAPantallaInicio() {
  juego.style.display = "none";
  pantallaInicio.style.display = "block";
  tablero.innerHTML = ""; // limpia el tablero
}

botonVolverInicio.addEventListener("click", volverAPantallaInicio);

/* =========================
   CREAR TABLERO
========================= */

function crearTablero() {
  tablero.innerHTML = "";

  PERSONAJES.forEach((personaje, index) => {
    const carta = document.createElement("div");
    carta.classList.add("carta");

    if (index === indiceSecreto) carta.classList.add("secreto");

    const img = document.createElement("img");
    img.src = personaje.imagen;
    img.alt = personaje.nombre;

    const nombre = document.createElement("p");
    nombre.textContent = personaje.nombre;

    carta.appendChild(img);
    carta.appendChild(nombre);

    // CLICK = ELIMINAR
    carta.addEventListener("click", () => {
      if (index !== indiceSecreto) {
        carta.classList.add("eliminada");
        setTimeout(() => carta.remove(), 400);
      }
    });

    // TAP LARGO = ZOOM
    let pressTimer = null;
    carta.addEventListener("touchstart", () => {
      pressTimer = setTimeout(() => carta.classList.add("zoom-activo"), 450);
    });
    carta.addEventListener("touchend", () => {
      clearTimeout(pressTimer);
      carta.classList.remove("zoom-activo");
    });
    carta.addEventListener("touchmove", () => {
      clearTimeout(pressTimer);
      carta.classList.remove("zoom-activo");
    });

    tablero.appendChild(carta);
  });
}
