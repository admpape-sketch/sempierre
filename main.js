/* =========================================================
   Sem PIERRE — Script principal partagé (menu, formulaires, langue)
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Menu mobile
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('mobile-menu-active');
      mobileMenu.classList.toggle('hidden', !isOpen);
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // 2. Notification toast réutilisable
  const showToast = (message) => {
    let toast = document.getElementById('site-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'site-toast';
      toast.className = 'toast-msg';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 3500);
  };

  // 3. Gestion des formulaires (inscription & contact)
  document.querySelectorAll('form[data-demo-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = form.getAttribute('data-success') || 'Merci, votre demande a été enregistrée.';
      showToast(msg);
      form.reset();
    });
  });

  // 4. Sélecteur de langue (FR / HT / EN) - base prête pour traduction
  const langButtons = document.querySelectorAll('[data-lang]');
  const savedLang = localStorage.getItem('sem_lang') || 'fr';

  const applyLang = (lang) => {
    localStorage.setItem('sem_lang', lang);
    document.documentElement.lang = lang;
    langButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
  };

  if (langButtons.length > 0) {
    applyLang(savedLang);
    langButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLang(btn.dataset.lang);
        showToast(`Langue : ${btn.dataset.lang.toUpperCase()}`);
      });
    });
  }

  // 5. Année dynamique dans le footer
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
});
