# ✈️ Flight Price Prediction System

A full-stack machine learning web app that predicts flight prices based on user inputs.
This project combines a **React frontend**, **FastAPI backend**, and a trained **ML model** to deliver real-time predictions.

---

## 🚀 Features

* Predict flight prices instantly
* Modern animated UI (React + GSAP)
* Machine Learning model integration
* FastAPI backend for predictions
* Deployed with Vercel + Render
* Clean pipeline-based preprocessing

---

## 🧠 Tech Stack

### Frontend

* React (Vite)
* Tailwind CSS
* GSAP animations
* Fetch API

### Backend

* FastAPI
* Python
* Scikit-learn
* Pandas
* Joblib

### Deployment

* Frontend → Vercel
* Backend → Render

---

## ⚙️ How It Works

1. User enters flight details
2. Clicks **Predict Price**
3. Frontend sends POST request
4. FastAPI receives request
5. Model predicts price
6. Backend returns JSON
7. UI displays predicted price

---

## 🔌 API Endpoint

### `POST /predict`

**Request**

```json
{
  "airline": "Indigo",
  "source_city": "Delhi",
  "departure_time": "Morning",
  "stops": "zero",
  "arrival_time": "Evening",
  "destination_city": "Mumbai",
  "class": "Economy",
  "duration": 2.5,
  "days_left": 5
}
```

**Response**

```json
{
  "price": 5234
}
```

---

## 🖥️ Run Locally

### 1️⃣ Backend

```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 10000
```

Open:

```
http://127.0.0.1:10000/docs
```

---

### 2️⃣ Frontend

```bash
npm install
npm run dev
```

---

## 📊 Model Info

* RandomForestRegressor
* Pipeline preprocessing
* OneHot + Ordinal encoding
* RMSE ≈ 2700


## 🎯 Future Improvements

* Authentication
* Price trend graphs
* Model retraining
* Database storage
* Mobile optimization

---

## 👨‍💻 Author

Built for learning full-stack ML deployment.

---

## ⭐ If you like this project

Give it a star and try extending it!
