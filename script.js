const fechaApertura = new Date("2026-01-01T00:00:00");

const contador = document.getElementById("contador");
const btnAbrir = document.getElementById("btnAbrir");
const previa = document.getElementById("previa");
const carta = document.getElementById("carta");

function actualizarContador() {
  const ahora = new Date();
  const diferencia = fechaApertura - ahora;

  if (diferencia <= 0) {
    contador.textContent = "💖 Ya podés abrir la carta";
    btnAbrir.classList.remove("oculto");
    return;
  }

  const horas = Math.floor(diferencia / 1000 / 60 / 60);
  const minutos = Math.floor((diferencia / 1000 / 60) % 60);
  const segundos = Math.floor((diferencia / 1000) % 60);

  contador.textContent = `⏳ Faltan ${horas}h ${minutos}m ${segundos}s`;
}

btnAbrir.addEventListener("click", () => {
  previa.classList.add("oculto");
  carta.classList.remove("oculto");
});

setInterval(actualizarContador, 1000);
actualizarContador();
