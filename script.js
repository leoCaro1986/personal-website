const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const themeValue = document.querySelector('.theme-toggle__value');
const contactForm = document.getElementById('contact-form');

const STORAGE_KEY = 'theme';

function applyTheme(theme, persist) {
    const isDark = theme === 'dark';

    root.dataset.theme = theme;

    if (persist) {
        localStorage.setItem(STORAGE_KEY, theme);
    }

    if (themeToggle) {
        themeToggle.setAttribute('aria-pressed', String(isDark));
    }

    if (themeValue) {
        themeValue.textContent = isDark ? 'Oscuro' : 'Claro';
    }
}

applyTheme(root.dataset.theme || 'light', false);

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
        const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (!document.startViewTransition || reduceMotion) {
            applyTheme(next, true);
            return;
        }

        document.startViewTransition(() => applyTheme(next, true));
    });
}

if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        // TODO(T3): deliver the message through Netlify Forms or a mail endpoint.
        event.preventDefault();
    });
}
