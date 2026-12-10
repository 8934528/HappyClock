import os
import re
import time
from datetime import datetime
from flask import Blueprint, jsonify, send_from_directory

from config import APP_VERSION, FRONTEND_DIR, THEMES, TIMEZONE

api_bp = Blueprint('api', __name__)

THEME_NAME_PATTERN = re.compile(r'^[a-z0-9_-]{1,20}$')


@api_bp.route('/')
def serve_frontend():
    return send_from_directory(FRONTEND_DIR, 'index.html')


@api_bp.route('/<path:path>')
def serve_static(path):
    # prevent directory traversal outside frontend folder
    safe_path = os.path.abspath(os.path.join(FRONTEND_DIR, path))
    if not safe_path.startswith(FRONTEND_DIR + os.sep):
        return jsonify({'error': 'invalid file path'}), 400
    if not os.path.isfile(safe_path):
        return jsonify({'error': 'file not found'}), 404
    return send_from_directory(FRONTEND_DIR, path)


@api_bp.route('/api/time', methods=['GET'])
def get_current_time():
    now = datetime.now(TIMEZONE)
    return jsonify({
        'time24': now.strftime('%H:%M:%S'),
        'time12': now.strftime('%I:%M:%S %p'),
        'date': now.strftime('%A, %B %d, %Y'),
        'timestamp': time.time(),
        'hours': now.hour,
        'minutes': now.minute,
        'seconds': now.second,
        'version': APP_VERSION
    })


@api_bp.route('/api/themes', methods=['GET'])
def get_themes():
    return jsonify(THEMES)


@api_bp.route('/api/theme/<theme_name>', methods=['GET'])
def get_theme(theme_name):
    if not THEME_NAME_PATTERN.match(theme_name):
        return jsonify({'error': 'invalid theme name'}), 400
    theme = THEMES.get(theme_name)
    if theme is None:
        return jsonify({'error': 'theme not found'}), 404
    return jsonify(theme)


@api_bp.route('/api/version', methods=['GET'])
def get_version():
    return jsonify({
        'version': APP_VERSION,
        'description': 'three-column cascading digital clock'
    })
