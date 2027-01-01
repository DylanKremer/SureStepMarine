/* Keep customer intake inactive until the production route is verified and explicitly enabled. */
(() => {
  for (const form of document.querySelectorAll('form[data-intake]')) {
    const notice = form.querySelector('.intake-notice');
    const button = form.querySelector('button[type="submit"]');
    const businessDomain = ['surestepmarine.com','www.surestepmarine.com'].includes(location.hostname);
    const production = businessDomain || location.hostname === 'candid-froyo-e46c04.netlify.app';
    const live = businessDomain && location.protocol === 'https:' && form.dataset.enabled === 'true';
    const endpoint = form.dataset.provider === 'netlify' ? '/thanks.html' : 'https://formsubmit.co/surestepmarine@gmail.com';
    form.addEventListener('submit', event => {
      if (!live) {
        event.preventDefault();
        if (!production) {
          notice.textContent = 'Preview complete. No information or files were sent or saved.';
          notice.focus();
        }
        return;
      }
      if (form.dataset.provider !== 'netlify') form.action = endpoint;
    });
    if (live) {
      notice.hidden = true;
      form.inert = false;
      button.disabled = false;
    } else if (!production) {
      notice.textContent = 'Private preview. Use fictional information only. Nothing is sent or saved.';
      form.inert = false;
      button.disabled = false;
    } else {
      form.inert = false;
      form.classList.add('intake-unavailable');
      for (const field of form.elements) field.disabled = true;
    }
  }
})();