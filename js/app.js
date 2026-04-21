// app.js — reads CONFIG and builds the entire website

document.addEventListener('DOMContentLoaded', () => {

  // Apply theme colors from config
  const r = document.documentElement.style;
  r.setProperty('--primary', CONFIG.theme.primary);
  r.setProperty('--accent',  CONFIG.theme.accent);
  r.setProperty('--light',   CONFIG.theme.light);
  r.setProperty('--text',    CONFIG.theme.text);
  r.setProperty('--white',   CONFIG.theme.white);

  // Set page title
  document.title = CONFIG.institute.name;

  buildNavbar();
  buildHome();
  buildAbout();
  buildCourses();
  buildFaculty();
  buildResults();
  buildGallery();
  buildContact();
  buildFooter();
  buildWhatsAppFloat();

  // Show home page by default
  showPage('Home');
});

// ── HELPERS ──────────────────────────────────────────────────

function initials(name) {
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

function waLink(msg = '') {
  return `https://wa.me/${CONFIG.institute.whatsapp}?text=${encodeURIComponent(msg)}`;
}

function avatarEl(photo, name, size = 72) {
  const div = document.createElement('div');
  div.className = 'faculty-photo';
  div.style.width = div.style.height = size + 'px';
  if (photo) {
    div.innerHTML = `<img src="${photo}" alt="${name}">`;
  } else {
    div.textContent = initials(name);
  }
  return div;
}

function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('#navbar nav a').forEach(a => {
    a.classList.toggle('active', a.dataset.page === name);
  });
  const page = document.getElementById('page-' + name.toLowerCase());
  if (page) page.classList.add('active');
  window.scrollTo(0, 0);
  // close mobile menu
  document.querySelector('#navbar nav').classList.remove('open');
}

// ── NAVBAR ───────────────────────────────────────────────────

function buildNavbar() {
  const nav = document.getElementById('navbar');
  const inst = CONFIG.institute;

  const logoHtml = inst.logo
    ? `<img src="${inst.logo}" style="height:40px;border-radius:50%;">`
    : `<div class="logo-circle">${initials(inst.name)}</div>`;

  nav.innerHTML = `
    <a class="logo" href="#">
      ${logoHtml}
      <span class="logo-text">${inst.name}</span>
    </a>
    <nav id="main-nav">
      ${CONFIG.nav.map(p =>
        `<a href="#" data-page="${p}" onclick="showPage('${p}');return false;">${p}</a>`
      ).join('')}
      <a class="wa-btn" href="${waLink('Hello, I want to know about admission')}" target="_blank">📲 Enquire Now</a>
    </nav>
    <button class="hamburger" onclick="document.getElementById('main-nav').classList.toggle('open')">☰</button>
  `;
}

// ── HOME PAGE ────────────────────────────────────────────────

function buildHome() {
  const inst = CONFIG.institute;
  const page = document.getElementById('page-home');

  // Hero
  const hero = document.createElement('div');
  hero.className = 'hero';
  hero.innerHTML = `
    <div class="hero-badge">⭐ Trusted Since ${inst.established}</div>
    <h1>Excel with <span>${inst.name}</span></h1>
    <p>${inst.tagline}</p>
    <div class="hero-btns">
      <a class="btn btn-accent" href="${waLink('I want to take admission')}" target="_blank">📋 Apply for Admission</a>
      <a class="btn btn-outline" href="#" onclick="showPage('Courses');return false;">View Courses →</a>
    </div>
  `;

  // Stats bar
  const statsBar = document.createElement('div');
  statsBar.className = 'stats-bar';
  statsBar.innerHTML = CONFIG.stats.map(s => `
    <div class="stat-item">
      <div class="stat-number">${s.number}</div>
      <div class="stat-label">${s.label}</div>
    </div>
  `).join('');

  // Notice board section
  const noticeSection = document.createElement('div');
  noticeSection.className = 'section';
  noticeSection.innerHTML = `
    <div class="container">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:start">
        <div>
          <span class="section-tag">Latest Updates</span>
          <h2 class="section-title">Notice Board</h2>
          <p class="section-sub">Stay up to date with announcements, results and schedule changes.</p>
          <div class="notice-board">
            <h3>📌 Recent Notices</h3>
            ${CONFIG.notices.map(n => `
              <div class="notice-item">
                <span class="notice-date">${n.date}</span>
                <span class="notice-text">${n.text}</span>
              </div>
            `).join('')}
          </div>
        </div>
        <div>
          <span class="section-tag">What Parents Say</span>
          <h2 class="section-title">Testimonials</h2>
          <p class="section-sub">Hear from parents and students who trust us.</p>
          <div style="display:flex;flex-direction:column;gap:16px;margin-top:24px">
            ${CONFIG.testimonials.map(t => `
              <div class="testimonial-card">
                <div class="testimonial-quote">"</div>
                <p class="testimonial-text">${t.text}</p>
                <div class="testimonial-author">${t.name}</div>
                <div class="testimonial-role">${t.role}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;

  page.appendChild(hero);
  page.appendChild(statsBar);
  page.appendChild(noticeSection);
}

// ── ABOUT PAGE ───────────────────────────────────────────────

function buildAbout() {
  const inst = CONFIG.institute;
  const page = document.getElementById('page-about');
  page.innerHTML = `
    <div class="section">
      <div class="container">
        <span class="section-tag">Our Story</span>
        <h2 class="section-title">About ${inst.name}</h2>
        <p class="section-sub">Building futures through quality education since ${inst.established}.</p>
        <div class="about-grid">
          <div class="about-visual">
            <div class="big-number">${inst.established}</div>
            <p>Year Established</p>
            <div style="margin-top:28px;display:grid;grid-template-columns:1fr 1fr;gap:12px">
              ${CONFIG.stats.map(s => `
                <div style="background:white;border-radius:10px;padding:16px;border:1px solid var(--border)">
                  <div style="font-family:'Playfair Display',serif;font-size:1.5rem;font-weight:800;color:var(--primary)">${s.number}</div>
                  <div style="font-size:11px;color:#5a6a8a;font-weight:600">${s.label}</div>
                </div>
              `).join('')}
            </div>
          </div>
          <div>
            <ul class="about-points">
              <li>Expert faculty with years of experience in competitive exam coaching</li>
              <li>Small batch sizes for personalised attention to each student</li>
              <li>Regular tests and performance tracking to identify weak areas</li>
              <li>Doubt-clearing sessions available 6 days a week</li>
              <li>Study material designed specifically for board and competitive exams</li>
              <li>Proven track record with toppers across all major exams</li>
              <li>Affordable fees with no hidden charges</li>
            </ul>
            <div style="margin-top:28px;display:flex;gap:12px;flex-wrap:wrap">
              <a class="btn btn-accent" style="font-size:14px" href="${waLink('I want admission details')}" target="_blank">📋 Get Admission Details</a>
              <a class="btn" style="background:var(--light);color:var(--primary);font-size:14px" href="#" onclick="showPage('Faculty');return false;">Meet Our Teachers →</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ── COURSES PAGE ─────────────────────────────────────────────

function buildCourses() {
  const page = document.getElementById('page-courses');
  page.innerHTML = `
    <div class="section">
      <div class="container">
        <span class="section-tag">What We Offer</span>
        <h2 class="section-title">Our Courses</h2>
        <p class="section-sub">Choose the right course for your child's goals and batch timings that fit your schedule.</p>
        <div class="grid-${CONFIG.courses.length <= 3 ? '3' : '2'}" id="courses-grid"></div>
      </div>
    </div>
    <div class="section section-alt">
      <div class="container">
        <h2 class="section-title" style="text-align:center;margin-bottom:32px">Ready to Enrol?</h2>
        <div class="admission-form" style="max-width:640px;margin:0 auto" id="adm-form-courses"></div>
      </div>
    </div>
  `;

  const grid = document.getElementById('courses-grid');
  CONFIG.courses.forEach(c => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="course-icon">${c.icon}</div>
      <div class="course-title">${c.title}</div>
      <ul class="course-subjects">
        ${c.subjects.map(s => `<li>${s}</li>`).join('')}
      </ul>
      <div class="course-meta">
        <span>🕐 ${c.timing}</span>
      </div>
      <div class="course-fee">${c.fee}</div>
      <a class="course-enquire" href="${waLink('I want to enquire about ' + c.title + ' course')}" target="_blank">WhatsApp Enquiry →</a>
    `;
    grid.appendChild(card);
  });

  buildAdmissionForm('adm-form-courses');
}

// ── FACULTY PAGE ─────────────────────────────────────────────

function buildFaculty() {
  const page = document.getElementById('page-faculty');
  page.innerHTML = `
    <div class="section">
      <div class="container">
        <span class="section-tag">Our Team</span>
        <h2 class="section-title">Meet Our Faculty</h2>
        <p class="section-sub">Experienced, qualified and passionate educators dedicated to your success.</p>
        <div class="grid-${CONFIG.faculty.length <= 3 ? '3' : '4'}" id="faculty-grid"></div>
      </div>
    </div>
  `;

  const grid = document.getElementById('faculty-grid');
  CONFIG.faculty.forEach(f => {
    const card = document.createElement('div');
    card.className = 'card';
    const photo = avatarEl(f.photo, f.name);
    card.appendChild(photo);
    card.innerHTML += `
      <div class="faculty-name">${f.name}</div>
      <div class="faculty-subject">${f.subject}</div>
      <div class="faculty-qual">${f.qualification}</div>
      <div class="faculty-exp">📅 ${f.experience} experience</div>
    `;
    grid.appendChild(card);
  });
}

// ── RESULTS PAGE ─────────────────────────────────────────────

function buildResults() {
  const page = document.getElementById('page-results');
  page.innerHTML = `
    <div class="section">
      <div class="container">
        <span class="section-tag">Our Pride</span>
        <h2 class="section-title">Our Toppers</h2>
        <p class="section-sub">Every topper is a testament to the dedication of our students and faculty.</p>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:16px;margin-top:40px" id="toppers-grid"></div>
      </div>
    </div>
    <div class="section section-alt">
      <div class="container" style="text-align:center">
        <span class="section-tag">Our Track Record</span>
        <h2 class="section-title">Results at a Glance</h2>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin-top:40px">
          ${CONFIG.stats.map(s => `
            <div class="card" style="text-align:center">
              <div style="font-family:'Playfair Display',serif;font-size:2.2rem;font-weight:800;color:var(--accent)">${s.number}</div>
              <div style="font-size:13px;color:#5a6a8a;font-weight:600">${s.label}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;

  const grid = document.getElementById('toppers-grid');
  CONFIG.toppers.forEach(t => {
    const card = document.createElement('div');
    card.className = 'topper-card';
    const av = document.createElement('div');
    av.className = 'topper-avatar';
    av.textContent = initials(t.name);
    if (t.photo) av.innerHTML = `<img src="${t.photo}" alt="${t.name}">`;
    card.appendChild(av);
    card.innerHTML += `
      <div>
        <div class="topper-name">${t.name}</div>
        <div class="topper-marks">${t.marks}</div>
        <div class="topper-info">${t.exam} · ${t.year}</div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ── GALLERY PAGE ─────────────────────────────────────────────

function buildGallery() {
  const page = document.getElementById('page-gallery');
  page.innerHTML = `
    <div class="section">
      <div class="container">
        <span class="section-tag">Our Campus</span>
        <h2 class="section-title">Gallery</h2>
        <p class="section-sub">A glimpse into our classrooms, events and student activities.</p>
        <div class="gallery-grid" id="gallery-grid"></div>
      </div>
    </div>
  `;

  const grid = document.getElementById('gallery-grid');
  CONFIG.gallery.forEach(g => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    if (g.url) {
      item.innerHTML = `
        <img src="${g.url}" alt="${g.caption}">
        <div class="gallery-caption">${g.caption}</div>
      `;
    } else {
      item.innerHTML = `
        <div class="gallery-placeholder">
          <span class="icon">🖼️</span>
          <span>${g.caption}</span>
        </div>
      `;
    }
    grid.appendChild(item);
  });
}

// ── CONTACT PAGE ─────────────────────────────────────────────

function buildContact() {
  const inst = CONFIG.institute;
  const page = document.getElementById('page-contact');
  page.innerHTML = `
    <div class="section">
      <div class="container">
        <span class="section-tag">Find Us</span>
        <h2 class="section-title">Contact Us</h2>
        <p class="section-sub">We're here to answer your questions. Reach out anytime.</p>
        <div class="contact-grid">
          <div class="contact-info">
            <div class="contact-item">
              <div class="contact-icon">📍</div>
              <div>
                <div class="contact-label">Address</div>
                <div class="contact-value">${inst.address}</div>
              </div>
            </div>
            <div class="contact-item">
              <div class="contact-icon">📞</div>
              <div>
                <div class="contact-label">Phone</div>
                <div class="contact-value"><a href="tel:${inst.phone}" style="color:inherit;text-decoration:none">${inst.phone}</a></div>
              </div>
            </div>
            <div class="contact-item">
              <div class="contact-icon">💬</div>
              <div>
                <div class="contact-label">WhatsApp</div>
                <div class="contact-value"><a href="${waLink('Hello, I have a query')}" target="_blank" style="color:var(--accent);font-weight:700">Chat with us →</a></div>
              </div>
            </div>
            <div class="contact-item">
              <div class="contact-icon">✉️</div>
              <div>
                <div class="contact-label">Email</div>
                <div class="contact-value"><a href="mailto:${inst.email}" style="color:inherit;text-decoration:none">${inst.email}</a></div>
              </div>
            </div>
            <div id="contact-form-area"></div>
          </div>
          <div>
            <div class="map-container">
              <iframe src="${inst.mapEmbed}" allowfullscreen loading="lazy"></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  buildAdmissionForm('contact-form-area');
}

// ── ADMISSION FORM (reusable) ─────────────────────────────────

function buildAdmissionForm(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = `
    <div class="admission-form">
      <div class="form-title">📋 Admission Enquiry</div>
      <div class="form-row">
        <div class="form-group">
          <label>Student Name *</label>
          <input type="text" id="${containerId}-name" placeholder="Full name">
        </div>
        <div class="form-group">
          <label>Parent's Phone *</label>
          <input type="tel" id="${containerId}-phone" placeholder="WhatsApp number">
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Class / Standard *</label>
          <select id="${containerId}-class">
            <option value="">Select class</option>
            ${CONFIG.courses.map(c => `<option>${c.title}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label>City / Area</label>
          <input type="text" id="${containerId}-city" placeholder="Your area">
        </div>
      </div>
      <div class="form-group">
        <label>Any questions or message?</label>
        <textarea id="${containerId}-msg" rows="3" placeholder="Type your question here..."></textarea>
      </div>
      <button class="form-submit" onclick="submitForm('${containerId}')">Send on WhatsApp 📲</button>
    </div>
  `;
}

function submitForm(prefix) {
  const name  = document.getElementById(prefix + '-name')?.value  || '';
  const phone = document.getElementById(prefix + '-phone')?.value || '';
  const cls   = document.getElementById(prefix + '-class')?.value || '';
  const city  = document.getElementById(prefix + '-city')?.value  || '';
  const msg   = document.getElementById(prefix + '-msg')?.value   || '';

  if (!name || !phone) {
    alert('Please fill in student name and phone number.');
    return;
  }

  const text = `Hello ${CONFIG.institute.name}!

I want to enquire about admission:
👤 Student Name: ${name}
📞 Phone: ${phone}
📚 Course: ${cls}
📍 City: ${city}
💬 Message: ${msg || 'No additional message'}

Please share admission details.`;

  window.open(`https://wa.me/${CONFIG.institute.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
}

// ── FOOTER ───────────────────────────────────────────────────

function buildFooter() {
  const f = document.getElementById('site-footer');
  const inst = CONFIG.institute;
  f.innerHTML = `
    <div style="margin-bottom:8px">
      <strong>${inst.name}</strong> · ${inst.address}
    </div>
    <div style="margin-bottom:8px">
      📞 ${inst.phone} · ✉️ ${inst.email}
    </div>
    <div style="font-size:12px;opacity:.5">
      © ${new Date().getFullYear()} ${inst.name}. All rights reserved.
    </div>
  `;
}

// ── WHATSAPP FLOAT ────────────────────────────────────────────

function buildWhatsAppFloat() {
  const a = document.createElement('a');
  a.className = 'wa-float';
  a.href = waLink('Hello, I want to know more about ' + CONFIG.institute.name);
  a.target = '_blank';
  a.title = 'Chat on WhatsApp';
  a.innerHTML = `<svg viewBox="0 0 32 32" width="28" height="28" fill="white"><path d="M16 2C8.28 2 2 8.28 2 16c0 2.46.66 4.77 1.8 6.77L2 30l7.45-1.77A13.94 13.94 0 0016 30c7.72 0 14-6.28 14-14S23.72 2 16 2zm7.2 19.6c-.3.84-1.75 1.6-2.43 1.66-.62.06-1.22.28-4.1-.86-3.47-1.38-5.7-4.93-5.87-5.16-.17-.22-1.37-1.82-1.37-3.47s.87-2.46 1.18-2.8c.3-.33.66-.42.88-.42l.63.01c.2 0 .47-.08.73.56.27.65.93 2.26.1 2.43-.83.17-1.03.28-1.36.44-.2.1-.37.45-.37.45s1.3 3.28 4.46 4.4c.36.13.87.2.87.2s.18-.2.34-.42c.16-.22.66-.84.91-.84.25 0 1.67.8 1.9.95.23.16.38.23.43.36.05.13.05.75-.25 1.6z"/></svg>`;
  document.body.appendChild(a);
}
