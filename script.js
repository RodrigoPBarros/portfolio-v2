
// EFEITO DE DIGITAÇÃO
const titulo = document.getElementById("hero-titulo");
const texto = "Rodrigo P. Barros.";
let i = 0;

function digitar() {
  if (i < texto.length) {
    titulo.textContent += texto[i];
    i++;
    setTimeout(digitar, 100);
  }
}

digitar();
