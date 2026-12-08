const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const themeValue = document.querySelector('.theme-toggle__value');
const themeColor = document.querySelector('meta[name="theme-color"]');

const STORAGE_KEY = 'theme';
const THEME_COLORS = { light: '#f2f3ef', dark: '#15171a' };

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

    if (themeColor) {
        themeColor.setAttribute('content', THEME_COLORS[theme] ?? THEME_COLORS.light);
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
