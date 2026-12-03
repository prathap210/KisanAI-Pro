# utils/model_loader.py — Loads ML models with safe fallbacks
# If model files are not found, stub predictors are used so the app still runs.

import os
import pickle
import numpy as np

# Try importing tensorflow; it's optional for basic usage
try:
    import tensorflow as tf
    TF_AVAILABLE = True
except ImportError:
    TF_AVAILABLE = False
    print("[WARNING] TensorFlow not installed. Disease model will use stub predictor.")

from config import Config

# ---------------------------------------------------------------------------
# Crop Model
# ---------------------------------------------------------------------------
def load_crop_model():
    """Load the crop recommendation model (scikit-learn pickle)."""
    if os.path.exists(Config.CROP_MODEL_PATH):
        with open(Config.CROP_MODEL_PATH, "rb") as f:
            model = pickle.load(f)
        print("[INFO] Crop model loaded successfully.")
        return model
    else:
        print("[WARNING] crop_model.pkl not found. Using stub predictor.")
        return None  # Stub — handled in route


def predict_crop_stub(features: list) -> str:
    """Stub crop predictor based on simple rules when model is missing."""
    N, P, K, temp, humidity, ph, rainfall = features
    if rainfall > 200 and humidity > 80:
        return "Rice"
    elif temp > 25 and ph < 6.5:
        return "Cotton"
    elif N > 100:
        return "Maize"
    elif temp < 20:
        return "Wheat"
    else:
        return "Sugarcane"


# ---------------------------------------------------------------------------
# Yield Model
# ---------------------------------------------------------------------------
def load_yield_model():
    """Load the yield prediction model (scikit-learn pickle)."""
    if os.path.exists(Config.YIELD_MODEL_PATH):
        with open(Config.YIELD_MODEL_PATH, "rb") as f:
            model = pickle.load(f)
        print("[INFO] Yield model loaded successfully.")
        return model
    else:
        print("[WARNING] yield_model.pkl not found. Using stub predictor.")
        return None


def predict_yield_stub(crop: str, area: float, rainfall: float, temp: float) -> float:
    """Stub yield predictor based on rough averages."""
    base_yields = {
        "Rice": 4.5, "Wheat": 3.2, "Maize": 5.0,
        "Cotton": 2.1, "Sugarcane": 60.0, "Soybean": 2.5,
    }
    base = base_yields.get(crop, 3.0)
    # Simple adjustment based on rainfall and temperature
    multiplier = min(max((rainfall / 800) * (temp / 25), 0.5), 1.5)
    return round(base * area * multiplier, 2)


# ---------------------------------------------------------------------------
# Disease Model
# ---------------------------------------------------------------------------
def load_disease_model():
    """Load the disease detection CNN model (Keras .h5)."""
    if TF_AVAILABLE and os.path.exists(Config.DISEASE_MODEL_PATH):
        model = tf.keras.models.load_model(Config.DISEASE_MODEL_PATH)
        print("[INFO] Disease model loaded successfully.")
        return model
    else:
        print("[WARNING] disease_model.h5 not found or TF unavailable. Using stub.")
        return None


def predict_disease_stub(image_array: np.ndarray) -> tuple:
    """Stub disease predictor returns a random class for demo purposes."""
    import random
    idx = random.randint(0, len(Config.DISEASE_CLASSES) - 1)
    label = Config.DISEASE_CLASSES[idx]
    confidence = round(random.uniform(0.70, 0.97), 2)
    return label, confidence


# ---------------------------------------------------------------------------
# Singleton model instances (loaded once at startup)
# ---------------------------------------------------------------------------
crop_model = load_crop_model()
yield_model = load_yield_model()
disease_model = load_disease_model()
