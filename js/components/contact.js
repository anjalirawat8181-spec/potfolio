Components.contact = () => `
<section id="contact">
  <div class="wrap">
    <p class="eyebrow rv">06 / Let's Connect</p>
    <h2 class="sec-title rv">Think I'd be a <em>good fit?</em></h2>
    <p class="now rv">Actively interviewing for Summer 2027 SWE internships — let's talk before the window closes.</p>
    <p class="sub rv">Open to SDE, analyst, product and strategy internships. Say hello and let's talk.</p>
    <div class="contact-grid">
      <div class="contact-left">
    <div class="cta-row rv">
      <a class="btn" href="Anjali_Rawat_Resume.pdf" download="Anjali_Rawat_Resume.pdf">Download resume ↓</a>
      <a class="btn ghost" href="https://www.linkedin.com/in/anjali-r2/" target="_blank" rel="noopener">LinkedIn ↗</a>
      <a class="btn ghost" href="mailto:anjali.rawat8181@gmail.com">Email me ↗</a>
      <a class="btn ghost" href="https://github.com/anjalirawat8181-spec" target="_blank" rel="noopener">GitHub ↗</a>
    </div>
    <div class="info rv">
      <div><b>Based in</b><span>Mumbai, India</span></div>
      <div><b>Email</b><span>anjali.rawat8181@gmail.com</span></div>
    </div>
      </div>
    <div class="cform-wrap rv">
      <form id="contact-form" class="cform" method="POST" action="https://formspree.io/f/xnpvvpgy" novalidate>
        <input type="hidden" name="_subject" value="New message from portfolio site">
        <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true" style="display:none">
        <label class="cf-field"><b>Name</b><input type="text" name="name" autocomplete="name" required></label>
        <label class="cf-field"><b>Email</b><input type="email" name="email" autocomplete="email" required></label>
        <label class="cf-field"><b>Message</b><textarea name="message" rows="5" required></textarea></label>
        <p class="cf-error" role="alert" aria-live="polite"></p>
        <button class="btn cf-submit" type="submit">Send it →</button>
      </form>
      <div class="cf-done" role="status" hidden>Got it — I'll reply soon.</div>
    </div>
    </div>
    <p class="closer">© 2026 Anjali Rawat · Mumbai · Built, measured, explained.</p>
  </div>
</section>`;

document.addEventListener('submit', async (e) => {
  const form = e.target;
  if (form.id !== 'contact-form') return;
  e.preventDefault();
  const err = form.querySelector('.cf-error');
  const btn = form.querySelector('.cf-submit');
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  form.querySelectorAll('.bad').forEach(el => el.classList.remove('bad'));
  const fail = (field, msg) => { field.classList.add('bad'); field.focus(); err.textContent = msg; };
  if (!name) return fail(form.elements.name, 'Please enter your name.');
  if (!email) return fail(form.elements.email, 'Please enter your email.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(form.elements.email, 'That email doesn\'t look right.');
  if (!message) return fail(form.elements.message, 'Please write a message.');
  err.textContent = '';
  btn.disabled = true;
  btn.textContent = 'Sending…';
  try {
    const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error();
    form.hidden = true;
    form.parentElement.querySelector('.cf-done').hidden = false;
  } catch {
    err.textContent = 'Something went wrong. Please try again or use the email link above.';
    btn.disabled = false;
    btn.textContent = 'Send it →';
  }
});
