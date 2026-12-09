# Happy Clock

A digital clock with three cascading digit columns for hours, minutes, and seconds

## Tech Stack

![Python](https://img.shields.io/badge/Python-3.11+-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-3.0-000000?style=for-the-badge&logo=flask&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Bootstrap 5](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![Bootstrap Icons](https://img.shields.io/badge/Bootstrap_Icons-1.11-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)

## Screenshots

| Light Theme | Dark Theme |
|:---:|:---:|
| ![HappyClock Light Theme](frontend/assets/Screenshot_Light_Theme.png) | ![HappyClock Dark Theme](frontend/assets/Screenshot_Dark_Theme.png) |

## Features

- Three-column cascading display for hours, minutes, and seconds
- Light theme (default) and dark theme
- 24-hour and 12-hour time formats
- Adjustable animation speed and fullscreen mode
- Flask API backend with local time fallback

## Setup

1. Move into the `backend` folder:

```bash
cd backend
```

2. Create and activate a virtual environment:

```bash
python -m venv venv
source venv/Scripts/activate
```

3. Install backend dependencies:

```bash
pip install -r requirements.txt
```

4. Run the server:

```bash
python app.py
```

5. Open `http://localhost:5000` in your browser

## API Endpoints

- `GET /api/time` - Current server time and date
- `GET /api/themes` - Available light and dark themes
- `GET /api/theme/<name>` - Colors for a specific theme
- `GET /api/version` - App version and description

## Keyboard Shortcuts

- `T` - Toggle light and dark theme
- `F` - Toggle fullscreen
- `R` - Refresh time
- `Space` - Toggle animations
