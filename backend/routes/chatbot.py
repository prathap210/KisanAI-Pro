# routes/chatbot.py — Chatbot API endpoint

from flask import Blueprint, request, jsonify
from utils.chatbot_engine import get_chatbot_response

chatbot_bp = Blueprint("chatbot", __name__)


@chatbot_bp.route("/chatbot", methods=["POST"])
def chatbot():
    """
    POST /api/chatbot
    Input JSON: { message: "user text here" }
    Returns: { response: "bot reply", intent: "matched intent" }
    """
    try:
        data = request.get_json()
        if not data:
            return jsonify({"error": "No data provided"}), 400

        message = data.get("message", "").strip()
        if not message:
            return jsonify({"error": "Message cannot be empty"}), 400

        if len(message) > 500:
            return jsonify({"error": "Message too long. Please keep it under 500 characters."}), 400

        # Get chatbot response
        response = get_chatbot_response(message)

        return jsonify({
            "response": response,
            "status": "success",
        })

    except Exception as e:
        return jsonify({"error": f"Chatbot error: {str(e)}"}), 500
