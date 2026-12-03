# config.py — KisanAI Configuration Constants
import os

class Config:
    # Flask secret key (change in production!)
    SECRET_KEY = os.environ.get("SECRET_KEY", "kisanai-secret-key-2024")

    # Folder where uploaded disease images are temporarily saved
    UPLOAD_FOLDER = os.path.join(os.path.dirname(__file__), "uploads")

    # Paths to trained ML model files
    CROP_MODEL_PATH = os.path.join(os.path.dirname(__file__), "models", "crop_model.pkl")
    YIELD_MODEL_PATH = os.path.join(os.path.dirname(__file__), "models", "yield_model.pkl")
    DISEASE_MODEL_PATH = os.path.join(os.path.dirname(__file__), "models", "disease_model.h5")

    # Allowed image extensions for disease detection
    ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "webp"}

    # CORS — allow requests from React dev server and production URL
    CORS_ORIGINS = [
        "http://localhost:5173",
        "http://localhost:3000",
        "http://127.0.0.1:5173",
    ]

    # Disease class labels (matches training dataset folder names)
    DISEASE_CLASSES = [
        "Apple___Apple_scab",
        "Apple___Black_rot",
        "Apple___Cedar_apple_rust",
        "Apple___healthy",
        "Corn___Cercospora_leaf_spot",
        "Corn___Common_rust",
        "Corn___Northern_Leaf_Blight",
        "Corn___healthy",
        "Grape___Black_rot",
        "Grape___Esca_(Black_Measles)",
        "Grape___Leaf_blight_(Isariopsis_Leaf_Spot)",
        "Grape___healthy",
        "Potato___Early_blight",
        "Potato___Late_blight",
        "Potato___healthy",
        "Rice___Brown_Spot",
        "Rice___Leaf_Blast",
        "Rice___Neck_Blast",
        "Tomato___Bacterial_spot",
        "Tomato___Early_blight",
        "Tomato___Late_blight",
        "Tomato___Leaf_Mold",
        "Tomato___Septoria_leaf_spot",
        "Tomato___healthy",
        "Wheat___Brown_rust",
        "Wheat___Yellow_rust",
        "Wheat___healthy",
    ]
