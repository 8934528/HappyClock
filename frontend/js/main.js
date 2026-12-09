import { DEFAULT_SETTINGS } from './config.js';
import { applyTheme, getSavedTheme } from './themes.js';
import { ClockDisplay } from './clock.js';
import { setupUI } from './ui.js';

document.addEventListener('DOMContentLoaded', () => {
    const state = {
        ...DEFAULT_SETTINGS,
        theme: getSavedTheme()
    };

    state.theme = applyTheme(state.theme);

    const clock = new ClockDisplay();
    setupUI(clock, state);
    clock.start();
});
