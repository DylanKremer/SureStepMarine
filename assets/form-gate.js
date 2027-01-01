/* Keep customer intake inactive until the production route is verified and explicitly enabled. */
(() => {
  for (const form of document.querySelectorAll('form[data-intake]')) {
    const notice = form.querySelector('.intake-notice');
    const button = form.querySelector('button[type="submit"]');
    const businessDomain = ['surestepmarine.com','www.surestepmarine.com'].includes(location.hostname);
    const production = businessDomain || location.hostname === 'candid-froyo-e46c04.netlify.app';
    const qa=businessDomain&&location.protocol==='https:'&&form.id==='quoteForm'&&new URLSearchParams(location.search).get('qa')==='ssm-20270101-f31d98eb7c2a';
    const live = businessDomain && location.protocol === 'https:' && (form.dataset.enabled === 'true'||qa);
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
      if(qa){
        if(form.querySelector('#name').value!=='SSM TEST'||form.querySelector('#email').value.toLowerCase()!=='surestepmarine@gmail.com'){
          event.preventDefault();notice.textContent='Test mode only: use the SSM TEST name and business inbox.';notice.focus();return;
        }
        form.querySelector('#requestMode').value='SSM TEST — internal delivery verification';
      }
      form.action = endpoint;
    });
    if (live) {
      notice.hidden = !qa;
      if(qa)notice.textContent='Controlled quote form test: enter fictional information only. No customer quote is created.';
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