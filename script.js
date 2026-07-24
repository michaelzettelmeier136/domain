const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: .2 });
revealEls.forEach(el => io.observe(el));

const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = 'Wird gesendet …';
    status.className = 'form-status';
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });
      if (response.ok) {
        status.textContent = 'Danke, Ihre Nachricht wurde gesendet. Ich melde mich in Kürze.';
        status.classList.add('is-success');
        form.reset();
      } else {
        status.textContent = 'Senden fehlgeschlagen. Bitte versuchen Sie es erneut oder schreiben Sie mir direkt per E-Mail.';
        status.classList.add('is-error');
      }
    } catch (err) {
      status.textContent = 'Senden fehlgeschlagen. Bitte versuchen Sie es erneut oder schreiben Sie mir direkt per E-Mail.';
      status.classList.add('is-error');
    }
  });
}
