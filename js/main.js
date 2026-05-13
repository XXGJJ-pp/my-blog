

const App = (() => {
  

  function initMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    const menuBtn = document.getElementById('mobile-menu-btn');

    if (!sidebar || !overlay || !menuBtn) return;

    function openSidebar() {
      sidebar.classList.add('mobile-open');
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeSidebar() {
      sidebar.classList.remove('mobile-open');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }

    menuBtn.addEventListener('click', openSidebar);
    overlay.addEventListener('click', closeSidebar);

    
    sidebar.querySelectorAll('.sidebar-nav a').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
          closeSidebar();
        }
      });
    });
  }

  

  function initScrollSpy() {
    const sections = document.querySelectorAll('.content-section[id]');
    const navLinks = document.querySelectorAll('.sidebar-nav a[data-section]');

    if (!sections.length || !navLinks.length) return;

    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('data-section') === id);
            });
          }
        });
      },
      {
        rootMargin: '-20% 0px -70% 0px', 
        threshold: 0
      }
    );

    sections.forEach((section) => observer.observe(section));
  }

  

  function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    let scrollTimeout;
    window.addEventListener('scroll', () => {
      
      if (scrollTimeout) return;
      scrollTimeout = requestAnimationFrame(() => {
        const shouldShow = window.scrollY > 400;
        btn.classList.toggle('visible', shouldShow);
        scrollTimeout = null;
      });
    });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  

  function initFadeIn() {
    const fadeEls = document.querySelectorAll('.fade-in');

    if (!fadeEls.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); 
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -30px 0px' }
    );

    fadeEls.forEach((el) => observer.observe(el));
  }

  

  function initCodeCopy() {
    
    document.querySelectorAll('.code-block-wrapper pre code').forEach((codeEl) => {
      const wrapper = codeEl.closest('.code-block-wrapper');
      if (!wrapper) return;

      const copyBtn = wrapper.querySelector('.copy-btn');
      if (!copyBtn) return;

      copyBtn.addEventListener('click', () => {
        const text = codeEl.textContent || '';
        navigator.clipboard.writeText(text).then(() => {
          const originalHTML = copyBtn.innerHTML;
          copyBtn.innerHTML = '<i class="fas fa-check"></i> 已复制';
          copyBtn.style.color = '#4ade80';
          setTimeout(() => {
            copyBtn.innerHTML = originalHTML;
            copyBtn.style.color = '';
          }, 2000);
        }).catch(() => {
          
          const textarea = document.createElement('textarea');
          textarea.value = text;
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();
          try { document.execCommand('copy'); } catch (e) {  }
          document.body.removeChild(textarea);
        });
      });
    });
  }

  

  function initCodeHighlight() {
    
    if (typeof hljs !== 'undefined') {
      document.querySelectorAll('.code-block-wrapper pre code').forEach((block) => {
        hljs.highlightElement(block);
      });
    }
  }

  

  function initCardGlow() {
    document.querySelectorAll('.blog-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mouse-x', x + '%');
        card.style.setProperty('--mouse-y', y + '%');
      });
    });
  }

  function initFAQ() {
    document.querySelectorAll('.faq-question').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.parentElement;
        item.classList.toggle('open');
      });
    });
  }

  function initCountUp() {
    const nums = document.querySelectorAll('.stat-number[data-count]');
    if (!nums.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-count'));
          const duration = 2000;
          const start = performance.now();

          function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(target * eased);
            if (progress < 1) {
              requestAnimationFrame(update);
            } else {
              el.textContent = target;
            }
          }

          requestAnimationFrame(update);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    nums.forEach(n => observer.observe(n));
  }

  function init() {
    initMobileSidebar();
    initScrollSpy();
    initBackToTop();
    initFadeIn();
    initCodeHighlight();
    initCodeCopy();
    initCardGlow();
    initFAQ();
    initCountUp();
  }

  return { init };
})();

document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
