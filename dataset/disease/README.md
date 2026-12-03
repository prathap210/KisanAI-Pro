# KisanAI Disease Dataset

Place your plant disease images in this directory following the structure below.

## Expected Folder Structure

```
dataset/
└── disease/
    ├── train/
    │   ├── Apple___Apple_scab/
    │   ├── Apple___healthy/
    │   ├── Corn___Common_rust/
    │   ├── Potato___Late_blight/
    │   ├── Rice___Leaf_Blast/
    │   ├── Tomato___Early_blight/
    │   └── ... (one folder per class)
    ├── valid/
    │   └── ... (same structure as train/)
    └── test/
        └── ... (same structure as train/)
```

## Recommended Dataset
Download the **PlantVillage Dataset** from Kaggle:
- https://www.kaggle.com/datasets/vipoooool/new-plant-diseases-dataset
- ~87,000 images, 38 disease classes

## Image Requirements
- Format: JPG or PNG
- Minimum resolution: 128×128 pixels
- Content: Clear leaf photos, good lighting

## Model Training
After placing images, run:
```bash
cd backend/models
python train_disease_model.py
```

This will train a MobileNetV2 CNN and save `disease_model.h5`.
