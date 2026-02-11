const botonSi = document.getElementById("si");
const botonNo = document.getElementById("no");
const modal = document.getElementById("modal");
const modalAmor = document.getElementById("modalAmor");
const cerrar = document.getElementById("cerrar");
const confirmar = document.getElementById("confirmar");
const inputNombre = document.getElementById("nombre");
const mensajeAmor = document.getElementById("mensajeAmor");

let nombreGuardado = "";

// Mostrar encuesta al cargar la página
window.onload = () => {
  modal.style.display = "block";
};

// Confirmar nombre
confirmar.addEventListener("click", () => {
  const nombre = inputNombre.value.trim();
  if (nombre === "") {
    alert("Por favor escribe tu nombre 💌");
    return;
  }
  nombreGuardado = nombre;
  modal.style.display = "none";
});

// Al hacer clic en "Sí"
botonSi.addEventListener("click", () => {
  if (nombreGuardado === "") {
    alert("Primero escribe tu nombre 💌");
    return;
  }
  modalAmor.style.display = "block";
  mensajeAmor.innerHTML = `
    💖 ${nombreGuardado}, sabía que dirías que sí 💖<br><br>
    Estefanía, mi amor, quiero aprovechar este momento para decirte todo lo que siento por ti. 🌹✨<br><br>
    Eres la persona más hermosa que he conocido, no solo por tu belleza exterior, que me deja sin palabras cada vez que te miro, 
    sino por la dulzura y la bondad que llevas en tu corazón. 💕<br><br>
    Tu sonrisa ilumina mis días, tu voz me da calma, y tu mirada me hace sentir que todo está bien en el mundo. 
    Cada instante contigo es un regalo que atesoro con todo mi ser. 💫<br><br>
    Me haces sentir afortunado, me inspiras a ser mejor, y me llenas de alegría con cada detalle, con cada gesto, con cada palabra. 
    Eres mi compañera, mi confidente, mi razón de soñar y de luchar. 🌸<br><br>
    Estefanía, quiero que sepas que eres única, especial y maravillosa. 
    No hay nadie como tú, y cada día me enamoro más de la mujer increíble que eres. 💌<br><br>
    Te amo con todo mi corazón, con cada pensamiento, con cada suspiro. 
    Eres mi presente, mi futuro y mi más grande ilusión. 💖✨<br><br>
    Gracias por existir, gracias por ser tú, gracias por hacerme tan feliz. 
    Hoy y siempre, quiero recordarte lo mucho que significas para mí. 🌹💕
  `;
  lanzarCorazones();
});

// Cerrar modal de amor
cerrar.addEventListener("click", () => {
  modalAmor.style.display = "none";
});

// Al hacer clic en "No" → el botón se escapa
botonNo.addEventListener("click", () => {
  moverBotonNo();
});

// Función para mover el botón "No"
function moverBotonNo() {
  const ancho = window.innerWidth - botonNo.offsetWidth;
  const alto = window.innerHeight - botonNo.offsetHeight;

  const nuevaX = Math.random() * ancho;
  const nuevaY = Math.random() * alto;

  botonNo.style.left = nuevaX + "px";
  botonNo.style.top = nuevaY + "px";
}

// Función para lanzar corazones animados
function lanzarCorazones() {
  const contenedor = document.getElementById("corazones");
  for (let i = 0; i < 20; i++) {
    const corazon = document.createElement("div");
    corazon.classList.add("corazon");
    corazon.innerHTML = "❤️";
    corazon.style.left = Math.random() * window.innerWidth + "px";
    corazon.style.top = window.innerHeight + "px";
    contenedor.appendChild(corazon);

    setTimeout(() => {
      corazon.remove();
    }, 4000);
  }
}