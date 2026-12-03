# utils/image_preprocessor.py — PIL-based image preprocessing for disease detection

import io
import numpy as np
from PIL import Image


def preprocess_image(file_bytes: bytes, target_size=(224, 224)) -> np.ndarray:
    """
    Resize and normalize an image for CNN prediction.

    Args:
        file_bytes: Raw bytes of the uploaded image file.
        target_size: Tuple (width, height) to resize to. Default 224x224.

    Returns:
        numpy array of shape (1, 224, 224, 3) normalized to [0, 1].
    """
    # Open image from bytes using Pillow
    img = Image.open(io.BytesIO(file_bytes))

    # Convert to RGB (handles RGBA, grayscale, etc.)
    img = img.convert("RGB")

    # Resize to target size expected by the CNN model
    img = img.resize(target_size, Image.LANCZOS)

    # Convert to numpy array and normalize pixel values to 0–1
    arr = np.array(img, dtype=np.float32) / 255.0

    # Add batch dimension: (224, 224, 3) → (1, 224, 224, 3)
    arr = np.expand_dims(arr, axis=0)

    return arr


def allowed_file(filename: str, allowed_extensions: set) -> bool:
    """Check if the uploaded file has an allowed extension."""
    return "." in filename and filename.rsplit(".", 1)[1].lower() in allowed_extensions
