(() => {
  const form = document.querySelector('#contact-form');
  const status = document.querySelector('#form-status');
  if (!form) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const service = String(data.get('service') || 'Not specified').trim();
    const message = String(data.get('message') || '').trim();
    const text = `Hello SOUL STUDIO!%0A%0AName: ${encodeURIComponent(name)}%0AEmail: ${encodeURIComponent(email)}%0AService: ${encodeURIComponent(service)}%0A%0AMessage: ${encodeURIComponent(message)}`;
    status.textContent = 'Opening WhatsApp with your message. Review it and press Send in WhatsApp.';
    status.classList.add('show');
    window.open(`https://wa.me/94771835854?text=${text}`, '_blank', 'noopener,noreferrer');
  });
})();
