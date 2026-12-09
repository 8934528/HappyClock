import { DEFAULT_SETTINGS } from './config.js';
import { applyTheme } from './themes.js';

export function setupUI(clock, state) {
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const animationToggle = document.getElementById('animationToggle');
    const speedControl = document.getElementById('speedControl');
    const refreshBtn = document.getElementById('refreshBtn');
    const fullscreenBtn = document.getElementById('fullscreenBtn');

    function updateAnimationSpeed() {
        const clamped = Math.min(10, Math.max(1, Number(state.animationSpeed) || DEFAULT_SETTINGS.animationSpeed));
        state.animationSpeed = clamped;
        const duration = state.animationsEnabled ? `${(1.2 - clamped * 0.1).toFixed(2)}s` : '0s';
        document.documentElement.style.setProperty('--animation-speed', duration);
    }

    function toggleTheme() {
        const nextTheme = state.theme === 'light' ? 'dark' : 'light';
        state.theme = applyTheme(nextTheme);
    }

    function toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(() => {
                // fullscreen may be blocked by browser policy
            });
        } else if (document.exitFullscreen) {
            document.exitFullscreen().catch(() => {});
        }
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', toggleTheme);
    }

    document.querySelectorAll('.theme-btn-modal').forEach((btn) => {
        btn.addEventListener('click', () => {
            state.theme = applyTheme(btn.dataset.theme);
        });
    });

    document.querySelectorAll('input[name="timeFormat"]').forEach((radio) => {
        radio.addEventListener('change', (e) => {
            const format = e.target.id === 'format12h' ? '12h' : '24h';
            clock.setTimeFormat(format);
        });
    });

    if (animationToggle) {
        animationToggle.addEventListener('change', (e) => {
            state.animationsEnabled = e.target.checked;
            updateAnimationSpeed();
        });
    }

    if (speedControl) {
        speedControl.addEventListener('input', (e) => {
            state.animationSpeed = Number(e.target.value);
            updateAnimationSpeed();
        });
    }

    if (refreshBtn) {
        refreshBtn.addEventListener('click', () => clock.refresh());
    }

    if (fullscreenBtn) {
        fullscreenBtn.addEventListener('click', toggleFullscreen);
    }

    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey || e.altKey) {
            return;
        }
        const tag = e.target.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA') {
            return;
        }

        switch (e.key.toLowerCase()) {
            case 't':
                toggleTheme();
                break;
            case 'f':
                toggleFullscreen();
                break;
            case 'r':
                clock.refresh();
                break;
            case ' ':
                e.preventDefault();
                state.animationsEnabled = !state.animationsEnabled;
                if (animationToggle) {
                    animationToggle.checked = state.animationsEnabled;
                }
                updateAnimationSpeed();
                break;
        }
    });

    updateAnimationSpeed();
}
