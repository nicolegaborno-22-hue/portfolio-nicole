// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Basic contact form behavior (mailto fallback)
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(form);
    const name = f.get('name');
    const email = f.get('email');
    const subject = f.get('subject');
    const msg = f.get('message');

    if (!name || !email || !subject || !msg) {
      alert('Please fill in all fields.');
      return;
    }

    // Build the body with proper line breaks
    const body = `Name: ${name}\nEmail: ${email}\n\n${msg}`;
    const mailto = `mailto:nicole.gaborno-22@cpu.edu.ph?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Open in default mail client
    window.open(mailto);
  });
}

