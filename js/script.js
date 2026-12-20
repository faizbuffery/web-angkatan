// =========================================================
// 1. HERO INTERACTIVE CIRCUIT & PARTICLE CANVAS
// =========================================================
const canvas = document.getElementById('heroCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
let mouse = { x: null, y: null };

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

class CircuitNode {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.45;
    this.vy = (Math.random() - 0.5) * 0.45;
    this.radius = Math.random() * 2.2 + 1.5;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(9, 75, 135, 0.35)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

function initParticles() {
  const count = Math.min(48, Math.floor(window.innerWidth / 28));
  particles = Array.from({ length: count }, () => new CircuitNode());
}
initParticles();

function animateCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < particles.length; i++) {
    particles[i].update();
    particles[i].draw();

    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.hypot(dx, dy);
      if (dist < 135) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        // Subtle 45-degree circuit bend feel
        const midX = (particles[i].x + particles[j].x) / 2;
        ctx.lineTo(midX, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(9, 75, 135, ${0.14 * (1 - dist / 135)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    if (mouse.x !== null) {
      const mdx = particles[i].x - mouse.x;
      const mdy = particles[i].y - mouse.y;
      const mdist = Math.hypot(mdx, mdy);
      if (mdist < 160) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.45 * (1 - mdist / 160)})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animateCanvas);
}
animateCanvas();

// =========================================================
// 2. RENDER PENGURUS INTI
// =========================================================
const pengurusGrid = document.getElementById('pengurusGrid');
pengurusGrid.innerHTML = PENGURUS_DATA.map((p) => `
  <div class="glass-panel rounded-3xl p-6 text-center reveal flex flex-col items-center justify-between">
    <div class="w-full flex flex-col items-center">
      <span class="font-mono text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-white/75 text-[#094B87] border border-white mb-4">
        ${p.tag}
      </span>
      <div class="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#094B87] via-[#1C74C4] to-[#7EC3F7] p-0.5 shadow-lg mb-4">
        <div class="w-full h-full rounded-[14px] bg-gradient-to-br from-white/95 to-[#DCEEFD] flex items-center justify-center font-display text-2xl font-extrabold text-[#06315B]">
          ${p.initials}
        </div>
      </div>
      <h3 class="font-display text-lg font-bold text-[#06315B]">${p.name}</h3>
      <p class="text-xs font-semibold text-[#094B87] mt-0.5">${p.role}</p>
      <p class="text-xs text-[#1C4975] italic mt-3 leading-relaxed">"${p.quote}"</p>
    </div>
    <div class="mt-5 pt-3 border-t border-white/60 w-full flex items-center justify-center gap-1.5 text-xs font-mono text-[#094B87]">
      <i data-lucide="instagram" class="w-3.5 h-3.5"></i>
      <span>${p.ig}</span>
    </div>
  </div>
`).join('');

// =========================================================
// 3. RENDER & FILTER DIREKTORI ANGGOTA
// =========================================================
const membersGrid = document.getElementById('membersGrid');
const emptyMembersState = document.getElementById('emptyMembersState');
const memberSearch = document.getElementById('memberSearch');
const filterButtons = document.querySelectorAll('.filter-pill');
let currentDivision = 'ALL';

function getInitials(name) {
  return name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();
}

function renderMembers() {
  const query = memberSearch.value.toLowerCase().trim();
  const filtered = MEMBERS_DATA.filter((m) => {
    const matchesDivision = currentDivision === 'ALL' || m.division === currentDivision;
    const matchesQuery =
      m.name.toLowerCase().includes(query) ||
      m.nickname.toLowerCase().includes(query) ||
      m.city.toLowerCase().includes(query) ||
      m.role.toLowerCase().includes(query);
    return matchesDivision && matchesQuery;
  });

  if (filtered.length === 0) {
    membersGrid.innerHTML = '';
    emptyMembersState.classList.remove('hidden');
  } else {
    emptyMembersState.classList.add('hidden');
    membersGrid.innerHTML = filtered.map((m) => {
      const originalIndex = MEMBERS_DATA.indexOf(m);
      return `
        <button onclick="openMemberModal(${originalIndex})" class="glass-panel rounded-2xl p-5 text-left flex items-start gap-4 group cursor-pointer w-full">
          <div class="w-12 h-12 shrink-0 rounded-xl bg-gradient-to-br from-[#094B87] to-[#4AA8F0] text-white font-display font-bold text-base flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            ${getInitials(m.name)}
          </div>
          <div class="min-w-0 flex-1">
            <span class="inline-block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#094B87] bg-white/70 px-2 py-0.5 rounded-md mb-1">
              ${m.division}
            </span>
            <h3 class="font-bold text-sm text-[#06315B] truncate group-hover:text-[#094B87]">${m.name}</h3>
            <p class="text-xs text-[#235789] truncate">${m.role}</p>
            <div class="mt-2 flex items-center gap-1 text-[11px] text-[#3B6C9C]">
              <i data-lucide="map-pin" class="w-3 h-3"></i>
              <span>${m.city}</span>
            </div>
          </div>
        </button>
      `;
    }).join('');
  }
  lucide.createIcons();
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentDivision = btn.dataset.filter;
    renderMembers();
  });
});

memberSearch.addEventListener('input', renderMembers);
renderMembers();

// Member Modal Logic
const memberModal = document.getElementById('memberModal');
const memberModalContent = document.getElementById('memberModalContent');
const closeMemberModal = document.getElementById('closeMemberModal');

window.openMemberModal = function (index) {
  const m = MEMBERS_DATA[index];
  memberModalContent.innerHTML = `
    <div class="text-center">
      <div class="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-[#094B87] to-[#5BB5F5] text-white font-display text-2xl font-bold flex items-center justify-center shadow-md mb-4">
        ${getInitials(m.name)}
      </div>
      <span class="font-mono text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#E6F4FF] text-[#094B87]">
        ${m.division}
      </span>
      <h3 class="font-display text-2xl font-bold text-[#06315B] mt-3">${m.name}</h3>
      <p class="text-sm font-semibold text-[#094B87]">${m.role} • Panggilan: "${m.nickname}"</p>

      <div class="mt-5 p-4 rounded-2xl bg-[#E6F4FF]/80 border border-[#BAE3FF] text-sm text-[#1C4975] italic">
        "${m.quote}"
      </div>

      <div class="mt-5 grid grid-cols-2 gap-3 text-left text-xs">
        <div class="p-3 rounded-xl bg-white/80 border border-[#DCEEFD]">
          <span class="text-[#4B79A6] block">Asal Daerah</span>
          <strong class="text-[#06315B] text-sm">${m.city}</strong>
        </div>
        <div class="p-3 rounded-xl bg-white/80 border border-[#DCEEFD]">
          <span class="text-[#4B79A6] block">Instagram</span>
          <strong class="text-[#094B87] font-mono text-sm">${m.ig}</strong>
        </div>
      </div>
    </div>
  `;
  memberModal.classList.remove('hidden');
  memberModal.classList.add('flex');
};

closeMemberModal.addEventListener('click', () => {
  memberModal.classList.add('hidden');
  memberModal.classList.remove('flex');
});

memberModal.addEventListener('click', (e) => {
  if (e.target === memberModal) {
    memberModal.classList.add('hidden');
    memberModal.classList.remove('flex');
  }
});

// =========================================================
// 4. GALERI KENANGAN & LIGHTBOX
// =========================================================
const galleryGrid = document.getElementById('galleryGrid');
const lightboxModal = document.getElementById('lightboxModal');
const lightboxContent = document.getElementById('lightboxContent');
const closeLightbox = document.getElementById('closeLightbox');

galleryGrid.innerHTML = GALLERY_DATA.map((item, idx) => `
  <div onclick="openLightbox(${idx})" class="glass-panel rounded-3xl overflow-hidden cursor-pointer group reveal flex flex-col">
    <div class="h-48 bg-gradient-to-br ${item.gradient} relative p-6 flex flex-col justify-between overflow-hidden">
      <!-- Decorative Circuit Lines inside Thumbnail -->
      <svg viewBox="0 0 200 120" class="absolute inset-0 w-full h-full opacity-20 pointer-events-none">
        <circle cx="165" cy="30" r="36" fill="none" stroke="#ffffff" stroke-width="2"/>
        <path d="M 10 95 H 75 L 95 75 H 150" fill="none" stroke="#ffffff" stroke-width="2"/>
        <circle cx="150" cy="75" r="4" fill="#ffffff"/>
      </svg>
      <div class="relative z-10 flex items-center justify-between">
        <span class="px-3 py-1 rounded-full bg-white/25 backdrop-blur-md text-white font-mono text-[11px] font-semibold border border-white/40">
          ${item.category}
        </span>
        <div class="w-9 h-9 rounded-xl bg-white/25 backdrop-blur-md flex items-center justify-center text-white border border-white/40 group-hover:scale-110 transition-transform">
          <i data-lucide="${item.icon}" class="w-4 h-4"></i>
        </div>
      </div>
      <div class="relative z-10 text-white/90 font-mono text-xs flex items-center gap-1.5">
        <i data-lucide="calendar" class="w-3.5 h-3.5"></i>
        <span>${item.date}</span>
      </div>
    </div>
    <div class="p-6 flex-1 flex flex-col justify-between">
      <div>
        <h3 class="font-display text-lg font-bold text-[#06315B] group-hover:text-[#094B87] transition-colors">${item.title}</h3>
        <p class="text-xs text-[#1C4975] mt-2 leading-relaxed">${item.desc}</p>
      </div>
      <div class="mt-4 pt-3 border-t border-white/60 flex items-center justify-between text-xs font-semibold text-[#094B87]">
        <span>Lihat Detail Momen</span>
        <i data-lucide="maximize-2" class="w-3.5 h-3.5"></i>
      </div>
    </div>
  </div>
`).join('');

window.openLightbox = function (idx) {
  const item = GALLERY_DATA[idx];
  lightboxContent.innerHTML = `
    <div class="h-64 sm:h-72 bg-gradient-to-br ${item.gradient} p-8 flex flex-col justify-end relative">
      <div class="w-14 h-14 rounded-2xl bg-white/25 backdrop-blur-md border border-white/40 text-white flex items-center justify-center mb-4">
        <i data-lucide="${item.icon}" class="w-7 h-7"></i>
      </div>
      <span class="font-mono text-xs text-white/90 uppercase tracking-widest">${item.category} • ${item.date}</span>
      <h3 class="font-display text-2xl sm:text-3xl font-bold text-white mt-1">${item.title}</h3>
    </div>
    <div class="p-6 sm:p-8">
      <p class="text-sm sm:text-base text-[#1C4975] leading-relaxed">${item.desc}</p>
    </div>
  `;
  lightboxModal.classList.remove('hidden');
  lightboxModal.classList.add('flex');
  lucide.createIcons();
};

closeLightbox.addEventListener('click', () => {
  lightboxModal.classList.add('hidden');
  lightboxModal.classList.remove('flex');
});

lightboxModal.addEventListener('click', (e) => {
  if (e.target === lightboxModal) {
    lightboxModal.classList.add('hidden');
    lightboxModal.classList.remove('flex');
  }
});

// =========================================================
// 5. PAPAN MENFESS (LOCALSTORAGE PERSISTENCE)
// =========================================================
const STORAGE_KEY = 'oracion_menfess_v1';
const menfessForm = document.getElementById('menfessForm');
const senderInput = document.getElementById('senderInput');
const recipientInput = document.getElementById('recipientInput');
const messageInput = document.getElementById('messageInput');
const charCount = document.getElementById('charCount');
const menfessFeed = document.getElementById('menfessFeed');
const menfessTotal = document.getElementById('menfessTotal');
const resetMenfessBtn = document.getElementById('resetMenfessBtn');

let menfessList = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [...DEFAULT_MENFESS];

function saveMenfess() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(menfessList));
}

function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function renderMenfess() {
  menfessTotal.textContent = menfessList.length;
  menfessFeed.innerHTML = menfessList.map((item) => `
    <div class="glass-panel rounded-2xl p-5 flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between gap-2 mb-2.5">
          <span class="font-mono text-[11px] font-semibold text-[#094B87] bg-white/75 px-2.5 py-0.5 rounded-lg truncate">
            To: ${escapeHTML(item.recipient)}
          </span>
          <span class="text-[11px] text-[#3B6C9C] shrink-0">${escapeHTML(item.time)}</span>
        </div>
        <p class="text-sm text-[#06315B] leading-relaxed break-words">"${escapeHTML(item.message)}"</p>
      </div>
      <div class="mt-4 pt-3 border-t border-white/60 flex items-center justify-between">
        <span class="text-xs font-medium text-[#235789] truncate">— ${escapeHTML(item.sender)}</span>
        <button onclick="likeMenfess(${item.id})" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/70 hover:bg-[#094B87] text-[#094B87] hover:text-white text-xs font-semibold transition">
          <i data-lucide="heart" class="w-3.5 h-3.5"></i>
          <span>${item.likes}</span>
        </button>
      </div>
    </div>
  `).join('');
  lucide.createIcons();
}

window.likeMenfess = function (id) {
  const target = menfessList.find((m) => m.id === id);
  if (target) {
    target.likes += 1;
    saveMenfess();
    renderMenfess();
  }
};

messageInput.addEventListener('input', () => {
  charCount.textContent = `${messageInput.value.length} / 280`;
});

menfessForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const sender = senderInput.value.trim() || 'Anonim ORACIÓN';
  const recipient = recipientInput.value.trim();
  const message = messageInput.value.trim();
  if (!recipient || !message) return;

  menfessList.unshift({
    id: Date.now(),
    sender,
    recipient,
    message,
    time: 'Baru saja',
    likes: 1
  });
  saveMenfess();
  renderMenfess();
  menfessForm.reset();
  charCount.textContent = '0 / 280';
});

resetMenfessBtn.addEventListener('click', () => {
  menfessList = [...DEFAULT_MENFESS];
  saveMenfess();
  renderMenfess();
});

renderMenfess();

// =========================================================
// 6. MOBILE MENU & SCROLL REVEAL & ICONS INIT
// =========================================================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

document.querySelectorAll('.mobile-nav-item').forEach((link) => {
  link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

// Intersection Observer for Reveal Animations
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Initialize Lucide Icons
lucide.createIcons();