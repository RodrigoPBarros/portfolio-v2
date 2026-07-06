// EFEITO DE DIGITAÇÃO NO HERO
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

// BOOT SCREEN
function boot() {
  const linhas = [
    "> inicializando portfolio...",
    "> carregando projetos... OK",
    "> bem vindo, visitante.",
  ];

  const boot = document.getElementById("boot");
  const bootTexto = document.getElementById("boot-texto");
  let linhaAtual = 0;
  let charAtual = 0;

  function digitarLinha() {
    if (charAtual < linhas[linhaAtual].length) {
      bootTexto.innerHTML += linhas[linhaAtual][charAtual];
      charAtual++;
      setTimeout(digitarLinha, 40);
    } else {
      bootTexto.innerHTML += "<br>";
      linhaAtual++;
      charAtual = 0;
      if (linhaAtual < linhas.length) {
        setTimeout(digitarLinha, 200);
      } else {
        setTimeout(encerrarBoot, 800);
      }
    }
  }

  function encerrarBoot() {
    boot.style.opacity = "0";
    setTimeout(() => {
      boot.remove();
      digitar();
    }, 600);
  }

  digitarLinha();
}

boot();

// ACTIVE NAV NO SCROLL
const secoes = document.querySelectorAll("section");
const linksNav = document.querySelectorAll("nav a");

window.addEventListener("scroll", function () {
  secoes.forEach(function (secao) {
    const rect = secao.getBoundingClientRect();
    if (rect.top >= 0 && rect.top < window.innerHeight / 2) {
      linksNav.forEach((link) => link.classList.remove("active"));
      const linkAtivo = document.querySelector(
        'nav a[href="#' + secao.id + '"]',
      );
      if (linkAtivo) linkAtivo.classList.add("active");
    }
  });
});

// FADE IN NO SCROLL
const fadeEls = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visivel");
      }
    });
  },
  { threshold: 0.15 },
);

fadeEls.forEach(function (el) {
  observer.observe(el);
});