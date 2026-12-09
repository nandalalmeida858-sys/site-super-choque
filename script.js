// Rolagem suave nos botões internos (#herois, #viloes e #topo)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Animações de Entrada (GSAP)
if (typeof gsap !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".reveal-hero", {
    y: 35,
    opacity: 0,
    duration: 1,
    stagger: 0.15,
    ease: "power3.out"
  });

  gsap.utils.toArray(".reveal-up").forEach(el => {
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: "top 85%" },
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: "power2.out"
    });
  });

  gsap.from(".reveal-hero-card", {
    scrollTrigger: { trigger: ".heroes-grid", start: "top 82%" },
    y: 45,
    opacity: 0,
    duration: 0.85,
    stagger: 0.2,
    ease: "power3.out"
  });

  gsap.from(".reveal-villain", {
    scrollTrigger: { trigger: ".villains-grid", start: "top 82%" },
    y: 45,
    opacity: 0,
    duration: 0.85,
    stagger: 0.2,
    ease: "power3.out"
  });
}

// Dados dos Heróis e Vilões
const personagensData = {
  static: {
    nome: "SUPER CHOQUE",
    identidade: "IDENTIDADE REAL: VIRGIL HAWKINS",
    imagem: "assets/super-choque.jpg",
    cor: "#38bdf8",
    efeito: "fx-electric",
    esticar: false,
    historia: "Jovem brilhante que ganhou poderes eletromagnéticos no Big Bang. Usa sua inteligência e controle elétrico para proteger Dakota e inspirar uma nova geração.",
    habilidades: [
      "Rajadas e escudos de energia eletromagnética",
      "Voo em alta velocidade no Disco Estático",
      "Magnetismo avançado e sobrecarga de sistemas"
    ]
  },
  gear: {
    nome: "GEAR",
    identidade: "IDENTIDADE REAL: RICHIE FOLEY",
    imagem: "assets/gear.jpg",
    cor: "#22c55e",
    efeito: "fx-tech",
    esticar: false,
    historia: "Melhor amigo de Virgil e gênio tecnológico. Desenvolveu intelecto sobre-humano após o Big Bang, criando equipamentos avançados e o robô inteligente Mochila.",
    habilidades: [
      "Superinteligência e invenção de gadgets",
      "Mochila robótica autônoma multifuncional",
      "Patins propulsores de alta mobilidade"
    ]
  },
  fire: {
    nome: "RAIO DE FOGO",
    identidade: "IDENTIDADE REAL: FRANCIS STONE",
    imagem: "assets/raio-de-fogo.jpg",
    cor: "#f97316",
    efeito: "fx-fire",
    esticar: false,
    historia: "Ex-valentão transformado pelo Big Bang. Impulsivo e arrogante, manipula chamas de plasma em temperaturas extremas para dominar as ruas de Dakota.",
    habilidades: [
      "Rajadas incandescentes de plasma",
      "Propulsão térmica para saltos",
      "Imunidade total ao calor"
    ]
  },
  ebon: {
    nome: "EBON",
    identidade: "IDENTIDADE REAL: IVAN EVANS",
    imagem: "assets/ebon.jpg",
    cor: "#a855f7",
    efeito: "fx-shadow",
    esticar: false,
    historia: "Estrategista frio e maior rival do Super Choque. Feito de pura matéria sombria, lidera a gangue Meta-Breed e só recua diante de luz intensa.",
    habilidades: [
      "Escuridão sólida e tentáculos",
      "Portais sombrios de teletransporte",
      "Intangibilidade nas sombras"
    ]
  },
  elastic: {
    nome: "ELASTIC",
    identidade: "IDENTIDADE REAL: ADAM EVANS",
    imagem: "assets/bg-elastic.jpg",
    cor: "#818cf8",
    efeito: "",
    esticar: true,
    historia: "Irmão mais novo de Ebon com estrutura molecular maleável. Estica e molda o próprio corpo sem limites, tornando-se quase imune a impactos físicos.",
    habilidades: [
      "Alcance extremo de membros",
      "Absorção física de impactos",
      "Forma corporal maleável"
    ]
  }
};

let typingInterval;

function abrirPersonagem(id) {
  const dados = personagensData[id];
  if (!dados) return;

  const modal = document.getElementById("villain-modal");
  const bgImg = document.getElementById("modal-bg-img");
  const fxLayer = document.getElementById("modal-fx-layer");
  const title = document.getElementById("modal-title");
  const headerGroup = document.querySelector(".modal-header-group");
  const glassCard = document.getElementById("modal-glass-card");
  const storyEl = document.getElementById("modal-story");
  const skillsList = document.getElementById("modal-skills-list");

  bgImg.src = dados.imagem;
  fxLayer.className = "modal-fx-layer " + dados.efeito;
  title.textContent = dados.nome;
  title.className = dados.esticar ? "modal-title stretch-name" : "modal-title";
  title.style.setProperty("--accent-color", dados.cor);

  // Atualiza ou cria automaticamente a linha da identidade real
  if (headerGroup) {
    headerGroup.innerHTML = `
      <h2 id="modal-title" class="${dados.esticar ? 'modal-title stretch-name' : 'modal-title'}" style="--accent-color: ${dados.cor};">${dados.nome}</h2>
      ${dados.identidade}</div>
    `;
  }

  glassCard.style.setProperty("--accent-color", dados.cor);
  glassCard.style.borderColor = dados.cor + "66";

  skillsList.innerHTML = dados.habilidades.map(h => `<li>${h}</li>`).join("");

  modal.classList.add("active");
  document.body.style.overflow = "hidden";

  clearInterval(typingInterval);
  storyEl.textContent = "";
  let i = 0;
  typingInterval = setInterval(() => {
    storyEl.textContent += dados.historia.charAt(i);
    i++;
    if (i >= dados.historia.length) clearInterval(typingInterval);
  }, 10);
}

function fecharPersonagem() {
  const modal = document.getElementById("villain-modal");
  clearInterval(typingInterval);
  modal.classList.remove("active");
  document.body.style.overflow = "";
}

function fecharFora(e) {
  if (e.target.classList.contains("modal-container") || e.target.classList.contains("villain-modal")) {
    fecharPersonagem();
  }
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") fecharPersonagem();
});
