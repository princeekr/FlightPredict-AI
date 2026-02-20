from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import pandas as pd
import joblib
import os
import uvicorn

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model
MODEL_FILE = os.path.join(os.path.dirname(__file__), "model.pkl")

# Verify model exists
if os.path.exists(MODEL_FILE):
    try:
        model = joblib.load(MODEL_FILE)
        print(f"Model loaded from {MODEL_FILE}")
    except Exception as e:
        print(f"Failed to load model: {e}")
        model = None
else:
    print(f"Model file not found at {MODEL_FILE}")
    model = None

class FlightData(BaseModel):
    airline: str
    source_city: str
    departure_time: str
    stops: str
    arrival_time: str
    destination_city: str
    class_: str = Field(..., alias="class")
    duration: float
    days_left: int

    class Config:
        populate_by_name = True
        json_schema_extra = {
            "example": {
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
        }

@app.post("/predict")
def predict_price(data: FlightData):
    if model is None:
        return {"error": "Model not loaded properly"}

    # Convert to DataFrame
    input_data = {
        "airline": [data.airline],
        "source_city": [data.source_city],
        "departure_time": [data.departure_time],
        "stops": [data.stops],
        "arrival_time": [data.arrival_time],
        "destination_city": [data.destination_city],
        "class": [data.class_],
        "duration": [data.duration],
        "days_left": [data.days_left]
    }
    
    df = pd.DataFrame(input_data)
    
    try:
        # Predict
        prediction = model.predict(df)
        return {"price": float(prediction[0])}
    except Exception as e:
        return {"error": str(e)}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=10000)
