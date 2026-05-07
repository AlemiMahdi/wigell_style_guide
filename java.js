    function copyCode(btn) {
      const pre = btn.closest('.code-block').querySelector('pre code');
      navigator.clipboard.writeText(pre.textContent).then(() => {
        btn.textContent = 'Kopierad!';
        setTimeout(() => btn.textContent = 'Kopiera', 2000);
      });
    }

   
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          navLinks.forEach(l => l.classList.remove('active'));
          const match = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
          if (match) match.classList.add('active');
        }
      });
    }, { threshold: 0.3 });

    sections.forEach(s => observer.observe(s));

    
    const toggle = document.getElementById('navToggle');
    const sidebar = document.getElementById('sidebar');
    toggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
