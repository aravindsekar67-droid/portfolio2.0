// 1. Three.js 3D Cyberpunk Particle Background
(function initThreeBG() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas || typeof THREE === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 45;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const count = 220;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 90;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: 0x00f0ff,
    size: 0.45,
    transparent: true,
    opacity: 0.75
  });

  const points = new THREE.Points(geometry, material);
  scene.add(points);

  let mouseX = 0;
  let mouseY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 0.4;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 0.4;
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  function animate() {
    requestAnimationFrame(animate);
    points.rotation.y += 0.0012 + mouseX * 0.01;
    points.rotation.x += 0.0006 + mouseY * 0.01;
    renderer.render(scene, camera);
  }
  animate();
})();

// 2. Typing Effect
(function initTyping() {
  const el = document.getElementById('typing-text');
  if (!el) return;
  const phrases = [
    'Embedded Systems',
    'IoT & Robotics',
    'Hardware + Software Integration'
  ];
  let pIdx = 0;
  let cIdx = 0;
  let deleting = false;

  function tick() {
    const current = phrases[pIdx];
    el.textContent = deleting ? current.slice(0, cIdx--) : current.slice(0, cIdx++);
    if (!deleting && cIdx > current.length) {
      deleting = true;
      setTimeout(tick, 1400);
      return;
    }
    if (deleting && cIdx < 0) {
      deleting = false;
      pIdx = (pIdx + 1) % phrases.length;
      cIdx = 0;
    }
    setTimeout(tick, deleting ? 45 : 85);
  }
  tick();
})();

// 3. Mobile Navigation
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  navMenu.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// 4. Scroll Reveal
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
reveals.forEach((el) => observer.observe(el));

// 5. 3D Tilt on Project Cards
document.querySelectorAll('.tilt-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// 6. Project Detail Modal
const projectData = {
  'smart-belt': {
    tag: 'FEATURED // IOT + AI',
    title: 'SMART-BELT AI',
    role: 'Role: Webcam development, YOLO-based rupture detection & dashboard development',
    html: `
      <p><strong>Overview:</strong> Intelligent real-time monitoring and prediction of conveyor belt joint rupture and damage in iron ore mining. Combines IoT sensors, camera-based inspection, and AI prediction to estimate belt health percentage and trigger early alerts.</p>
      <p><strong>Hardware:</strong> ESP32 controller, RFID reader &amp; tags, MPU6050 vibration sensor, DS18B20 temperature sensor, MAX9814 sound sensor, ESP32-CAM / Webcam.</p>
      <p><strong>Software:</strong> Python, Flask, MySQL, YOLO, HTML, CSS, JavaScript.</p>
    `
  },
  'smart-glove': {
    tag: '3RD YEAR // EMBEDDED',
    title: 'SMART GLOVE – Directional Guidance System',
    role: 'Role: Hardware connection developer',
    html: `
      <p><strong>Overview:</strong> A wearable embedded system using an Arduino Nano, direction-sensing module, and buzzer on a prototype PCB to convert directional movements into distinct audio beep patterns.</p>
      <ul>
        <li>Left direction: 1 beep</li>
        <li>Right direction: 2 beeps</li>
        <li>Upward direction: 3 beeps</li>
      </ul>
      <p><strong>Tech:</strong> Arduino Nano, Embedded C/C++ (Arduino IDE), Prototype PCB.</p>
      <p><a href="https://github.com/aravindsekar67-droid/saveethahack/settings/pages" target="_blank" rel="noopener noreferrer">View Project Link &rarr;</a></p>
    `
  },
  'doomsday-ai': {
    tag: 'SOFTWARE // SECURITY',
    title: 'Doomsday AI – Digital Payment Scam Detector',
    role: 'Role: Software developer',
    html: `
      <p><strong>Overview:</strong> A privacy-conscious system designed to detect suspicious signals before a user completes a potentially fraudulent digital payment.</p>
      <p><strong>Capabilities:</strong> Analyzes user-provided messages, URLs, QR/payment-request metadata, transaction context, and behavioral patterns to provide an understandable risk warning explaining what triggered the alert.</p>
      <p>
        <a href="https://aravindsekar67-droid.github.io/saveethahack/" target="_blank" rel="noopener noreferrer">Live Demo &rarr;</a>
        &nbsp;&bull;&nbsp;
        <a href="https://github.com/aravindsekar67-droid/saveethahack" target="_blank" rel="noopener noreferrer">GitHub Repository &rarr;</a>
      </p>
    `
  },
  'wavelength': {
    tag: '2ND YEAR // SOFTWARE',
    title: 'Wavelength Calculation',
    role: 'Role: Software implementation',
    html: `
      <p><strong>Overview:</strong> Software-based wavelength calculation project developed during the 2nd year of B.E. Electronics and Communication Engineering.</p>
    `
  }
};

const modal = document.getElementById('project-modal');
const modalTag = document.getElementById('modal-tag');
const modalTitle = document.getElementById('modal-title');
const modalRole = document.getElementById('modal-role');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');

document.querySelectorAll('.open-modal').forEach((btn) => {
  btn.addEventListener('click', () => {
    const data = projectData[btn.dataset.project];
    if (!data) return;
    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalRole.textContent = data.role;
    modalBody.innerHTML = data.html;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  });
});

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

if (modalClose) modalClose.addEventListener('click', closeModal);
if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
}
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
});

// Internship Certificate Modal
function openCertificateModal() {
  modalTag.textContent = 'INTERNSHIP CERTIFICATE // VA TECH WABAG LTD.';
  modalTitle.textContent = '45 MLD TTRO Plant, Koyambedu';
  modalRole.textContent = '24.11.2026 – 10.12.2026';
  modalBody.innerHTML = `<img src="assets/internship-certificate.jpg" alt="VA TECH WABAG Internship Certificate" class="cert-modal-img" />`;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

const openCertImg = document.getElementById('open-cert');
const openCertBtn = document.getElementById('open-cert-btn');
if (openCertImg) openCertImg.addEventListener('click', openCertificateModal);
if (openCertBtn) openCertBtn.addEventListener('click', openCertificateModal);

// Trios Certificate Modal
function openTriosModal() {
  modalTag.textContent = 'IN-PLANT TRAINING CERTIFICATE // TRIOS TECHNOLOGIES PVT LTD';
  modalTitle.textContent = 'Embedded System Training';
  modalRole.textContent = '07.05.2026 – 20.05.2026';
  modalBody.innerHTML = `<img src="assets/trios-certificate.jpg" alt="Trios Technologies In-Plant Training Certificate" class="cert-modal-img" />`;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

const openTriosImg = document.getElementById('open-trios-cert');
const openTriosBtn = document.getElementById('open-trios-cert-btn');
if (openTriosImg) openTriosImg.addEventListener('click', openTriosModal);
if (openTriosBtn) openTriosBtn.addEventListener('click', openTriosModal);

// 7. Copy Email
const copyBtn = document.getElementById('copy-email');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('arvindhsekar67@gmail.com');
      copyBtn.textContent = 'Copied!';
      setTimeout(() => (copyBtn.textContent = 'Copy'), 2000);
    } catch {
      copyBtn.textContent = 'Copy failed';
    }
  });
}

// 8. Contact Form Validation
const form = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
if (form && formStatus) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    if (!name || !email || !message) {
      formStatus.style.color = '#ff0055';
      formStatus.textContent = 'Please fill in all fields.';
      return;
    }
    formStatus.style.color = '#00ff9d';
    formStatus.textContent = 'Message ready! You can also email arvindhsekar67@gmail.com directly.';
    form.reset();
  });
}
