# KisanAI Model Files

Place your trained model files in this directory:

## Required Files

| File | Type | Description |
|------|------|-------------|
| `crop_model.pkl` | Scikit-learn pickle | Trained Random Forest / SVM for crop recommendation |
| `yield_model.pkl` | Scikit-learn pickle | Trained regression model for yield prediction |
| `disease_model.h5` | Keras/TF SavedModel | Trained CNN for plant disease detection |

## Training Instructions

### Crop Model
- Dataset: Kaggle Crop Recommendation Dataset (2200 samples, 7 features)
- Algorithm: Random Forest Classifier
- Features: N, P, K, temperature, humidity, pH, rainfall
- Labels: 22 crop classes

### Yield Model
- Features: crop type, area, temperature, humidity, rainfall, pH
- Algorithm: Gradient Boosting Regressor

### Disease Model
- Dataset: PlantVillage Dataset (50,000+ images, 38 classes)
- Architecture: MobileNetV2 / ResNet50 (transfer learning)
- Input: 224×224 RGB images

## Stub Predictors
If model files are not present, KisanAI uses smart rule-based fallback predictors so the app runs without errors. Replace them with real models for production accuracy.
