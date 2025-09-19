// theme toggle + persist
(function(){
  const root = document.documentElement;
  const btn = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');
  const stored = localStorage.getItem('site-theme');

  function setTheme(theme){
    if(theme === 'dark'){
      root.setAttribute('data-theme','dark');
      btn.setAttribute('aria-pressed','true');
      if(icon) icon.className = 'fa-solid fa-sun';
    } else {
      root.removeAttribute('data-theme');
      btn.setAttribute('aria-pressed','false');
      if(icon) icon.className = 'fa-solid fa-moon';
    }
    localStorage.setItem('site-theme', theme);
  }

  // init
  if(stored === 'dark') setTheme('dark');

  btn.addEventListener('click', () => {
    const now = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    setTheme(now);
  });

  // small helper: set current year in footer
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // basic client-side form handling (demo)
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      // basic validation (browser already does required)
      alert('Message sent (demo). Good job, keep improving your backend next!');
      form.reset();
    });
  }
})();
