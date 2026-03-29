// ================================
// IRONFORGE GYM — FRONTEND APP.JS
// ================================

const API_BASE = 'http://localhost:3000/api';

// ---- DATA ----
const classes = [
  {
    name: 'Powerlifting',
    category: 'STRENGTH',
    desc: 'Build raw strength with squat, bench, and deadlift programming. All levels welcome.',
    duration: '60 min',
    intensity: 'HIGH',
    img: 'https://images.unsplash.com/photo-1534368786749-b63e05c90863?w=600&q=80',
  },
  {
    name: 'CrossFit WOD',
    category: 'FUNCTIONAL',
    desc: 'High-intensity functional movements combining Olympic lifts, gymnastics, and cardio.',
    duration: '45 min',
    intensity: 'EXTREME',
    img: 'https://images.unsplash.com/photo-1533681904393-9ab6eee7e408?w=600&q=80',
  },
  {
    name: 'Boxing',
    category: 'COMBAT',
    desc: 'Technical boxing fundamentals, combinations, pad work, and cardio conditioning.',
    duration: '60 min',
    intensity: 'HIGH',
    img: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=600&q=80',
  },
  {
    name: 'HIIT Blast',
    category: 'CARDIO',
    desc: 'Maximum calorie burn with high-intensity intervals. Fat shredding in 30 minutes.',
    duration: '30 min',
    intensity: 'EXTREME',
    img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80',
  },
  {
    name: 'Yoga & Mobility',
    category: 'RECOVERY',
    desc: 'Flexibility, joint health, and mindfulness. The missing piece in any athlete's program.',
    duration: '60 min',
    intensity: 'LOW',
    img: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80',
  },
  {
    name: 'Bodybuilding',
    category: 'HYPERTROPHY',
    desc: 'Isolation and compound movements for maximum muscle growth. Split training protocol.',
    duration: '75 min',
    intensity: 'MEDIUM',
    img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80',
  },
];

const trainers = [
  {
    name: 'Arjun Mehta',
    role: 'Head Coach & Powerlifting Specialist',
    bio: 'National-level powerlifter. 12 years coaching experience. Certified NSCA-CSCS.',
    img: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&q=80',
  },
  {
    name: 'Pooja Sharma',
    role: 'CrossFit & HIIT Coach',
    bio: 'CrossFit Level 2 certified. Former national sprinter. Specializes in metabolic conditioning.',
    img: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=400&q=80',
  },
  {
    name: 'Deepak Yadav',
    role: 'Boxing & Combat Fitness',
    bio: 'State-level boxing champion. 8 years coaching. Combines technique with brutal conditioning.',
    img: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&q=80',
  },
  {
    name: 'Kavya Nair',
    role: 'Yoga, Mobility & Recovery',
    bio: 'RYT-500 certified yoga instructor. Functional movement specialist. Expert in injury prevention.',
    img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80',
  },
];

const schedule = {
  Mon: [
    { time: '06:00', name: 'Powerlifting', trainer: 'Arjun Mehta', status: 'open' },
    { time: '08:00', name: 'HIIT Blast', trainer: 'Pooja Sharma', status: 'filling' },
    { time: '10:00', name: 'Yoga & Mobility', trainer: 'Kavya Nair', status: 'open' },
    { time: '18:00', name: 'CrossFit WOD', trainer: 'Pooja Sharma', status: 'full' },
    { time: '20:00', name: 'Boxing', trainer: 'Deepak Yadav', status: 'open' },
  ],
  Tue: [
    { time: '06:00', name: 'Bodybuilding', trainer: 'Arjun Mehta', status: 'open' },
    { time: '09:00', name: 'Boxing', trainer: 'Deepak Yadav', status: 'filling' },
    { time: '11:00', name: 'HIIT Blast', trainer: 'Pooja Sharma', status: 'open' },
    { time: '19:00', name: 'Powerlifting', trainer: 'Arjun Mehta', status: 'open' },
    { time: '20:30', name: 'Yoga & Mobility', trainer: 'Kavya Nair', status: 'open' },
  ],
  Wed: [
    { time: '06:00', name: 'CrossFit WOD', trainer: 'Pooja Sharma', status: 'filling' },
    { time: '08:00', name: 'Yoga & Mobility', trainer: 'Kavya Nair', status: 'open' },
    { time: '10:00', name: 'Bodybuilding', trainer: 'Arjun Mehta', status: 'open' },
    { time: '18:00', name: 'Boxing', trainer: 'Deepak Yadav', status: 'full' },
    { time: '20:00', name: 'HIIT Blast', trainer: 'Pooja Sharma', status: 'open' },
  ],
  Thu: [
    { time: '06:00', name: 'Powerlifting', trainer: 'Arjun Mehta', status: 'open' },
    { time: '09:00', name: 'CrossFit WOD', trainer: 'Pooja Sharma', status: 'open' },
    { time: '19:00', name: 'Boxing', trainer: 'Deepak Yadav', status: 'filling' },
    { time: '20:30', name: 'Yoga & Mobility', trainer: 'Kavya Nair', status: 'open' },
  ],
  Fri: [
    { time: '06:00', name: 'Bodybuilding', trainer: 'Arjun Mehta', status: 'open' },
    { time: '08:00', name: 'HIIT Blast', trainer: 'Pooja Sharma', status: 'filling' },
    { time: '10:00', name: 'Boxing', trainer: 'Deepak Yadav', status: 'open' },
    { time: '18:00', name: 'CrossFit WOD', trainer: 'Pooja Sharma', status: 'full' },
    { time: '20:00', name: 'Powerlifting', trainer: 'Arjun Mehta', status: 'open' },
  ],
  Sat: [
    { time: '07:00', name: 'CrossFit WOD', trainer: 'Pooja Sharma', status: 'full' },
    { time: '09:00', name: 'Boxing', trainer: 'Deepak Yadav', status: 'filling' },
    { time: '10:30', name: 'Yoga & Mobility', trainer: 'Kavya Nair', status: 'open' },
    { time: '16:00', name: 'HIIT Blast', trainer: 'Pooja Sharma', status: 'open' },
  ],
  Sun: [
    { time: '08:00', name: 'Yoga & Mobility', trainer: 'Kavya Nair', status: 'open' },
    { time: '10:00', name: 'Bodybuilding', trainer: 'Arjun Mehta', status: 'open' },
    { time: '17:00', name: 'Boxing', trainer: 'Deepak Yadav', status: 'open' },
  ],
};

// ---- RENDER CLASSES ----
function renderClasses() {
  const grid = document.getElementById('classesGrid');
  if (!grid) return;
  grid.innerHTML = classes.map(c => `
    <div class="class-card fade-in">
      <div class="class-thumb">
        <img src="${c.img}" alt="${c.name}" loading="lazy" />
        <span class="class-tag">${c.category}</span>
      </div>
      <div class="class-body">
        <div class="class-name">${c.name}</div>
        <div class="class-desc">${c.desc}</div>
        <div class="class-meta">
          <span>⏱ ${c.duration}</span>
          <span>🔥 ${c.intensity}</span>
        </div>
      </div>
    </div>
  `).join('');
}

// ---- RENDER TRAINERS ----
function renderTrainers() {
  const grid = document.getElementById('trainersGrid');
  if (!grid) return;
  grid.innerHTML = trainers.map(t => `
    <div class="trainer-card fade-in">
      <div class="trainer-img">
        <img src="${t.img}" alt="${t.name}" loading="lazy" />
        <div class="trainer-overlay"></div>
        <div class="trainer-socials">
          <a href="#">IG</a>
          <a href="#">TW</a>
        </div>
      </div>
      <div class="trainer-body">
        <div class="trainer-name">${t.name}</div>
        <div class="trainer-role">${t.role}</div>
        <div class="trainer-bio">${t.bio}</div>
      </div>
    </div>
  `).join('');
}

// ---- RENDER SCHEDULE ----
function renderSchedule(day) {
  const list = document.getElementById('scheduleList');
  if (!list) return;
  const items = schedule[day] || [];
  list.innerHTML = items.map(item => `
    <div class="schedule-item fade-in visible">
      <span class="sch-time">${item.time}</span>
      <div>
        <div class="sch-name">${item.name}</div>
        <div class="sch-trainer">with ${item.trainer}</div>
      </div>
      <span class="sch-badge ${item.status}">
        ${item.status === 'open' ? 'OPEN' : item.status === 'filling' ? 'FILLING UP' : 'FULL'}
      </span>
    </div>
  `).join('');
}

// ---- NAV SCROLL ----
function initNav() {
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });

  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });

  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });
}

// ---- COUNTER ANIMATION ----
function animateCounters() {
  const counters = document.querySelectorAll('.stat-num');
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.target);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      counter.textContent = Math.floor(current).toLocaleString();
    }, 16);
  });
}

// ---- SCROLL ANIMATIONS ----
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(el => {
      if (el.isIntersecting) {
        el.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// ---- SCHEDULE TABS ----
function initScheduleTabs() {
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderSchedule(tab.dataset.day);
    });
  });
}

// ---- MODAL ----
function openSignup(plan) {
  document.getElementById('modalPlan').textContent = plan;
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

function initModal() {
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('modalOverlay').addEventListener('click', (e) => {
    if (e.target === document.getElementById('modalOverlay')) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

// ---- CONTACT FORM ----
async function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = document.getElementById('formStatus');
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Sending...';
    btn.disabled = true;

    const payload = {
      name: document.getElementById('cf-name').value,
      email: document.getElementById('cf-email').value,
      phone: document.getElementById('cf-phone').value,
      interest: document.getElementById('cf-interest').value,
      message: document.getElementById('cf-message').value,
    };

    try {
      const res = await fetch(`${API_BASE}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        status.className = 'form-status success';
        status.textContent = '✓ Message sent! We\'ll reply within 24 hours.';
        form.reset();
      } else {
        throw new Error('Server error');
      }
    } catch {
      status.className = 'form-status error';
      status.textContent = '✗ Failed to send. Please call us directly.';
    }

    btn.textContent = 'Send Message';
    btn.disabled = false;
  });
}

// ---- SIGNUP FORM ----
async function initSignupForm() {
  const form = document.getElementById('signupForm');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = document.getElementById('signupStatus');
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Processing...';
    btn.disabled = true;

    const plan = document.getElementById('modalPlan').textContent;
    const payload = {
      name: document.getElementById('su-name').value,
      email: document.getElementById('su-email').value,
      phone: document.getElementById('su-phone').value,
      age: parseInt(document.getElementById('su-age').value),
      goal: document.getElementById('su-goal').value,
      plan,
    };

    try {
      const res = await fetch(`${API_BASE}/members`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        status.className = 'form-status success';
        status.textContent = '🎉 Welcome to IronForge! Check your email for next steps.';
        form.reset();
        setTimeout(closeModal, 3000);
      } else {
        const err = await res.json();
        throw new Error(err.error || 'Server error');
      }
    } catch (err) {
      status.className = 'form-status error';
      status.textContent = `✗ ${err.message || 'Registration failed. Please try again.'}`;
    }

    btn.textContent = 'Complete Registration';
    btn.disabled = false;
  });
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  renderClasses();
  renderTrainers();
  renderSchedule('Mon');
  initNav();
  initScheduleTabs();
  initModal();
  initContactForm();
  initSignupForm();

  // Trigger counter on hero visible
  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) {
    const counterObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animateCounters();
        counterObserver.disconnect();
      }
    });
    counterObserver.observe(heroStats);
  }

  // Small delay for fade-ins to register DOM
  setTimeout(initScrollAnimations, 100);
});
