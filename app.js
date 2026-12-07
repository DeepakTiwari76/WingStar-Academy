const pages = [
  ['/', 'Home', 'index.html'],
  ['/about', 'About Us', 'about.html'],
  ['/courses', 'Courses', 'courses.html'],
  ['/admission', 'Admission', 'admission.html'],
  ['/franchise', 'Franchise With Us', 'franchise.html'],
  ['/contact', 'Contact Us', 'contact.html'],
];

const current = document.body.dataset.page || 'home';

const navLinks = pages
  .map(([url, label, file]) => {
    const isActive = label.toLowerCase().replaceAll(' ', '-') === current ? 'active' : '';
    return `<a href="${file}" class="${isActive}">${label}</a>`;
  })
  .join('');

const header = `
  <div class="topbar">
    <div class="container topbar-inner">
      <div class="topbar-contact">
        <a href="tel:+91 9355435695" class="contact-item">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.07 21 3 13.93 3 5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z"/>
          </svg>
          <span>9355435695</span>
        </a>
        <a href="mailto:info.wingstaracademy@gmail.com" class="contact-item">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
          </svg>
          <span>info.wingstaracademy@gmail.com</span>
        </a>
      </div>

      <div class="topbar-social">
        <a href="https://wa.me/919355435695" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" class="social-circle">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.51.08-1.16.11-1.87-.12-.43-.14-.99-.33-1.7-.64-3-1.3-4.96-4.33-5.11-4.53-.15-.2-1.22-1.62-1.22-3.09 0-1.47.77-2.19 1.04-2.49.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.83 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.31.39-.45.53-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.65-.07.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.08.12.08.72-.16 1.4z"/>
          </svg>
        </a>
      </div>
    </div>
</div>

  <header class="header">
  <div class="container">
    <nav class="nav">
      <a class="brand" href="index.html">
        <img src="images/logo.png" alt="WingStar Academy Logo" class="brand-logo">
      </a>
      <button class="menu-toggle" aria-label="Open menu" aria-controls="mobileNav" aria-expanded="false">☰</button>
      <div class="nav-backdrop" aria-hidden="true"></div>
      <div class="nav-links" id="mobileNav">${navLinks}</div>
      <button class="btn btn-primary btn-small open-modal">Enquire Now</button>
    </nav>
    <div class="affiliate-strip">
      <strong>Affiliations </strong>
      <span>MCA</span>
      <span>NCT</span>
      <span>IICA</span>
    </div>
  </div>
</header>
`;

const footer = `
  <footer class="footer">
  <div class="container">
    <div class="footer-grid">
      <div>
        <a class="brand" href="index.html">
          <img src="images/logo.png" alt="WingStar Academy Logo" class="brand-logo footer-logo">
        </a>
        <p>Practical training for careers in aviation, cabin crew, airport operations, hospitality, travel and tourism.</p>
      </div>
      <div>
        <h3>Useful Links</h3>
        <ul>
          <li><a href="about.html">About Us</a></li>
          <li><a href="admission.html">Admission</a></li>
          <li><a href="franchise.html">Franchise With Us</a></li>
          <li><a href="courses.html">Courses</a></li>
          <li><a href="gallery.html">Gallery</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </div>
      <div>
        <h3>Mathura, Uttar Pradesh</h3>
        <p>NH 2, Krishna Nagar<br>Mathura, Uttar Pradesh — 281004</p>
        <p>☎ [9355435695]<br>✉ info.wingstaracademy@gmail.com</p>
      </div>
    </div>
    <div class="footer-bottom">© 2020 WingStar Academy. All Rights Reserved.</div>
  </div>
</footer>

  <div class="floating-actions">
    <button class="open-modal">Courses Enquiry Now</button>
    <a href="mailto:info.wingstaracademy@gmail.com">✉ Chat</a>
    <a href="tel:+91 9355435695">☎ Call Us</a>
  </div>
`;

const modal = `
  <div class="modal-overlay" id="enquiryModal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
    <div class="modal">
      <button class="modal-close" aria-label="Close enquiry form">×</button>
      <h2 id="modalTitle">Enquire Now</h2>
      <p>Take the first step toward your dream career.</p>
      <form id="enquiryForm" novalidate>
        <div class="form-grid">
          <label>Full Name
            <input name="name" required placeholder="Enter your name">
          </label>
          <label>Phone Number
            <input name="phone" required pattern="[0-9]{10}" placeholder="10-digit mobile number">
          </label>
          <label>Email
            <input name="email" type="email" placeholder="Email address">
          </label>
          <label>Course
            <select name="course">
              <option>Aviation</option>
              <option>Air Hostess / Cabin Crew</option>
              <option>Airport Operations</option>
              <option>Airfare & Ticketing</option>
              <option>Airport Retail</option>
              <option>Cargo & Logistics</option>
              <option>Duty Free Services</option>
              <option>Ground Staff</option>
              <option>Hospitality</option>
              <option>Inflight Services</option>
              <option>Travel & Tourism</option>
            </select>
          </label>
          <label class="full">Address
            <input name="address" required placeholder="Enter your city / full address">
          </label>
          <label class="full">Message
            <textarea name="message" placeholder="How can we help?"></textarea>
          </label>
          <button class="btn btn-primary full" type="submit">Submit Enquiry</button>
        </div>
        <div class="form-message">Thank you! Your enquiry has been submitted successfully.</div>
      </form>
    </div>
  </div>
`;

document.body.insertAdjacentHTML('afterbegin', header);
document.body.insertAdjacentHTML('beforeend', footer + modal);

// Mobile menu drawer
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
const navBackdrop = document.querySelector('.nav-backdrop');

function closeMobileMenu() {
  nav?.classList.remove('open');
  navBackdrop?.classList.remove('open');
  menu?.classList.remove('open');
  menu?.setAttribute('aria-expanded', 'false');
  menu?.setAttribute('aria-label', 'Open menu');
  if (menu) menu.textContent = '☰';
  if (window.innerWidth <= 820) document.body.style.overflow = '';
}

function openMobileMenu() {
  nav?.classList.add('open');
  navBackdrop?.classList.add('open');
  menu?.classList.add('open');
  menu?.setAttribute('aria-expanded', 'true');
  menu?.setAttribute('aria-label', 'Close menu');
  if (menu) menu.textContent = '×';
  document.body.style.overflow = 'hidden';
}

menu?.addEventListener('click', () => {
  if (nav?.classList.contains('open')) closeMobileMenu();
  else openMobileMenu();
});

navBackdrop?.addEventListener('click', closeMobileMenu);
nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMobileMenu));

window.addEventListener('resize', () => {
  if (window.innerWidth > 820) closeMobileMenu();
});

// Enquiry modal controls
const overlay = document.getElementById('enquiryModal');
const courseSelects = document.querySelectorAll('[data-course]');

function openModal(course = '') {
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  const select = overlay.querySelector('select[name="course"]');
  if (course && [...select.options].some((o) => o.text === course)) {
    select.value = course;
  }
}

function closeModal() {
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

document.querySelectorAll('.open-modal').forEach((btn) => {
  btn.addEventListener('click', () => openModal());
});

courseSelects.forEach((btn) => {
  btn.addEventListener('click', () => openModal(btn.dataset.course));
});

document.querySelector('.modal-close')?.addEventListener('click', closeModal);

overlay?.addEventListener('click', (e) => {
  if (e.target === overlay) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    closeMobileMenu();
  }
});

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwJxxcGTiKbQz5xCzIa9zUP1sQZqc88Cd1RJ_yRNjwDGRDZVvDSlNAy5xpwtSQWNju9yA/exec'; // Yahan apna wahi Web App URL rakhein

function setupGoogleSheetForm(formId, isModal = false) {
  const form = document.getElementById(formId);
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const msg = form.querySelector('.form-message');
    const originalBtnText = submitBtn.textContent;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting...';

    try {
      const formData = new FormData(form);
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: formData
      });

      if (msg) {
        msg.textContent = 'Thank you! Your enquiry has been submitted successfully.';
        msg.style.display = 'block';
      }
      form.reset();

      if (isModal) {
        setTimeout(() => {
          if (msg) msg.style.display = 'none';
          closeModal();
        }, 1800);
      } else {
        setTimeout(() => {
          if (msg) msg.style.display = 'none';
        }, 4000);
      }
    } catch (error) {
      if (msg) {
        msg.textContent = 'Something went wrong. Please try again.';
        msg.style.display = 'block';
      }
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
    }
  });
}

// Dono forms ko connect karein
setupGoogleSheetForm('enquiryForm', true);
setupGoogleSheetForm('contactPageForm', false);

// Intersection reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// Counter animation
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = +el.dataset.target;
      const suffix = el.dataset.suffix || '';
      const prefix = el.dataset.prefix || '';
      const duration = 1400;
      const start = performance.now();

      function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        const raw = target * (1 - Math.pow(1 - p, 3));
        const value = Number.isInteger(target) ? Math.floor(raw).toLocaleString() : raw.toFixed(2);
        el.textContent = prefix + value + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    }
  });
});

document.querySelectorAll('[data-counter]').forEach((el) => counterObserver.observe(el));

// Tabs
document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((t) => t.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.tab)?.classList.add('active');
  });
});

// Generic sliders by track and controls
document.querySelectorAll('[data-slider]').forEach((slider) => {
  let i = 0;
  const items = [...slider.querySelectorAll('[data-slide]')];
  const show = (n) => {
    i = (n + items.length) % items.length;
    items.forEach((item, idx) => {
      item.style.display = idx === i ? 'block' : 'none';
    });
  };
  show(0);
  slider.parentElement?.querySelectorAll('[data-prev]').forEach((btn) => {
    btn.onclick = () => show(i - 1);
  });
  slider.parentElement?.querySelectorAll('[data-next]').forEach((btn) => {
    btn.onclick = () => show(i + 1);
  });
});