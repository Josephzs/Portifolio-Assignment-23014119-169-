

document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('theme-toggle');
  const navbar = document.getElementById('navbar');
  const form = document.getElementById('contact-form');
  const hero = document.getElementById('home');

  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
  }


  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const isDark = document.body.classList.toggle('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');

      toggleBtn.animate(
        [
          { transform: 'rotate(-10deg)' },
          { transform: 'rotate(10deg)' },
          { transform: 'rotate(0deg)' }
        ],
        { duration: 300 }
      );
    });
  }


  if (navbar && hero) {
    window.addEventListener('scroll', () => {
      const current = window.scrollY;
      const heroHeight = hero.offsetHeight;
      navbar.style.transform =
        current > heroHeight - 60 ? 'translateY(-110%)' : 'translateY(0)';
    });
  }


  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const targetId = link.getAttribute('href');
      if (targetId && targetId.length > 1) {
        e.preventDefault();
        const target = document.querySelector(targetId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          target.setAttribute('tabindex', '-1');
          target.focus({ preventScroll: true });
        }
      }
    });
  });

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = form.querySelector('#name').value.trim();
      const email = form.querySelector('#email').value.trim();
      const message = form.querySelector('#message').value.trim();
      if (!name || !email || !message) {
        alert('Please fill all fields (UI only).');
        return;
      }
      alert(`Thanks ${name}! This is a UI-only form. Hook to backend to submit for real.`);
      form.reset();
    });
  }

  console.log('Portfolio v2 initialized — student-style.');
});
