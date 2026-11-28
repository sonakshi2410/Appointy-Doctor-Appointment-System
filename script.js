/* ============================================================
   APPOINTY — Core JavaScript
   ============================================================ */

// ── DATA ──────────────────────────────────────────────────────
const DOCTORS = [
  {
    id: "d1",
    name: "Dr. Priya Sharma",
    spec: "Cardiologist",
    img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=480&fit=crop&crop=top",
    rating: 4.9,
    reviews: 312,
    exp: 14,
    fee: 800,
    hospital: "Apollo Heart Centre",
    symptoms: ["chest pain", "heart", "palpitations", "breathlessness"],
    bio: "Senior Interventional Cardiologist with 14+ years of expertise in complex heart procedures. Trained at AIIMS Delhi and Johns Hopkins University.",
    available: true,
    languages: ["English", "Hindi"],
    slots: ["09:00 AM", "09:30 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:30 PM", "04:00 PM", "05:00 PM"]
  },
  {
    id: "d2",
    name: "Dr. Arjun Mehta",
    spec: "Neurologist",
    img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=480&fit=crop&crop=top",
    rating: 4.8,
    reviews: 205,
    exp: 11,
    fee: 700,
    hospital: "Bombay Hospital",
    symptoms: ["headache", "migraine", "dizziness", "memory", "seizure", "brain"],
    bio: "Expert in headache disorders, epilepsy, and stroke management. Gold medallist from KEM Medical College, Mumbai.",
    available: true,
    languages: ["English", "Hindi", "Gujarati"],
    slots: ["10:00 AM", "10:30 AM", "11:30 AM", "01:00 PM", "03:00 PM", "04:30 PM"]
  },
  {
    id: "d3",
    name: "Dr. Sneha Reddy",
    spec: "Dermatologist",
    img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=480&fit=crop&crop=top",
    rating: 4.7,
    reviews: 188,
    exp: 9,
    fee: 600,
    hospital: "KIMS Hospitals",
    symptoms: ["skin", "rash", "acne", "eczema", "hair loss", "itching"],
    bio: "Specialises in cosmetic and clinical dermatology. Fellowship from FIGO and IADVL member. Known for personalised skincare plans.",
    available: true,
    languages: ["English", "Hindi", "Telugu"],
    slots: ["08:30 AM", "09:00 AM", "11:00 AM", "12:00 PM", "02:30 PM", "05:00 PM"]
  },
  {
    id: "d4",
    name: "Dr. Vikram Nair",
    spec: "Orthopedic Surgeon",
    img: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=480&fit=crop&crop=top",
    rating: 4.8,
    reviews: 267,
    exp: 16,
    fee: 900,
    hospital: "Fortis Hospital",
    symptoms: ["knee", "joint pain", "back pain", "fracture", "sports injury", "bone"],
    bio: "Pioneer in minimally invasive joint replacement surgeries. Former team doctor for Indian National Cricket Team.",
    available: true,
    languages: ["English", "Hindi", "Malayalam"],
    slots: ["09:30 AM", "10:30 AM", "12:00 PM", "02:00 PM", "04:00 PM"]
  },
  {
    id: "d5",
    name: "Dr. Kavya Iyer",
    spec: "Gynaecologist",
    img: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=400&h=480&fit=crop&crop=top",
    rating: 4.9,
    reviews: 421,
    exp: 12,
    fee: 750,
    hospital: "Manipal Hospitals",
    symptoms: ["pregnancy", "periods", "women health", "fertility", "pcos"],
    bio: "High-risk pregnancy specialist and laparoscopic surgery expert. FMAS certified with 3500+ successful deliveries.",
    available: true,
    languages: ["English", "Hindi", "Tamil", "Kannada"],
    slots: ["08:00 AM", "09:00 AM", "10:00 AM", "01:00 PM", "03:00 PM", "04:30 PM"]
  },
  {
    id: "d6",
    name: "Dr. Rohit Gupta",
    spec: "Gastroenterologist",
    img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=480&fit=crop&crop=top",
    rating: 4.6,
    reviews: 143,
    exp: 8,
    fee: 650,
    hospital: "Max Healthcare",
    symptoms: ["stomach", "acidity", "digestion", "liver", "ulcer", "diarrhoea", "constipation"],
    bio: "Specialised in therapeutic endoscopy, hepatology, and IBD management. MRCP(UK) and MRCP Gastroenterology.",
    available: false,
    languages: ["English", "Hindi"],
    slots: ["10:00 AM", "11:30 AM", "02:00 PM", "03:30 PM", "05:00 PM"]
  },
  {
    id: "d7",
    name: "Dr. Ananya Das",
    spec: "Paediatrician",
    img: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=400&h=480&fit=crop&crop=top",
    rating: 4.9,
    reviews: 356,
    exp: 10,
    fee: 550,
    hospital: "Rainbow Children's Hospital",
    symptoms: ["child", "fever", "cough", "cold", "vaccination", "growth", "kids"],
    bio: "Passionate about child health and development. Trained in neonatology. Known for gentle approach with children and clear communication with parents.",
    available: true,
    languages: ["English", "Hindi", "Bengali"],
    slots: ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "04:00 PM", "05:00 PM"]
  },
  {
    id: "d8",
    name: "Dr. Siddharth Joshi",
    spec: "Psychiatrist",
    img: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=480&fit=crop&crop=top",
    rating: 4.7,
    reviews: 98,
    exp: 7,
    fee: 600,
    hospital: "NIMHANS Bangalore",
    symptoms: ["anxiety", "depression", "stress", "insomnia", "mental health", "panic"],
    bio: "Empathetic psychiatrist specialising in anxiety, mood disorders, and OCD. CBT and mindfulness practitioner. Trauma-informed care approach.",
    available: true,
    languages: ["English", "Hindi", "Marathi"],
    slots: ["10:30 AM", "11:30 AM", "01:30 PM", "03:00 PM", "04:30 PM"]
  }
];

const SYMPTOMS = [
  { sym: "🤒", label: "Fever", spec: "General Physician" },
  { sym: "🫀", label: "Chest Pain", spec: "Cardiologist" },
  { sym: "🧠", label: "Headache", spec: "Neurologist" },
  { sym: "🦷", label: "Toothache", spec: "Dentist" },
  { sym: "👁️", label: "Eye Problems", spec: "Ophthalmologist" },
  { sym: "🦴", label: "Joint Pain", spec: "Orthopedic Surgeon" },
  { sym: "🫁", label: "Breathlessness", spec: "Pulmonologist" },
  { sym: "🤢", label: "Stomach Issues", spec: "Gastroenterologist" },
  { sym: "🧬", label: "Skin Rash", spec: "Dermatologist" },
  { sym: "🧒", label: "Child Health", spec: "Paediatrician" },
  { sym: "🧠", label: "Anxiety", spec: "Psychiatrist" },
  { sym: "🌸", label: "Women's Health", spec: "Gynaecologist" }
];

const SPECIALIZATIONS = [
  { icon: "🫀", name: "Cardiology", count: 24 },
  { icon: "🧠", name: "Neurology", count: 18 },
  { icon: "🧬", name: "Dermatology", count: 31 },
  { icon: "🦴", name: "Orthopedics", count: 22 },
  { icon: "🌸", name: "Gynaecology", count: 27 },
  { icon: "🫁", name: "Pulmonology", count: 15 },
  { icon: "👁️", name: "Ophthalmology", count: 19 },
  { icon: "🦷", name: "Dentistry", count: 38 },
  { icon: "🧒", name: "Paediatrics", count: 21 },
  { icon: "🧠", name: "Psychiatry", count: 14 },
  { icon: "🍽️", name: "Gastroenterology", count: 16 },
  { icon: "🩺", name: "General Medicine", count: 45 }
];

const CHAT_RESPONSES = {
  default: "I'm here to help! You can ask me about symptoms, finding doctors, or booking appointments. 😊",
  headache: "For headaches or migraines, I recommend seeing a Neurologist. Dr. Arjun Mehta (⭐ 4.8) is highly rated! Shall I take you there?",
  fever: "Fever could need a General Physician. Please book an appointment quickly if it's high. Want me to find available doctors?",
  skin: "Skin issues are best treated by a Dermatologist. Dr. Sneha Reddy (⭐ 4.7) is excellent! Want to view her profile?",
  heart: "Chest pain needs immediate attention. Dr. Priya Sharma is our top Cardiologist. I recommend booking urgently!",
  anxiety: "Mental health matters. Dr. Siddharth Joshi specialises in anxiety and stress. Would you like to book a confidential consultation?",
  book: "To book an appointment, go to Doctors page, choose your doctor and select a slot. Need help navigating?",
  doctors: "You can browse all doctors on our Doctors page! Want me to take you there?",
  appointments: "Your appointments are on the Appointments page. Want me to navigate there?"
};

const TRANSLATIONS = {
  en: {
    home: "Home", doctors: "Doctors", appointments: "Appointments",
    login: "Login", signup: "Sign Up", logout: "Logout",
    searchPlaceholder: "Search symptoms, doctors, specializations...",
    bookNow: "Book Now", viewProfile: "View Profile",
    heroTitle: "Your Health,\nOur Priority",
    heroSub: "Connect with 1000+ verified doctors. Book instant appointments, get AI-powered recommendations, and take control of your healthcare journey."
  },
  hi: {
    home: "होम", doctors: "डॉक्टर", appointments: "अपॉइंटमेंट",
    login: "लॉगिन", signup: "साइन अप", logout: "लॉगआउट",
    searchPlaceholder: "लक्षण, डॉक्टर, विशेषता खोजें...",
    bookNow: "अभी बुक करें", viewProfile: "प्रोफाइल देखें",
    heroTitle: "आपका स्वास्थ्य,\nहमारी प्राथमिकता",
    heroSub: "1000+ सत्यापित डॉक्टरों से जुड़ें। तुरंत अपॉइंटमेंट बुक करें और AI सुझाव पाएं।"
  }
};

// ── STATE ──────────────────────────────────────────────────────
let currentLang = localStorage.getItem('lang') || 'en';
let currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
let selectedStars = 0;

// ── UTILITIES ──────────────────────────────────────────────────
function t(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS['en'][key] || key;
}

function showToast(msg, type = 'info') {
  const icons = { info: 'ℹ️', success: '✅', error: '❌', warning: '⚠️' };
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<span class="toast-icon">${icons[type]}</span><span class="toast-msg">${msg}</span><span class="toast-close" onclick="removeToast(this.parentElement)">✕</span>`;
  container.appendChild(t);
  setTimeout(() => removeToast(t), 4000);
}

function removeToast(el) {
  if (!el || el.classList.contains('removing')) return;
  el.classList.add('removing');
  setTimeout(() => el.remove(), 300);
}

function getWaitTime(doctorId) {
  const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
  const docAppts = appointments.filter(a => a.doctorId === doctorId && a.status !== 'cancelled');
  const base = 5;
  const random = Math.floor(Math.random() * 5);
  const wait = base + (docAppts.length * 3) + random;
  let status, color;
  if (wait <= 10) { status = "Low"; color = "green"; }
  else if (wait <= 20) { status = "Moderate"; color = "amber"; }
  else { status = "High"; color = "red"; }
  return { text: `${status} wait (~${wait} min)`, color, wait };
}

function getAIScore(doc, symptom) {
  let score = 0;
  if (symptom && doc.symptoms.some(s => s.toLowerCase().includes(symptom.toLowerCase()))) score += 50;
  score += doc.rating * 10;
  score += doc.exp * 2;
  return score;
}

function getAIReason(doc, symptom) {
  const reasons = [];
  if (symptom && doc.symptoms.some(s => s.toLowerCase().includes(symptom.toLowerCase()))) reasons.push(`Best match for "${symptom}"`);
  if (doc.rating >= 4.8) reasons.push("Highly rated by patients");
  if (doc.exp >= 12) reasons.push(`${doc.exp} years of expertise`);
  if (doc.available) reasons.push("Available today");
  if (doc.fee < 700) reasons.push("Affordable consultation");
  return reasons.slice(0, 2).join(" • ") || "Verified & trusted specialist";
}

function renderStars(rating, interactive = false, id = '') {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  if (interactive) {
    return `<div class="star-picker" id="${id}">${[1,2,3,4,5].map(i => `<span onclick="setStars(${i},'${id}')" data-val="${i}">☆</span>`).join('')}</div>`;
  }
  return '⭐'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

function setStars(val, id) {
  selectedStars = val;
  const picker = document.getElementById(id);
  if (!picker) return;
  picker.querySelectorAll('span').forEach((s, i) => {
    s.textContent = i < val ? '⭐' : '☆';
    s.classList.toggle('filled', i < val);
  });
}

function formatDate(str) {
  if (!str) return '';
  const d = new Date(str);
  return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}

function requireLogin(action) {
  if (!currentUser) {
    showToast('Please login to ' + action, 'warning');
    setTimeout(() => window.location.href = 'login.html', 1200);
    return false;
  }
  return true;
}

// ── NAVBAR ────────────────────────────────────────────────────
function renderNavbar() {
  const nav = document.getElementById('mainNav');
  if (!nav) return;
  const page = window.location.pathname.split('/').pop() || 'index.html';
  const links = [
    { href: 'index.html', label: t('home') },
    { href: 'doctors.html', label: t('doctors') },
    { href: 'appointments.html', label: t('appointments') }
  ];
  nav.innerHTML = `
    <div class="nav-inner">
      <a href="index.html" class="nav-logo">Appoint<span>y</span></a>
      <nav class="nav-links">
        ${links.map(l => `<a href="${l.href}" class="${page === l.href ? 'active' : ''}">${l.label}</a>`).join('')}
      </nav>
      <div class="nav-right">
        <button class="nav-lang" onclick="toggleLang()">${currentLang === 'en' ? '🇮🇳 हिंदी' : '🇬🇧 English'}</button>
        ${currentUser
          ? `<div class="nav-user">
               <div class="nav-avatar">${currentUser.name.charAt(0).toUpperCase()}</div>
               <span class="nav-username">${currentUser.name.split(' ')[0]}</span>
               <button class="btn-logout" onclick="logout()">${t('logout')}</button>
             </div>`
          : `<a href="login.html" class="btn-nav-login">${t('login')}</a>
             <a href="signup.html" class="btn-nav-primary">${t('signup')}</a>`
        }
      </div>
      <button class="nav-hamburger" onclick="toggleMobile()" id="hamburger">
        <span></span><span></span><span></span>
      </button>
    </div>
    <div class="nav-mobile-menu" id="mobileMenu">
      ${links.map(l => `<a href="${l.href}">${l.label}</a>`).join('')}
      <button class="nav-lang" onclick="toggleLang()" style="text-align:left;padding:12px 16px;">${currentLang === 'en' ? '🇮🇳 Hindi' : '🇬🇧 English'}</button>
      ${currentUser
        ? `<span style="padding:12px 16px;font-size:.9rem;color:var(--text2)">Logged in as <b>${currentUser.name}</b></span>
           <button class="btn-danger btn btn-sm" onclick="logout()" style="width:auto;margin:0 16px;">${t('logout')}</button>`
        : `<a href="login.html" style="padding:12px 16px;">${t('login')}</a>
           <a href="signup.html" style="padding:12px 16px;">${t('signup')}</a>`
      }
    </div>`;
}

function toggleMobile() {
  document.getElementById('mobileMenu')?.classList.toggle('open');
}

function toggleLang() {
  currentLang = currentLang === 'en' ? 'hi' : 'en';
  localStorage.setItem('lang', currentLang);
  renderNavbar();
  showToast(`Language changed to ${currentLang === 'en' ? 'English' : 'हिंदी'}`, 'info');
}

function logout() {
  localStorage.removeItem('currentUser');
  currentUser = null;
  showToast('Logged out successfully', 'success');
  setTimeout(() => window.location.href = 'index.html', 1000);
}

// ── DOCTOR CARD ──────────────────────────────────────────────
function buildDoctorCard(doc, symptom = '') {
  const wait = getWaitTime(doc.id);
  const reason = getAIReason(doc, symptom);
  return `
    <div class="doctor-card fade-in" onclick="window.location.href='profile.html?id=${doc.id}'" style="cursor:pointer">
      <div class="doctor-img">
        <img src="${doc.img}" alt="${doc.name}" loading="lazy" onerror="this.parentElement.innerHTML='<div class=&quot;doctor-img-placeholder&quot;>👨‍⚕️</div>'">
        ${doc.available ? '<div class="doc-badge">🟢 Available</div>' : '<div class="doc-badge" style="color:#ef4444">🔴 Busy</div>'}
      </div>
      <div class="doctor-body">
        <div class="doctor-meta">
          <div>
            <div class="doctor-name">${doc.name}</div>
            <div class="doctor-spec">${doc.spec}</div>
          </div>
          <div class="doctor-rating">
            <span class="star">⭐</span>${doc.rating}
            <span class="cnt">(${doc.reviews})</span>
          </div>
        </div>
        <div class="doctor-chips">
          <span class="doc-chip blue">🏥 ${doc.hospital.split(' ')[0]}</span>
          <span class="doc-chip">📅 ${doc.exp} yrs exp</span>
          <span class="doc-chip green">✔ Verified</span>
        </div>
        <div class="doc-wait" style="color:var(--${wait.color === 'green' ? 'accent' : wait.color === 'amber' ? 'accent2' : 'danger'})">
          ⏱ ${wait.text}
        </div>
        <div class="doc-why">💡 ${reason}</div>
        <div class="doctor-footer">
          <div class="doc-fee">₹${doc.fee} <span>/ visit</span></div>
          <div style="display:flex;gap:8px" onclick="event.stopPropagation()">
            <a href="profile.html?id=${doc.id}" class="btn btn-outline btn-sm">${t('viewProfile')}</a>
          </div>
        </div>
      </div>
    </div>`;
}

// ── SEARCH ────────────────────────────────────────────────────
function initSearch(inputId, btnId, dropId) {
  const input = document.getElementById(inputId);
  const btn = document.getElementById(btnId);
  const drop = document.getElementById(dropId);
  if (!input) return;

  input.addEventListener('input', () => {
    const val = input.value.toLowerCase().trim();
    if (val.length < 2) { drop.classList.remove('open'); return; }
    const matches = SYMPTOMS.filter(s =>
      s.label.toLowerCase().includes(val) || s.spec.toLowerCase().includes(val)
    );
    if (!matches.length) { drop.classList.remove('open'); return; }
    drop.innerHTML = matches.map(m =>
      `<div class="search-dropdown-item" onclick="selectSymptom('${m.label}','${m.spec}')">
        <span class="sym">${m.sym}</span>
        <span class="label">${m.label}</span>
        <span class="spec">${m.spec}</span>
      </div>`
    ).join('');
    drop.classList.add('open');
  });

  document.addEventListener('click', e => {
    if (!input.contains(e.target) && !drop.contains(e.target)) drop.classList.remove('open');
  });

  if (btn) btn.addEventListener('click', () => doSearch(input.value));
  input.addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(input.value); });
}

function selectSymptom(label, spec) {
  localStorage.setItem('searchSymptom', label);
  localStorage.setItem('searchSpec', spec);
  window.location.href = 'doctors.html';
}

function doSearch(val) {
  if (!val.trim()) { showToast('Please enter a symptom or doctor name', 'warning'); return; }
  localStorage.setItem('searchSymptom', val.trim());
  window.location.href = 'doctors.html';
}

// ── VOICE SEARCH ──────────────────────────────────────────────
function initVoice(btnId, inputId) {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
    btn.style.display = 'none'; return;
  }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const rec = new SR();
  rec.lang = 'en-IN'; rec.interimResults = false; rec.maxAlternatives = 1;
  rec.onresult = e => {
    const t = e.results[0][0].transcript;
    const input = document.getElementById(inputId);
    if (input) { input.value = t; doSearch(t); }
    btn.classList.remove('listening');
  };
  rec.onerror = () => { btn.classList.remove('listening'); showToast('Voice recognition failed. Please try again.', 'error'); };
  rec.onend = () => btn.classList.remove('listening');
  btn.addEventListener('click', () => {
    btn.classList.add('listening');
    rec.start();
    showToast('Listening... speak now 🎤', 'info');
  });
}

// ── CHATBOT ───────────────────────────────────────────────────
function initChatbot() {
  const fab = document.getElementById('chatFab');
  const win = document.getElementById('chatWindow');
  const close = document.getElementById('chatClose');
  const sendBtn = document.getElementById('chatSend');
  const input = document.getElementById('chatInput');
  if (!fab) return;

  fab.addEventListener('click', () => win.classList.toggle('open'));
  close?.addEventListener('click', () => win.classList.remove('open'));

  function send() {
    const msg = input.value.trim();
    if (!msg) return;
    addMsg(msg, 'user');
    input.value = '';
    setTimeout(() => addMsg(getBotReply(msg), 'bot'), 500);
  }

  sendBtn?.addEventListener('click', send);
  input?.addEventListener('keydown', e => { if (e.key === 'Enter') send(); });

  // Initial bot message
  setTimeout(() => addMsg("Hi! 👋 I'm Ayu, your health assistant. How can I help you today?", 'bot'), 600);
}

function addMsg(text, role) {
  const body = document.getElementById('chatBody');
  if (!body) return;
  const div = document.createElement('div');
  div.className = `chat-msg ${role}`;
  div.innerHTML = `<div class="chat-bubble">${text}</div>`;
  body.appendChild(div);
  body.scrollTop = body.scrollHeight;
}

function getBotReply(msg) {
  const m = msg.toLowerCase();
  if (m.includes('head') || m.includes('migraine')) return CHAT_RESPONSES.headache;
  if (m.includes('fever') || m.includes('temperature')) return CHAT_RESPONSES.fever;
  if (m.includes('skin') || m.includes('rash') || m.includes('acne')) return CHAT_RESPONSES.skin;
  if (m.includes('heart') || m.includes('chest')) return CHAT_RESPONSES.heart;
  if (m.includes('anxiet') || m.includes('stress') || m.includes('depress')) return CHAT_RESPONSES.anxiety;
  if (m.includes('book') || m.includes('appoint')) return CHAT_RESPONSES.book;
  if (m.includes('doctor')) return CHAT_RESPONSES.doctors;
  return CHAT_RESPONSES.default;
}

function chatSuggest(text) {
  addMsg(text, 'user');
  setTimeout(() => addMsg(getBotReply(text), 'bot'), 500);
}

// ── INTERSECTION OBSERVER ─────────────────────────────────────
function initScrollAnimations() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.slide-up').forEach(el => observer.observe(el));
}

// ── AUTH ──────────────────────────────────────────────────────
function initLogin() {
  const form = document.getElementById('loginForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const pass = document.getElementById('password').value;
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === pass);
    if (!user) { showToast('Invalid email or password', 'error'); return; }
    currentUser = user;
    localStorage.setItem('currentUser', JSON.stringify(user));
    showToast(`Welcome back, ${user.name}! 👋`, 'success');
    setTimeout(() => window.location.href = 'index.html', 1000);
  });
}

function initSignup() {
  const form = document.getElementById('signupForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const pass = document.getElementById('password').value;
    const confirmPass = document.getElementById('confirmPassword').value;
    if (pass !== confirmPass) { showToast('Passwords do not match', 'error'); return; }
    if (pass.length < 6) { showToast('Password must be at least 6 characters', 'error'); return; }
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find(u => u.email === email)) { showToast('Email already registered. Please login.', 'warning'); return; }
    const user = { id: Date.now().toString(), name, email, password: pass, joined: new Date().toISOString() };
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(user));
    currentUser = user;
    showToast(`Account created! Welcome, ${name}! 🎉`, 'success');
    setTimeout(() => window.location.href = 'index.html', 1000);
  });
}

function togglePassword(id) {
  const inp = document.getElementById(id);
  if (!inp) return;
  inp.type = inp.type === 'password' ? 'text' : 'password';
}

// ── APPOINTMENTS ──────────────────────────────────────────────
function getAppointments() { return JSON.parse(localStorage.getItem('appointments') || '[]'); }
function saveAppointments(appts) { localStorage.setItem('appointments', JSON.stringify(appts)); }

function bookAppointment(doctorId, date, slot, consultType) {
  if (!requireLogin('book an appointment')) return false;
  const appts = getAppointments();
  const dup = appts.find(a => a.doctorId === doctorId && a.date === date && a.slot === slot && a.status !== 'cancelled');
  if (dup) { showToast('This slot is already booked. Please choose another.', 'error'); return false; }
  const userDup = appts.find(a => a.userId === currentUser.id && a.doctorId === doctorId && a.date === date && a.status !== 'cancelled');
  if (userDup) { showToast('You already have an appointment with this doctor on this date.', 'warning'); return false; }
  const doc = DOCTORS.find(d => d.id === doctorId);
  const appt = {
    id: 'apt_' + Date.now(),
    userId: currentUser.id,
    doctorId,
    doctorName: doc.name,
    doctorSpec: doc.spec,
    doctorImg: doc.img,
    date, slot,
    consultType,
    fee: consultType === 'urgent' ? 800 : doc.fee,
    status: 'upcoming',
    bookedAt: new Date().toISOString()
  };
  appts.push(appt);
  saveAppointments(appts);
  return appt;
}

// ── PROFILE PAGE ──────────────────────────────────────────────
function initProfile() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const doc = DOCTORS.find(d => d.id === id);
  if (!doc) { document.getElementById('profileContent').innerHTML = '<div class="empty-state"><div class="empty-icon">🔍</div><h3>Doctor not found</h3></div>'; return; }

  document.title = `${doc.name} — Appointy`;

  const reviews = JSON.parse(localStorage.getItem(`reviews_${doc.id}`) || '[]');
  const avgRating = reviews.length ? (reviews.reduce((s, r) => s + r.stars, 0) / reviews.length).toFixed(1) : doc.rating;
  const wait = getWaitTime(doc.id);

  const content = document.getElementById('profileContent');
  if (!content) return;

  const bookedSlots = getAppointments()
    .filter(a => a.doctorId === doc.id && a.status !== 'cancelled')
    .map(a => a.slot);

  content.innerHTML = `
    <div class="profile-hero">
      <div class="profile-cover">
        <div class="profile-avatar-wrap">
          <div class="profile-avatar">
            <img src="${doc.img}" alt="${doc.name}" onerror="this.parentElement.innerHTML='👨‍⚕️'">
            <div class="profile-verified">✓</div>
          </div>
        </div>
      </div>
      <div class="profile-info">
        <div class="profile-name">${doc.name}</div>
        <div class="profile-spec">${doc.spec}</div>
        <div class="profile-tags">
          <span class="profile-tag">🏥 ${doc.hospital}</span>
          <span class="profile-tag">📅 ${doc.exp} Years Experience</span>
          <span class="profile-tag">✔ Verified</span>
          <span class="profile-tag">🗣️ ${doc.languages.join(', ')}</span>
          <span class="profile-tag" style="color:var(--${wait.color === 'green' ? 'accent' : wait.color === 'amber' ? 'accent2' : 'danger'})">⏱ ${wait.text}</span>
        </div>
      </div>
    </div>

    <div class="profile-stats-row slide-up">
      <div class="profile-stat"><div class="profile-stat-num">${avgRating}⭐</div><div class="profile-stat-label">Rating</div></div>
      <div class="profile-stat"><div class="profile-stat-num">${doc.exp}+</div><div class="profile-stat-label">Years Experience</div></div>
      <div class="profile-stat"><div class="profile-stat-num">${doc.reviews}+</div><div class="profile-stat-label">Patient Reviews</div></div>
    </div>

    <div class="profile-content">
      <div class="profile-main">
        <div class="profile-card slide-up">
          <div class="profile-section-title">About</div>
          <p style="color:var(--text2);line-height:1.8;font-size:0.95rem">${doc.bio}</p>
        </div>

        <div class="profile-card slide-up">
          <div class="profile-section-title">Patient Reviews</div>
          <div class="rating-overall">
            <div class="rating-num">${avgRating}</div>
            <div>
              <div style="color:#f59e0b;font-size:1.4rem">${'⭐'.repeat(Math.round(parseFloat(avgRating)))}</div>
              <div style="font-size:0.85rem;color:var(--text3);margin-top:4px">${reviews.length + doc.reviews} total reviews</div>
            </div>
          </div>
          <div id="reviewsList">
            ${reviews.slice(-3).reverse().map(r => `
              <div class="review-card">
                <div class="review-header">
                  <span class="reviewer-name">${r.author}</span>
                  <span class="review-date">${formatDate(r.date)}</span>
                </div>
                <div class="review-stars">${'⭐'.repeat(r.stars)}</div>
                <div class="review-text">${r.text}</div>
              </div>`).join('') || '<p style="color:var(--text3);font-size:0.9rem">No reviews yet. Be the first!</p>'}
          </div>
          <div class="divider"></div>
          <div class="profile-section-title">Write a Review</div>
          <div class="review-form">
            ${renderStars(0, true, 'starPicker')}
            <textarea id="reviewText" placeholder="Share your experience with ${doc.name}..." rows="3"></textarea>
            <button class="btn btn-primary btn-sm" onclick="submitReview('${doc.id}')">Submit Review</button>
          </div>
        </div>
      </div>

      <div>
        <div class="booking-card slide-up" id="bookingCard">
          <h3>Book Appointment</h3>
          <div class="consult-type-row">
            <div class="consult-opt selected" id="normalOpt" onclick="selectConsult('normal','${doc.fee}')">
              <div class="co-icon">🖥️</div>
              <div class="co-label">Normal</div>
              <div class="co-price">₹${doc.fee}</div>
            </div>
            <div class="consult-opt urgent-opt" id="urgentOpt" onclick="selectConsult('urgent','800')">
              <div class="co-icon">🚨</div>
              <div class="co-label">Urgent <span class="urgent-badge">URGENT</span></div>
              <div class="co-price">₹800</div>
            </div>
          </div>
          <div class="booking-price">
            <div class="amount" id="bookingPrice">₹${doc.fee}</div>
            <div class="type" id="bookingType">/ consultation</div>
          </div>
          <div class="form-group">
            <label class="form-label">Select Date</label>
            <input type="date" class="form-input" id="bookingDate" min="${new Date().toISOString().split('T')[0]}">
          </div>
          <div class="form-group">
            <label class="form-label">Available Slots</label>
            <div class="slots-grid" id="slotsGrid">
              ${doc.slots.map(s => `
                <button class="slot-btn ${bookedSlots.includes(s) ? '' : ''}" 
                  data-slot="${s}" 
                  ${bookedSlots.includes(s) ? 'disabled' : ''}
                  onclick="selectSlot(this)">
                  ${s}
                </button>`).join('')}
            </div>
          </div>
          <button class="btn btn-primary btn-full" onclick="confirmBooking('${doc.id}')">
            ${t('bookNow')} →
          </button>
          <div style="text-align:center;margin-top:12px;font-size:0.78rem;color:var(--text3)">
            🔒 Secure booking • Free cancellation 24hr before
          </div>
        </div>
      </div>
    </div>`;

  initScrollAnimations();
}

let selectedConsultType = 'normal';
let selectedSlot = null;

function selectConsult(type, fee) {
  selectedConsultType = type;
  document.getElementById('bookingPrice').textContent = '₹' + fee;
  document.getElementById('bookingType').textContent = type === 'urgent' ? '/ urgent consult' : '/ consultation';
  document.getElementById('normalOpt')?.classList.toggle('selected', type === 'normal');
  document.getElementById('urgentOpt')?.classList.toggle('selected', type === 'urgent');
}

function selectSlot(btn) {
  selectedSlot = btn.dataset.slot;
  document.querySelectorAll('.slot-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}

function confirmBooking(doctorId) {
  const date = document.getElementById('bookingDate')?.value;
  if (!date) { showToast('Please select a date', 'warning'); return; }
  if (!selectedSlot) { showToast('Please select a time slot', 'warning'); return; }
  const appt = bookAppointment(doctorId, date, selectedSlot, selectedConsultType);
  if (!appt) return;
  showBookingSuccess(appt);
}

function showBookingSuccess(appt) {
  const overlay = document.getElementById('bookingModal');
  if (overlay) {
    document.getElementById('modalDocName').textContent = appt.doctorName;
    document.getElementById('modalDate').textContent = formatDate(appt.date) + ' at ' + appt.slot;
    document.getElementById('modalType').textContent = appt.consultType === 'urgent' ? '🚨 Urgent' : '🖥️ Normal';
    document.getElementById('modalFee').textContent = '₹' + appt.fee;
    overlay.classList.add('open');
  } else {
    showToast(`Appointment booked with ${appt.doctorName} on ${formatDate(appt.date)} at ${appt.slot}! 🎉`, 'success');
  }
}

function closeModal() {
  document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('open'));
}

function submitReview(docId) {
  if (!requireLogin('submit a review')) return;
  if (!selectedStars) { showToast('Please select a star rating', 'warning'); return; }
  const text = document.getElementById('reviewText')?.value.trim();
  if (!text || text.length < 10) { showToast('Please write at least 10 characters', 'warning'); return; }
  const reviews = JSON.parse(localStorage.getItem(`reviews_${docId}`) || '[]');
  reviews.push({ author: currentUser.name, stars: selectedStars, text, date: new Date().toISOString() });
  localStorage.setItem(`reviews_${docId}`, JSON.stringify(reviews));
  showToast('Review submitted! Thank you 🙏', 'success');
  setTimeout(() => location.reload(), 1200);
}

// ── DOCTORS PAGE ──────────────────────────────────────────────
function initDoctorsPage() {
  const grid = document.getElementById('doctorsGrid');
  if (!grid) return;

  const symptom = localStorage.getItem('searchSymptom') || '';
  const spec = localStorage.getItem('searchSpec') || '';

  if (symptom) {
    const inp = document.getElementById('filterSearch');
    if (inp) inp.value = symptom;
  }

  let currentFilter = spec;
  let currentSort = 'recommended';

  function render() {
    let docs = [...DOCTORS];
    const search = document.getElementById('filterSearch')?.value.toLowerCase().trim() || '';

    if (search) {
      docs = docs.filter(d =>
        d.name.toLowerCase().includes(search) ||
        d.spec.toLowerCase().includes(search) ||
        d.symptoms.some(s => s.includes(search))
      );
    }
    if (currentFilter) {
      docs = docs.filter(d => d.spec.toLowerCase().includes(currentFilter.toLowerCase()));
    }

    // Sort
    if (currentSort === 'recommended') {
      docs.sort((a, b) => getAIScore(b, symptom) - getAIScore(a, symptom));
    } else if (currentSort === 'rating') {
      docs.sort((a, b) => b.rating - a.rating);
    } else if (currentSort === 'fee_low') {
      docs.sort((a, b) => a.fee - b.fee);
    } else if (currentSort === 'fee_high') {
      docs.sort((a, b) => b.fee - a.fee);
    } else if (currentSort === 'exp') {
      docs.sort((a, b) => b.exp - a.exp);
    }

    document.getElementById('resultsCount').textContent = `${docs.length} doctors found`;

    if (!docs.length) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">
        <div class="empty-icon">🔍</div>
        <h3>No doctors found</h3>
        <p>Try a different search or filter</p>
        <button class="btn btn-primary btn-sm mt-16" onclick="clearFilters()">Clear Filters</button>
      </div>`;
      return;
    }
    grid.innerHTML = docs.map(d => buildDoctorCard(d, symptom)).join('');
  }

  // Filters
  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      currentFilter = chip.dataset.filter || '';
      render();
    });
  });

  const sortEl = document.getElementById('sortSelect');
  if (sortEl) sortEl.addEventListener('change', () => { currentSort = sortEl.value; render(); });

  const searchEl = document.getElementById('filterSearch');
  if (searchEl) searchEl.addEventListener('input', render);

  window.clearFilters = () => {
    currentFilter = ''; currentSort = 'recommended';
    if (searchEl) searchEl.value = '';
    document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
    document.querySelector('.filter-chip[data-filter=""]')?.classList.add('active');
    render();
  };

  // Preselect if filter from search
  if (spec) {
    const matchChip = Array.from(document.querySelectorAll('.filter-chip')).find(c =>
      c.dataset.filter && spec.toLowerCase().includes(c.dataset.filter.toLowerCase())
    );
    if (matchChip) { matchChip.classList.add('active'); currentFilter = matchChip.dataset.filter; }
  }

  render();
}

// ── APPOINTMENTS PAGE ─────────────────────────────────────────
function initAppointmentsPage() {
  const content = document.getElementById('appointmentsContent');
  if (!content) return;

  if (!currentUser) {
    content.innerHTML = `<div class="empty-state">
      <div class="empty-icon">🔐</div>
      <h3>Please login to view appointments</h3>
      <p>Your bookings will appear here after you login.</p>
      <a href="login.html" class="btn btn-primary mt-16">Login Now</a>
    </div>`;
    return;
  }

  let activeTab = 'upcoming';

  function render() {
    const appts = getAppointments().filter(a => a.userId === currentUser.id);
    const filtered = appts.filter(a => {
      if (activeTab === 'upcoming') return a.status === 'upcoming';
      if (activeTab === 'completed') return a.status === 'completed';
      if (activeTab === 'cancelled') return a.status === 'cancelled';
      return true;
    }).sort((a, b) => new Date(b.bookedAt) - new Date(a.bookedAt));

    if (!filtered.length) {
      content.innerHTML = `<div class="empty-state">
        <div class="empty-icon">📅</div>
        <h3>No ${activeTab} appointments</h3>
        <p>Book your first appointment with a top doctor.</p>
        <a href="doctors.html" class="btn btn-primary mt-16">Find Doctors</a>
      </div>`;
      return;
    }

    content.innerHTML = filtered.map(a => {
      const isUrgent = a.consultType === 'urgent';
      const isPast = new Date(a.date) < new Date() && a.status === 'upcoming';
      const joinCall = a.status === 'upcoming';
      return `
      <div class="appt-card fade-in">
        <div class="appt-doc-img">
          <img src="${a.doctorImg}" alt="${a.doctorName}" onerror="this.parentElement.innerHTML='👨‍⚕️'" style="width:100%;height:100%;object-fit:cover;object-position:top;border-radius:50%">
        </div>
        <div class="appt-info">
          <div class="appt-doc-name">${a.doctorName} ${isUrgent ? '<span class="urgent-badge">🚨 URGENT</span>' : ''}</div>
          <div class="appt-spec">${a.doctorSpec}</div>
          <div class="appt-meta">
            <span class="appt-meta-item">📅 ${formatDate(a.date)}</span>
            <span class="appt-meta-item">🕐 ${a.slot}</span>
            <span class="appt-meta-item">💊 ${a.consultType === 'urgent' ? 'Urgent' : 'Normal'}</span>
            <span class="appt-meta-item">💰 ₹${a.fee}</span>
          </div>
        </div>
        <div class="appt-actions">
          <span class="status-badge status-${a.status}">${a.status.charAt(0).toUpperCase() + a.status.slice(1)}</span>
          ${joinCall ? `<button class="btn-join-call" onclick="joinCall('${a.id}')"><span class="blink">●</span> Join Call</button>` : ''}
          ${a.status === 'upcoming' ? `
            <button class="btn btn-ghost btn-sm" onclick="cancelAppt('${a.id}')">Cancel</button>
          ` : ''}
        </div>
      </div>`;
    }).join('');
  }

  document.querySelectorAll('.appt-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.appt-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeTab = tab.dataset.tab;
      render();
    });
  });

  window.cancelAppt = (id) => {
    const appts = getAppointments();
    const i = appts.findIndex(a => a.id === id);
    if (i === -1) return;
    appts[i].status = 'cancelled';
    saveAppointments(appts);
    showToast('Appointment cancelled. We hope to see you soon! 💙', 'info');
    render();
  };

  window.joinCall = (id) => {
    showToast('Opening video consultation... 📹', 'success');
    setTimeout(() => window.open('https://meet.google.com/new', '_blank'), 800);
  };

  render();
}

// ── HOMEPAGE ──────────────────────────────────────────────────
function initHomepage() {
  // Render specializations
  const specGrid = document.getElementById('specGrid');
  if (specGrid) {
    specGrid.innerHTML = SPECIALIZATIONS.map(s => `
      <div class="spec-card" onclick="filterBySpec('${s.name}')">
        <div class="spec-icon">${s.icon}</div>
        <div class="spec-name">${s.name}</div>
        <div class="spec-count">${s.count} doctors</div>
      </div>`).join('');
  }

  // Render top recommended doctors
  const recGrid = document.getElementById('recDoctors');
  if (recGrid) {
    const top = [...DOCTORS].sort((a, b) => getAIScore(b, '') - getAIScore(a, '')).slice(0, 4);
    recGrid.innerHTML = top.map(d => buildDoctorCard(d)).join('');
  }

  // Symptom chips
  const chipWrap = document.getElementById('symptomChips');
  if (chipWrap) {
    chipWrap.innerHTML = SYMPTOMS.slice(0, 8).map(s =>
      `<div class="chip" onclick="selectSymptom('${s.label}','${s.spec}')">${s.sym} ${s.label}</div>`
    ).join('');
  }

  initSearch('heroSearch', 'heroSearchBtn', 'heroDropdown');
  initVoice('voiceBtn', 'heroSearch');
  initScrollAnimations();
}

function filterBySpec(spec) {
  localStorage.setItem('searchSpec', spec);
  window.location.href = 'doctors.html';
}

// ── INIT ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
  currentLang = localStorage.getItem('lang') || 'en';

  renderNavbar();
  initChatbot();

  const page = window.location.pathname.split('/').pop() || 'index.html';
  if (page === 'index.html' || page === '') initHomepage();
  if (page === 'doctors.html') { initDoctorsPage(); initSearch('filterSearch', null, 'filterDropdown'); }
  if (page === 'profile.html') initProfile();
  if (page === 'appointments.html') initAppointmentsPage();
  if (page === 'login.html') initLogin();
  if (page === 'signup.html') initSignup();

  // Toast container
  if (!document.getElementById('toastContainer')) {
    const tc = document.createElement('div');
    tc.id = 'toastContainer';
    tc.className = 'toast-container';
    document.body.appendChild(tc);
  }
});
