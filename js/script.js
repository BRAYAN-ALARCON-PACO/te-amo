// ===== CORAZONES FLOTANDO =====
function crearCorazon() {
    const c = document.createElement("div");
    c.className = "corazon";
    c.innerHTML = "💖";
    c.style.left = Math.random() * 100 + "vw";
    c.style.animationDuration = 3 + Math.random() * 3 + "s";
    document.body.appendChild(c);

    setTimeout(() => c.remove(), 6000);
}
setInterval(crearCorazon, 400);

// ===== MENSAJES DE AMOR =====
const mensajes = [
    "Te amo más de lo que imaginas 💕",
    "Eres mi persona favorita 🌹",
    "Mi corazón es tuyo 💖",
    "Contigo todo es mejor ✨",
    "Siempre tú 💫"
];

document.addEventListener("click", e => {
    const m = document.createElement("span");
    m.className = "mensaje-amor";
    m.innerText = mensajes[Math.floor(Math.random() * mensajes.length)];
    m.style.left = e.clientX + "px";
    m.style.top = e.clientY + "px";
    document.body.appendChild(m);

    setTimeout(() => m.remove(), 2000);
});

// ===== SCROLL ANIMADO =====
const sections = document.querySelectorAll("section");

function revelar() {
    sections.forEach(sec => {
        const top = sec.getBoundingClientRect().top;
        if (top < window.innerHeight * 0.85) {
            sec.classList.add("visible");
        }
    });
}
window.addEventListener("scroll", revelar);
revelar(); // IMPORTANTE: mostrar al cargar

const music = document.getElementById("bg-music");
const btn = document.getElementById("music-btn");

btn.addEventListener("click", () => {
    music.play();
    btn.style.display = "none";
});
