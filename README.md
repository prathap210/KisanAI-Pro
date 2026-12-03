# 🌾 KisanAI — Smart Farming Web Application

KisanAI is a production-quality, full-stack AI web application designed for Indian farmers. It provides:

- **Crop Recommendation** — AI suggests the best crop based on soil & weather data
- **Disease Detection** — CNN-based plant disease detection from leaf photos
- **Yield & Profit Calculator** — Estimate harvest and profit before sowing
- **Multilingual Chatbot** — Rule-based farming assistant in English, Hindi & Tamil
- **Multi-language UI** — Full support for English, हिंदी, and தமிழ்

---

## 📁 Project Structure

```
KisanAI/
├── backend/                  Flask Python API
│   ├── app.py                Entry point
│   ├── config.py             Configuration constants
│   ├── requirements.txt      Python dependencies
│   ├── routes/
│   │   ├── crop.py           POST /api/predict_crop
│   │   ├── yield_route.py    POST /api/predict_yield
│   │   ├── profit.py         POST /api/predict_profit
│   │   ├── disease.py        POST /api/predict_disease
│   │   └── chatbot.py        POST /api/chatbot
│   ├── utils/
│   │   ├── model_loader.py   Loads ML models with safe fallbacks
│   │   ├── image_preprocessor.py  PIL image resize & normalize
│   │   └── chatbot_engine.py 20+ intent rule-based NLP engine
│   └── models/
│       ├── README.md         Instructions for placing model files
│       └── train_crop_model.py  Training script for crop model
│
├── frontend/                 React + Vite + Tailwind CSS
│   ├── src/
│   │   ├── App.jsx           Router + language guard
│   │   ├── main.jsx          Entry point
│   │   ├── index.css         Global styles + Tailwind
│   │   ├── translations.json All UI text in EN / HI / TA
│   │   ├── context/
│   │   │   └── LanguageContext.jsx  Lang state + t() helper
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ChatbotWidget.jsx     Floating chatbot UI
│   │   │   ├── LoadingSpinner.jsx
│   │   │   └── Toast.jsx            Notification system
│   │   └── pages/
│   │       ├── LanguageSelectionPage.jsx
│   │       ├── HomePage.jsx
│   │       ├── CropRecommendationPage.jsx
│   │       ├── DiseaseDetectionPage.jsx
│   │       └── YieldProfitPage.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
└── dataset/
    └── disease/
        └── README.md         Dataset instructions
```

---

## 🚀 Setup & Run Instructions

### Prerequisites
- Python 3.12 with pip (required by the pinned TensorFlow and ML dependencies)
- Node.js 18+ with npm

---

### 1. Backend Setup (Flask)

From the project root, open a terminal and run:

```powershell
# Windows PowerShell
cd backend
py -3.12 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python app.py
```

On Linux/macOS, use `python3.12 -m venv .venv` and `source .venv/bin/activate` instead of the Windows virtual-environment commands.

The backend runs at: **http://localhost:5000**

Verify it's working:
```bash
curl http://localhost:5000/
# → {"status": "KisanAI backend is running!", "version": "1.0.0"}
```

---

### 2. Frontend Setup (React)

Open a second terminal at the project root:

```powershell
# Windows PowerShell
cd frontend
Copy-Item .env.example .env
npm ci
npm run dev
```

On Linux/macOS, use `cp .env.example .env` instead of `Copy-Item`.

The frontend runs at: **http://localhost:5173**

---

### 3. Test APIs with curl

```bash
# Test crop recommendation
curl -X POST http://localhost:5000/api/predict_crop \
 -H "Content-Type: application/json" \
 -d '{"N":90,"P":42,"K":43,"temperature":25,"humidity":82,"ph":6.5,"rainfall":203}'

# Test chatbot
curl -X POST http://localhost:5000/api/chatbot \
 -H "Content-Type: application/json" \
 -d '{"message":"how to use the app"}'

# Test profit calculator
curl -X POST http://localhost:5000/api/predict_profit \
 -H "Content-Type: application/json" \
 -d '{"yield_kg":5000,"price_per_kg":25,"cost":30000}'
 ```

 ---

## 🤖 Adding Real ML Models

### Crop & Yield Models (Scikit-learn)
1. Download the Crop Recommendation dataset from Kaggle
2. Run `python backend/models/train_crop_model.py`
3. Place `crop_model.pkl` and `yield_model.pkl` in `backend/models/`

### Disease Model (TensorFlow/Keras)
1. Download PlantVillage dataset from Kaggle
2. Train a MobileNetV2 model on the dataset
3. Save as `backend/models/disease_model.h5`

> ℹ️ **Without model files**: The app uses intelligent stub predictors and still works for demo.

---

## 🌐 Language Support

On first visit, users are shown a language selection screen.
- Language is saved to `localStorage`
- Can be changed anytime from the top navigation bar
- Supported: English 🇬🇧 | हिंदी 🇮🇳 | தமிழ் 🇮🇳

---

## 📱 Features at a Glance

| Feature | Tech | Endpoint |
|---------|------|----------|
| Crop Recommendation | Scikit-learn RF | POST /api/predict_crop |
| Disease Detection | CNN / TF Keras | POST /api/predict_disease |
| Yield Prediction | Scikit-learn | POST /api/predict_yield |
| Profit Calculator | Pure math | POST /api/predict_profit |
| Chatbot | Rule-based NLP | POST /api/chatbot |

---

## 🛠️ Production Build

```bash
# Build frontend for production
cd frontend
npm run build
# Output: frontend/dist/

# Run backend with Gunicorn (production)
cd backend
gunicorn -w 4 -b 0.0.0.0:5000 "app:create_app()"
```

---

## 🆘 Farmer Helplines
- Kisan Call Centre: **1800-180-1551** (Free, 24/7)
- PM-KISAN: **155261**
- Soil Testing: Contact nearest KVK (Krishi Vigyan Kendra)

---

*KisanAI — Smart Farming for Every Indian Farmer 🌾*
