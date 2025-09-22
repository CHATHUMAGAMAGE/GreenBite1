/* scripts/contact.js */

/* ========== NAVBAR TOGGLE ========== */
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
if (hamburger) {
  hamburger.addEventListener('click', () => navLinks.classList.toggle('show'));
}

/* ========== FORM HANDLING & localStorage ========== */
const form = document.getElementById('feedback-form');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Use browser form validation first
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    // Basic email check
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    // Build feedback object and save as JSON array in localStorage
    const stored = JSON.parse(localStorage.getItem('feedbacks') || '[]');
    const entry = { name, email, message, date: new Date().toISOString() };
    stored.push(entry);
    localStorage.setItem('feedbacks', JSON.stringify(stored));

    // Show an in-page confirmation message (non-blocking)
    let conf = document.getElementById('feedback-confirmation');
    if (!conf) {
      conf = document.createElement('div');
      conf.id = 'feedback-confirmation';
      // simple inline styling so you see it immediately; you can move to CSS later
      conf.style.cssText = 'margin-top:1rem;padding:0.8rem;border-radius:8px;background:#02C39A;color:#fff;text-align:center;font-weight:600;';
      form.parentNode.insertBefore(conf, form.nextSibling);
    }
    conf.textContent = 'Thanks — your feedback has been received. We appreciate it!';

    // Reset form
    form.reset();

    // Remove confirmation after 4 seconds
    setTimeout(() => {
      conf && conf.remove();
    }, 4000);
  });
}

/* ========== FAQ ACCORDION (with your exact messages) ========== */
const faqAnswers = {
  'How can I join GreenBite Team?': "We don't have any vacancies currently. We will update as soon as we have vacancies. Until then, be ready to work with us!",
  'How can I donate to GreenBite?': "Kindly contact us at support@greenbite.lk or give us a call at +94 11 225 2250.",
  'How can I contact GreenBite?': "Please don't hesitate to reach out to us at support@greenbite.lk or give us a call at +94 11 225 2250. We're here to help!",
  'What services does GreenBite offer?': "GreenBite helps you live a healthier lifestyle with recipes, workouts, and mindfulness tools.",
  'How can I provide feedback or suggestions?': "We value your feedback! Please use the contact form on this page to share your thoughts and suggestions with us.",
};

document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const answerEl = btn.nextElementSibling;
    const questionText = btn.textContent.trim();
    const message = faqAnswers[questionText] || "Thanks for your question — we'll get back to you soon.";
    // toggle: if open, close; otherwise populate + show
    if (answerEl.style.display === 'block') {
      answerEl.style.display = 'none';
    } else {
      answerEl.textContent = message;
      answerEl.style.display = 'block';
    }
  });
});
