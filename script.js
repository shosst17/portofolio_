// --- 1. PRELOADER ---
window.addEventListener('load', function () {
  const preloader = document.getElementById('preloader');
  preloader.style.opacity = '0';
  setTimeout(() => {
    preloader.style.display = 'none';
    initTypewriter(); // Mulai ngetik setelah loading selesai
  }, 500);
});

// --- 2. DARK MODE TOGGLE ---
const toggleSwitch = document.querySelector('.theme-switch input[type="checkbox"]');
const currentTheme = localStorage.getItem('theme');

if (currentTheme) {
  document.documentElement.setAttribute('data-theme', currentTheme);
  if (currentTheme === 'dark') {
    toggleSwitch.checked = true;
  }
}

function switchTheme(e) {
  if (e.target.checked) {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
    localStorage.setItem('theme', 'light');
  }
}
toggleSwitch.addEventListener('change', switchTheme);

// --- 3. TYPEWRITER EFFECT ---
const textElement = document.querySelector('.typewriter');
const texts = ['Web Developer', 'Fullstack Web Developer', 'Network Specialist'];
let count = 0;
let index = 0;
let currentText = '';
let letter = '';

function initTypewriter() {
  (function type() {
    if (count === texts.length) {
      count = 0;
    }
    currentText = texts[count];
    letter = currentText.slice(0, ++index);

    textElement.textContent = letter;
    if (letter.length === currentText.length) {
      count++;
      index = 0;
      setTimeout(type, 2000); // Pause sebelum ganti kata
    } else {
      setTimeout(type, 100); // Kecepatan ngetik
    }
  })();
}

// --- 4. MODAL IMAGE ---
function setModalImage(src) {
  document.getElementById('modalImg').src = src;
}

// --- 5. KONOHA LEAF ENGINE (CANVAS) ---
const canvas = document.getElementById('leaf-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let leaves = [];

class Leaf {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * -canvas.height;
    this.size = Math.random() * 5 + 5; // Ukuran daun
    this.speedY = Math.random() * 1 + 0.5;
    this.speedX = Math.random() * 1 - 0.5;
    this.angle = Math.random() * 360;
    this.spin = Math.random() * 2 - 1;
    // Warna daun (Hijau tua ke muda)
    this.color = `rgba(${Math.random() * 50 + 50}, ${Math.random() * 100 + 100}, 50, 0.4)`;
  }

  update() {
    this.y += this.speedY;
    this.x += this.speedX;
    this.angle += this.spin;

    if (this.y > canvas.height) {
      this.y = -10;
      this.x = Math.random() * canvas.width;
    }
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate((this.angle * Math.PI) / 180);
    ctx.fillStyle = this.color;
    // Gambar bentuk daun sederhana (oval lancip)
    ctx.beginPath();
    ctx.ellipse(0, 0, this.size, this.size / 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

// Inisialisasi daun
for (let i = 0; i < 30; i++) {
  // Jumlah daun (jangan terlalu banyak biar ringan)
  leaves.push(new Leaf());
}

function animateLeaves() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < leaves.length; i++) {
    leaves[i].update();
    leaves[i].draw();
  }
  requestAnimationFrame(animateLeaves);
}

animateLeaves();

// Resize canvas kalau layar berubah
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// --- 6. AOS INIT ---
AOS.init({
  duration: 1000,
  once: true,
});

// --- 7. FORM HANDLER ---
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const btn = this.querySelector('button');
  const original = btn.innerText;

  btn.innerText = 'TRANSMITTING...';
  setTimeout(() => {
    alert('MESSAGE SENT TO KONOHA HQ!');
    this.reset();
    btn.innerText = original;
  }, 2000);
});
