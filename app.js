const SITE_LINKS = {
  telegramChannel: "https://t.me/mohinur_zafarjonovna_academy",
  instagram: "https://www.instagram.com/mohinur_zafarjonovna?hvrq=MnBheXV6ZGF0ZDE4",
  telegramAdmin: "https://t.me/MOKHINUR_ZAFARJONOVNA1"
};

const tgChannelEl = document.getElementById("link-tg-channel");
const igEl = document.getElementById("link-instagram");
const tgAdminEl = document.getElementById("link-tg-admin");
const modalRegEl = document.getElementById("modal-register-link");

if (tgChannelEl) tgChannelEl.href = SITE_LINKS.telegramChannel;
if (igEl) igEl.href = SITE_LINKS.instagram;
if (tgAdminEl) tgAdminEl.href = SITE_LINKS.telegramAdmin;
if (modalRegEl) modalRegEl.href = SITE_LINKS.telegramAdmin;

// 3D tilt + cursor glare
document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 12;
    const ry = (px - 0.5) * 12;
    card.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
    card.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
    card.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0deg) rotateY(0deg) translateY(0px)";
  });
});

// Modal controls
const modal = document.getElementById("info-modal");
const openBtn = document.getElementById("open-info-modal");
const closeBtn = document.getElementById("close-info-modal");

openBtn?.addEventListener("click", () => modal?.classList.add("open"));
closeBtn?.addEventListener("click", () => modal?.classList.remove("open"));
modal?.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("open");
});

// Soft pink & pearl floating particles
const canvas = document.getElementById("bg-canvas");
const ctx = canvas?.getContext("2d");
let particles = [];
let pointerX = 0;
let pointerY = 0;

function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function initParticles() {
  particles = Array.from({ length: 48 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: 2 + Math.random() * 6,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    alpha: 0.18 + Math.random() * 0.45,
    isWhite: Math.random() > 0.45
  }));
}

function animate() {
  if (!ctx || !canvas) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const p of particles) {
    p.x += p.vx + pointerX * 0.15;
    p.y += p.vy + pointerY * 0.15;
    if (p.x < -20) p.x = canvas.width + 20;
    if (p.x > canvas.width + 20) p.x = -20;
    if (p.y < -20) p.y = canvas.height + 20;
    if (p.y > canvas.height + 20) p.y = -20;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.isWhite
      ? `rgba(255, 255, 255, ${p.alpha})`
      : `rgba(236, 106, 156, ${p.alpha * 0.7})`;
    ctx.fill();
  }

  requestAnimationFrame(animate);
}

window.addEventListener("pointermove", (e) => {
  pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
  pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
});

resizeCanvas();
initParticles();
animate();
window.addEventListener("resize", () => {
  resizeCanvas();
  initParticles();
});
