const slides = document.querySelectorAll('.slide');
const titleElement = document.getElementById('slide-title');
const descElement = document.getElementById('slide-desc');

// Textos que vão acompanhar cada imagem
const contents = [
    { title: "A sua Barbearia a domicílio", desc: "Atendendo com qualidade e profissionalismo" },
    { title: "Corte no Conforto do Lar", desc: "Economize tempo e tenha um atendimento exclusivo" },
    { title: "Tradição e Estilo", desc: "Especialistas em barbas e cortes modernos" }
];

let current = 0;

function updateCarousel() {
    // Transição das imagens
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');

    // Transição suave dos textos
    titleElement.style.opacity = 0;
    descElement.style.opacity = 0;
    
    setTimeout(() => {
        titleElement.innerText = contents[current].title;
        descElement.innerText = contents[current].desc;
        titleElement.style.opacity = 1;
        descElement.style.opacity = 1;
    }, 600); // Meio segundo para o texto "sumir" e "voltar"
}

// Configura a suavidade inicial dos textos via JS
titleElement.style.transition = "opacity 0.6s ease";
descElement.style.transition = "opacity 0.6s ease";

setInterval(updateCarousel, 5000); // Troca a cada 5 segundos