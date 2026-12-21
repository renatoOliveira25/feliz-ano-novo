// Ano atual via Date e próximo ano incrementado
const now = new Date();
const currentYear = now.getFullYear();
const nextYear = currentYear + 1;

document.getElementById('currentYear').textContent = currentYear;
document.getElementById('nextYear').textContent = nextYear;

// Estrelas de fundo
const stars = document.getElementById('stars');
for (let i = 0; i < 80; i++) {
  const star = document.createElement('span');
  star.className = 'star';
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.animationDelay = `${Math.random() * 3}s`;
  stars.appendChild(star);
}

// Fogos de artifício após a troca do ano
const fireworks = document.getElementById('fireworks');
const colors = ['#ffd98a', '#ff6b81', '#7bed9f', '#70a1ff', '#ffffff'];

function launchFirework(x, y) {
  const originX = x ?? 20 + Math.random() * 60;
  const originY = y ?? 20 + Math.random() * 40;
  const color = colors[Math.floor(Math.random() * colors.length)];

  for (let i = 0; i < 24; i++) {
    const particle = document.createElement('span');
    particle.className = 'firework';
    particle.style.left = `${originX}%`;
    particle.style.top = `${originY}%`;
    particle.style.color = color;

    const angle = (Math.PI * 2 * i) / 24;
    const distance = 60 + Math.random() * 50;
    particle.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
    particle.style.setProperty('--dy', `${Math.sin(angle) * distance}px`);

    fireworks.appendChild(particle);
    setTimeout(() => particle.remove(), 1600);
  }
}

// Primeiro estouro junto com a troca do ano (~3.6s), depois em loop leve
setTimeout(() => {
  launchFirework();
  setInterval(launchFirework, 2200);
}, 3600);

// Fogos na posição do clique/toque
document.addEventListener('click', (event) => {
  launchFirework(
    (event.clientX / window.innerWidth) * 100,
    (event.clientY / window.innerHeight) * 100
  );
});
