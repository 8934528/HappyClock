import os
from flask import Flask, jsonify
from flask_cors import CORS

from config import APP_VERSION, FRONTEND_DIR
from routes import api_bp


def create_app():
    app = Flask(__name__, static_folder=FRONTEND_DIR)
    CORS(app)
    app.register_blueprint(api_bp)

    @app.errorhandler(400)
    def bad_request(_error):
        return jsonify({'error': 'bad request'}), 400

    @app.errorhandler(404)
    def not_found(_error):
        return jsonify({'error': 'resource not found'}), 404

    @app.errorhandler(500)
    def server_error(_error):
        return jsonify({'error': 'internal server error'}), 500

    return app


app = create_app()

if __name__ == '__main__':
    debug_mode = os.environ.get('FLASK_DEBUG', 'false').lower() == 'true'
    port = int(os.environ.get('PORT', 5000))
    print(f'Starting server {APP_VERSION} on port {port}')
    app.run(debug=debug_mode, port=port, host='0.0.0.0')
