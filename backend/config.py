import os
from datetime import timedelta, timezone

APP_VERSION = 'v2.25.12.29.14.20'
DEFAULT_THEME = 'light'
TIMEZONE = timezone(timedelta(hours=2), 'SAST')

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
FRONTEND_DIR = os.path.abspath(os.path.join(BASE_DIR, '..', 'frontend'))

THEMES = {
    'light': {
        'primary': '#2563eb',
        'secondary': '#0284c7',
        'bg': '#f1f5f9',
        'panel': '#ffffff',
        'text': '#0f172a',
        'border': '#cbd5e1'
    },
    'dark': {
        'primary': '#38bdf8',
        'secondary': '#60a5fa',
        'bg': '#0f172a',
        'panel': '#1e293b',
        'text': '#f1f5f9',
        'border': '#334155'
    }
}
