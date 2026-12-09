import { DEFAULT_THEME, THEME_LABELS, VALID_THEMES } from './config.js';

const STORAGE_KEY = 'clock_theme';

export function getSavedTheme() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved && VALID_THEMES.includes(saved)) {
            return saved;
        }
    } catch {
        // ignore storage access errors in restricted browsers
    }
    return DEFAULT_THEME;
}

export function applyTheme(themeName) {
    const validTheme = VALID_THEMES.includes(themeName) ? themeName : DEFAULT_THEME;

    document.documentElement.setAttribute('data-bs-theme', validTheme);
    document.body.classList.remove('theme-light', 'theme-dark');
    document.body.classList.add(`theme-${validTheme}`);

    try {
        localStorage.setItem(STORAGE_KEY, validTheme);
    } catch {
        // ignore storage access errors
    }

    syncThemeUI(validTheme);
    return validTheme;
}

export function syncThemeUI(activeTheme) {
    const label = THEME_LABELS[activeTheme] || THEME_LABELS[DEFAULT_THEME];

    const modalTheme = document.getElementById('modal-theme');
    if (modalTheme) {
        modalTheme.textContent = label;
    }

    const currentThemeName = document.getElementById('current-theme-name');
    if (currentThemeName) {
        currentThemeName.textContent = label;
    }

    const toggleIcon = document.getElementById('themeToggleIcon');
    if (toggleIcon) {
        toggleIcon.className = activeTheme === 'dark' ? 'bi bi-sun' : 'bi bi-moon';
    }

    document.querySelectorAll('.theme-btn-modal').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.theme === activeTheme);
    });
}
