# routes/yield_route.py — Yield Prediction API endpoint

from flask import Blueprint, request, jsonify
from utils.model_loader import yield_model, predict_yield_stub

yield_bp = Blueprint("yield", __name__)


@yield_bp.route("/predict_yield", methods=["POST"])
def predict_yield():
    """
    POST /api/predict_yield
    Input JSON: { crop, area, temperature, humidity, rainfall, ph }
    Returns: { yield_kg, yield_per_hectare, grade }
    """
    try:
        data = request.get_json()
        if not data:
            return jsonify({"error": "No data provided"}), 400

        crop = data.get("crop", "")
        area = float(data.get("area", 1.0))
        temperature = float(data.get("temperature", 25))
        humidity = float(data.get("humidity", 60))
        rainfall = float(data.get("rainfall", 100))
        ph = float(data.get("ph", 6.5))

        if not crop:
            return jsonify({"error": "Crop name is required"}), 400
        if area <= 0:
            return jsonify({"error": "Area must be greater than 0"}), 400

        # Predict yield
        if yield_model is not None:
            import numpy as np
            features = [temperature, humidity, rainfall, ph, area]
            total_yield = float(yield_model.predict([features])[0])
        else:
            total_yield = predict_yield_stub(crop, area, rainfall, temperature)

        yield_per_ha = round(total_yield / area, 2) if area > 0 else total_yield

        # Grade the yield quality
        if yield_per_ha >= 5.0:
            grade = "Excellent 🌟"
        elif yield_per_ha >= 3.0:
            grade = "Good ✅"
        elif yield_per_ha >= 1.5:
            grade = "Average ⚠️"
        else:
            grade = "Low ❌"

        return jsonify({
            "crop": crop,
            "area_hectares": area,
            "total_yield_kg": round(total_yield * 1000, 0),  # Convert tonnes to kg
            "yield_per_hectare_tonnes": yield_per_ha,
            "grade": grade,
            "message": f"Expected yield for {crop} on {area} hectare(s) is approximately {round(total_yield * 1000):,} kg.",
        })

    except ValueError as e:
        return jsonify({"error": f"Invalid input: {str(e)}"}), 400
    except Exception as e:
        return jsonify({"error": f"Yield prediction failed: {str(e)}"}), 500
