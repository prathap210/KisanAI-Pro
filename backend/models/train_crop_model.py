"""
backend/models/train_crop_model.py
-----------------------------------
Trains a Random Forest classifier on the Crop Recommendation dataset
and saves crop_model.pkl.

Dataset: https://www.kaggle.com/datasets/atharvaingle/crop-recommendation-dataset
"""

import pickle
import numpy as np

# Try to import scikit-learn
try:
    from sklearn.ensemble import RandomForestClassifier
    from sklearn.model_selection import train_test_split
    from sklearn.preprocessing import LabelEncoder
    from sklearn.metrics import accuracy_score
    import pandas as pd
    SKLEARN_AVAILABLE = True
except ImportError:
    SKLEARN_AVAILABLE = False
    print("scikit-learn not installed. Run: pip install scikit-learn pandas")


def train():
    if not SKLEARN_AVAILABLE:
        print("Cannot train: scikit-learn not available.")
        return

    # Load dataset (download from Kaggle and place here)
    try:
        df = pd.read_csv("Crop_recommendation.csv")
    except FileNotFoundError:
        print("Dataset not found. Generating synthetic demo data...")
        # Create tiny demo dataset for testing
        crops = ['Rice','Wheat','Maize','Cotton','Sugarcane','Soybean','Groundnut']
        np.random.seed(42)
        n = 700
        df = pd.DataFrame({
            'N':           np.random.randint(0,   200, n),
            'P':           np.random.randint(0,   150, n),
            'K':           np.random.randint(0,   210, n),
            'temperature': np.random.uniform(10,  40,  n),
            'humidity':    np.random.uniform(30,  100, n),
            'ph':          np.random.uniform(3.5, 9.5, n),
            'rainfall':    np.random.uniform(20,  400, n),
            'label':       np.random.choice(crops, n),
        })

    X = df[['N','P','K','temperature','humidity','ph','rainfall']].values
    y = df['label'].values

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)

    acc = accuracy_score(y_test, model.predict(X_test))
    print(f"Model accuracy: {acc*100:.1f}%")

    with open("crop_model.pkl", "wb") as f:
        pickle.dump(model, f)
    print("Saved: crop_model.pkl")


if __name__ == "__main__":
    train()
