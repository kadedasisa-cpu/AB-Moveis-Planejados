const projetos = {
  cozinhas: {
    title: "Cozinhas",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=90"
    ]
  },
  salas: {
    title: "Salas",
    images: [
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=90"
    ]
  },
  quartos: {
    title: "Quartos",
    images: [
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1800&q=90"
    ]
  },
  banheiros: {
    title: "Banheiros",
    images: [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1800&q=90"
    ]
  }
};

const galeria = document.getElementById("gallery");
const imagemGaleria = document.getElementById("gallery-image");
let projetoAtual = null;
let indiceAtual = 0;

document.addEventListener("scroll", () => {
  document.querySelector("header").classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });

function atualizarGaleria() {
  imagemGaleria.src = projetoAtual.images[indiceAtual];
  document.getElementById("gallery-title").textContent = projetoAtual.title;
  document.getElementById("gallery-count").textContent =
    `${String(indiceAtual + 1).padStart(2, "0")} / ${String(projetoAtual.images.length).padStart(2, "0")}`;
}

function abrirGaleria(categoria) {
  projetoAtual = projetos[categoria];
  if (!projetoAtual) return;

  indiceAtual = 0;
  atualizarGaleria();
  galeria.classList.add("active");
  galeria.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function fecharGaleria() {
  galeria.classList.remove("active");
  galeria.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function mudarImagem(direcao) {
  if (!projetoAtual) return;

  indiceAtual =
    (indiceAtual + direcao + projetoAtual.images.length) % projetoAtual.images.length;

  atualizarGaleria();
}

document.querySelectorAll("[data-gallery]").forEach(botao => {
  botao.addEventListener("click", () => abrirGaleria(botao.dataset.gallery));
});

document.querySelector(".gallery-close").addEventListener("click", fecharGaleria);
document.querySelector(".gallery-prev").addEventListener("click", () => mudarImagem(-1));
document.querySelector(".gallery-next").addEventListener("click", () => mudarImagem(1));

galeria.addEventListener("click", evento => {
  if (evento.target === galeria) fecharGaleria();
});

document.addEventListener("keydown", evento => {
  if (!galeria.classList.contains("active")) return;

  if (evento.key === "Escape") fecharGaleria();
  if (evento.key === "ArrowRight") mudarImagem(1);
  if (evento.key === "ArrowLeft") mudarImagem(-1);
});

const observador = new IntersectionObserver(entradas => {
  entradas.forEach(entrada => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("visible");
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(elemento => {
  observador.observe(elemento);
});