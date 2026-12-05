// Validates, then opens the visitor's email app addressed to you (no backend needed).
const form = document.getElementById('contact-form'), msg = document.querySelector('.form__msg');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  const n = form.name.value.trim(), m = form.email.value.trim(), t = form.message.value.trim();
  if (!n || !/^\S+@\S+\.\S+$/.test(m) || t.length < 10) { msg.textContent = 'Enter your name, a valid email, and a message of at least 10 characters.'; return; }
  const body = encodeURIComponent(t + '\n\n- ' + n + ' (' + m + ')');
  location.href = 'mailto:' + form.dataset.to + '?subject=' + encodeURIComponent('Project enquiry from ' + n) + '&body=' + body;
  msg.textContent = 'Opening your email app. Thanks, ' + n.split(' ')[0] + '!';
});
