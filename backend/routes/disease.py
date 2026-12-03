# routes/disease.py — Plant Disease Detection API endpoint

import os
from flask import Blueprint, request, jsonify, current_app
from utils.model_loader import disease_model, predict_disease_stub
from utils.image_preprocessor import preprocess_image, allowed_file
from config import Config

disease_bp = Blueprint("disease", __name__)

# Disease remedies dictionary
DISEASE_REMEDIES = {
    "Apple___Apple_scab": "Apply fungicides like Captan or Mancozeb. Remove infected leaves. Improve air circulation.",
    "Apple___Black_rot": "Prune infected branches. Apply copper-based fungicide. Remove mummified fruits.",
    "Apple___Cedar_apple_rust": "Apply myclobutanil fungicide at bud break. Remove nearby cedar trees if possible.",
    "Apple___healthy": "Your apple plant looks healthy! Keep up with regular watering and fertilization.",
    "Corn___Cercospora_leaf_spot": "Apply strobilurin fungicides. Rotate crops. Use resistant varieties.",
    "Corn___Common_rust": "Apply fungicides early. Use resistant hybrid varieties. Ensure good plant nutrition.",
    "Corn___Northern_Leaf_Blight": "Apply fungicides. Plant resistant varieties. Remove crop debris after harvest.",
    "Corn___healthy": "Your corn plant is healthy! Monitor regularly for pests.",
    "Grape___Black_rot": "Apply mancozeb or myclobutanil. Remove infected berries. Improve canopy airflow.",
    "Grape___Esca_(Black_Measles)": "No cure available. Remove infected wood. Apply trunk wound protectants.",
    "Grape___Leaf_blight_(Isariopsis_Leaf_Spot)": "Apply copper fungicides. Improve drainage. Avoid overhead irrigation.",
    "Grape___healthy": "Your grape vine is healthy! Prune regularly for best yields.",
    "Potato___Early_blight": "Apply chlorothalonil or mancozeb. Practice crop rotation. Remove infected leaves.",
    "Potato___Late_blight": "Apply metalaxyl fungicide immediately. Remove infected plants. Avoid overhead watering.",
    "Potato___healthy": "Your potato plant is healthy! Ensure proper hilling and irrigation.",
    "Rice___Brown_Spot": "Apply tricyclazole or propiconazole. Improve potassium nutrition. Use certified seeds.",
    "Rice___Leaf_Blast": "Apply tricyclazole fungicide. Avoid excessive nitrogen. Use blast-resistant varieties.",
    "Rice___Neck_Blast": "Apply carbendazim at panicle initiation. Ensure balanced fertilization.",
    "Tomato___Bacterial_spot": "Apply copper-based bactericides. Use disease-free seeds. Avoid overhead irrigation.",
    "Tomato___Early_blight": "Apply mancozeb or chlorothalonil. Remove lower infected leaves. Mulch around plants.",
    "Tomato___Late_blight": "Apply metalaxyl immediately. Remove and destroy infected plants. Improve drainage.",
    "Tomato___Leaf_Mold": "Apply fungicide. Improve ventilation. Reduce humidity in greenhouse settings.",
    "Tomato___Septoria_leaf_spot": "Apply fungicides at first sign. Remove infected leaves. Practice crop rotation.",
    "Tomato___healthy": "Your tomato plant is healthy! Water at the base and stake tall plants.",
    "Wheat___Brown_rust": "Apply propiconazole fungicide. Use resistant varieties. Early planting helps avoid rust.",
    "Wheat___Yellow_rust": "Apply tebuconazole or propiconazole. Plant resistant varieties. Monitor regularly.",
    "Wheat___healthy": "Your wheat crop is healthy! Ensure adequate irrigation at critical growth stages.",
}


@disease_bp.route("/predict_disease", methods=["POST"])
def predict_disease():
    """
    POST /api/predict_disease
    Input: multipart/form-data with 'image' file
    Returns: { disease, confidence, remedy, is_healthy }
    """
    try:
        # Check if image file is in request
        if "image" not in request.files:
            return jsonify({"error": "No image file provided. Please upload an image."}), 400

        file = request.files["image"]

        if file.filename == "":
            return jsonify({"error": "No file selected"}), 400

        if not allowed_file(file.filename, Config.ALLOWED_EXTENSIONS):
            return jsonify({"error": "Invalid file type. Please upload PNG, JPG, or JPEG image."}), 400

        # Read file bytes
        file_bytes = file.read()

        # Preprocess image for the CNN model
        image_array = preprocess_image(file_bytes)

        # Predict disease
        if disease_model is not None:
            import numpy as np
            predictions = disease_model.predict(image_array)
            class_idx = int(np.argmax(predictions[0]))
            confidence = round(float(predictions[0][class_idx]) * 100, 1)
            disease_label = Config.DISEASE_CLASSES[class_idx]
        else:
            # Use stub predictor for demo
            disease_label, conf_float = predict_disease_stub(image_array)
            confidence = round(conf_float * 100, 1)

        # Format disease name for display
        parts = disease_label.split("___")
        plant_name = parts[0].replace("_", " ")
        disease_name = parts[1].replace("_", " ") if len(parts) > 1 else "Unknown"

        is_healthy = "healthy" in disease_label.lower()

        # Get remedy
        remedy = DISEASE_REMEDIES.get(disease_label, "Consult your local agricultural officer for advice.")

        return jsonify({
            "disease": disease_label,
            "plant": plant_name,
            "disease_name": disease_name,
            "confidence": confidence,
            "is_healthy": is_healthy,
            "remedy": remedy,
            "severity": "None" if is_healthy else ("High" if confidence > 85 else "Moderate"),
        })

    except Exception as e:
        return jsonify({"error": f"Disease detection failed: {str(e)}"}), 500
