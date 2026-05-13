

const ThemeManager = (() => {
  
  const STORAGE_KEY = 'blog-theme-preference';
  const DARK_CLASS = 'dark';
  const LIGHT = 'light';
  const DARK = 'dark';

  

  function getCurrentTheme() {
    
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === LIGHT || saved === DARK) {
      return saved;
    }
    
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return DARK;
    }
    return LIGHT;
  }

  
  function applyTheme(theme) {
    if (theme === DARK) {
      document.documentElement.classList.add(DARK_CLASS);
    } else {
      document.documentElement.classList.remove(DARK_CLASS);
    }
  }

  

  function toggleTheme() {
    const current = getCurrentTheme();
    const next = current === DARK ? LIGHT : DARK;
    localStorage.setItem(STORAGE_KEY, next);
    applyTheme(next);
    updateToggleButton(next);
    return next;
  }

  

  function updateToggleButton(theme) {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;

    const icon = btn.querySelector('i');
    const text = btn.querySelector('span');

    if (theme === DARK) {
      icon.className = 'fas fa-sun';
      text.textContent = '浅色模式';
    } else {
      icon.className = 'fas fa-moon';
      text.textContent = '深色模式';
    }
  }

  

  function init() {
    const theme = getCurrentTheme();
    applyTheme(theme);
    updateToggleButton(theme);

    
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.addEventListener('click', toggleTheme);
    }

    
    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) {
          const sysTheme = e.matches ? DARK : LIGHT;
          applyTheme(sysTheme);
          updateToggleButton(sysTheme);
        }
      });
    }
  }

  
  return {
    init,
    toggle: toggleTheme,
    get: getCurrentTheme,
    set: (theme) => {
      localStorage.setItem(STORAGE_KEY, theme);
      applyTheme(theme);
      updateToggleButton(theme);
    }
  };
})();

document.addEventListener('DOMContentLoaded', () => {
  ThemeManager.init();
});
