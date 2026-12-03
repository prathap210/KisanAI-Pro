# app.py — KisanAI Flask Application Entry Point
# This is the main file that starts the Flask backend server.

from flask import Flask
from flask_cors import CORS
from config import Config

# Import route blueprints
from routes.crop import crop_bp
from routes.yield_route import yield_bp
from routes.profit import profit_bp
from routes.disease import disease_bp
from routes.chatbot import chatbot_bp


def create_app():
    """App factory function — creates and configures the Flask app."""
    app = Flask(__name__)
    app.config.from_object(Config)

    # Enable Cross-Origin Resource Sharing so React frontend can call this API
    CORS(app, origins=Config.CORS_ORIGINS)

    # Register all route blueprints with URL prefix /api
    app.register_blueprint(crop_bp, url_prefix="/api")
    app.register_blueprint(yield_bp, url_prefix="/api")
    app.register_blueprint(profit_bp, url_prefix="/api")
    app.register_blueprint(disease_bp, url_prefix="/api")
    app.register_blueprint(chatbot_bp, url_prefix="/api")

    @app.route("/")
    def health():
        return {"status": "KisanAI backend is running!", "version": "1.0.0"}

    return app


if __name__ == "__main__":
    app = create_app()
    app.run(debug=True, host="0.0.0.0", port=5000)
