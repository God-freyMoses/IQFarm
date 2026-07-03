# 🌿 IQFarm: AI-Powered Smart Farming

Welcome to **IQFarm**, a smart agriculture platform that leverages **AI/ML** and **Deep Learning** to empower farmers with real-time insights and automate crop health monitoring


---

## 🌾 Project Overview

**AgriSync** is a full-stack system built for smart farming and crop traceability. It brings together:

- 🌿 AI-based **Plant Disease Detection** via images
- 📈 **Crop Price Prediction** based on historical data
- 🌦️ **Weather Forecasting & Alerts**
- 🌱 **Soil Quality Prediction**
- 🎨 A modern, user-friendly **React-based UI**

Farmers can make better decisions, detect diseases early and forecast crop prices

---

## ⚙️ How It Works

### 🧠 AI + ML Models
- **Plant Disease Detection**: Deep learning model (EfficientNetB4) classifies leaf diseases using uploaded images.
- **Price Prediction**: Machine learning models (Random Forest, XGBoost) trained on crop price data.
- **Weather Forecasting**: Uses time-series ML models to predict upcoming weather patterns.
- **Soil Quality Detection**: Classifies soil type using trained models based on NPK values and other soil parameters.

### 🌐 Frontend Interface
- Built using **React** and styled with **Tailwind CSS**.
- Farmers can:
  - Upload plant images
  - View predicted prices and weather alerts
  - See crop requests
  - See crop requests

---

## 🧰 Tech Stack

| Layer         | Technologies Used                                               |
|---------------|-----------------------------------------------------------------|
| **Frontend**  | React.js, Tailwind CSS, Web3.js                                 |
| **Backend**   | FastAPI, Python, Uvicorn                                        |
| **AI/ML**     | TensorFlow, Keras, Scikit-learn, XGBoost, OpenCV                |                  |
| **Data Tools**| Pandas, NumPy, Matplotlib                                       |

---

## 📦 Key Modules

- `predict_plantdoc.py`: Plant disease prediction
- `predict_with_graph.py`: Crop price prediction with graph generation
- `predict_weather.py`: Weather forecasting using ML
- `predict_soil.py`: Predicts soil type


---

## 🧑‍🌾 Why IQFarm?

- Reduce crop loss with early disease detection
- Get real-time, data-backed market prices
- Empower farmers through AI-driven decisions

---