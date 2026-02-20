import os
import pandas as pd
import numpy as np
import joblib

from sklearn.compose import make_column_selector
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import StandardScaler, OneHotEncoder, OrdinalEncoder
from sklearn.ensemble import RandomForestRegressor

MODEL_FILE = "model.pkl"

def build_pipeline(num_cols, onehot_cols, ordinal_cols, ordinal_encoder):
    num_pipeline = Pipeline([
    ('scaler', StandardScaler())
    ])

    full_pipeline = ColumnTransformer([
    ('nums', num_pipeline, num_cols),
    ('onehot', OneHotEncoder(handle_unknown="ignore"), onehot_cols),
    ('ordinal', ordinal_encoder, ordinal_cols)
    ])

    return full_pipeline

if not os.path.exists(MODEL_FILE):
    # TRAINING PHASE
    df = pd.read_csv('airline.csv')

    #splitting of data
    train, test = train_test_split(df, test_size=0.2, random_state=42)

    #seggregate labels and features
    x_train = train.drop(['price', 'Unnamed: 0', 'flight'], axis = 1)
    y_train = train['price']

    onehot_cols = ["airline", "source_city", "destination_city"]
    ordinal_cols = ["stops", "class", "departure_time", "arrival_time"]
    num_cols = make_column_selector(dtype_include="number")

    ordinal_encoder = OrdinalEncoder(categories=[
    ["zero", "one", "two_or_more"],   # stops
    ["Economy", "Business"],  # class
    ["Early_Morning", "Morning", "Afternoon", "Evening", "Night", "Late_Night"],  # departure
    ["Early_Morning", "Morning", "Afternoon", "Evening", "Night", "Late_Night"]   # arrival
    ])

    pipeline = build_pipeline(num_cols, onehot_cols, ordinal_cols, ordinal_encoder)

    full_model = Pipeline([
    ("preprocessing", pipeline),
    ("model", RandomForestRegressor(
        n_estimators=200,
        random_state=42,
        n_jobs=-1
    ))
    ])

    full_model.fit(x_train, y_train)

    # Save model and pipeline
    joblib.dump(full_model, MODEL_FILE)
    print("Model trained and saved.")

else:
    model = joblib.load(MODEL_FILE)

    print("Enter data:")

    airline = input("Airline: ")
    source_city = input("Source: ")
    departure_time = input("Departure time: ")
    stops = input("Number of stops: ")
    arrival_time = input("Arrival time: ")
    destination_city = input("Destination: ")
    class_s = input("Class: ")
    duration = float(input("Duration: "))
    days_left = int(input("Days left: "))

    df = pd.DataFrame([{
        "airline": airline,
        "source_city": source_city,
        "departure_time": departure_time,
        "stops": stops,
        "arrival_time": arrival_time,
        "destination_city": destination_city,
        "class": class_s,
        "duration": duration,
        "days_left": days_left
    }])

    pred = model.predict(df)

    print("\nPredicted price:", pred[0])