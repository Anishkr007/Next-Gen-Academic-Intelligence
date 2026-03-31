import sys
from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import pandas as pd
import os
import json
import requests
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="Student Performance & Guidance API")

# Add CORS Middleware to allow React Frontend
from fastapi.middleware.cors import CORSMiddleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load models safely
def load_models():
    models_dir = os.path.join(os.path.dirname(__file__), '..', 'models')
    try:
        cgpa_model = joblib.load(os.path.join(models_dir, 'best_cgpa_model.pkl'))
        placement_model = joblib.load(os.path.join(models_dir, 'best_placement_model.pkl'))
        scaler = joblib.load(os.path.join(models_dir, 'scaler.pkl'))
        with open(os.path.join(models_dir, 'feature_names.json'), 'r') as f:
            features = json.load(f)
        return cgpa_model, placement_model, scaler, features
    except Exception as e:
        print(f"Models not loaded yet. Run train_models.py first. Error: {e}")
        return None, None, None, None

cgpa_model, placement_model, scaler, feature_names = load_models()
# Removed RAG Service startup code in favor of direct API calls

class StudentData(BaseModel):
    Age: int
    Gender: int
    Ethnicity: int
    ParentalEducation: int
    StudyTimeWeekly: float
    Absences: int
    Tutoring: int
    ParentalSupport: int
    Extracurricular: int
    Sports: int
    Music: int
    Volunteering: int

class ChatQuery(BaseModel):
    student_data: StudentData
    predicted_cgpa: float
    predicted_placement: int
    question: str
    model_name: str = "llama-3.1-8b-instant"

@app.post("/predict")
def predict_performance(data: StudentData):
    global cgpa_model, placement_model, scaler, feature_names
    # Try reloading if not loaded initially
    if not cgpa_model:
        cgpa_model, placement_model, scaler, feature_names = load_models()
        
    if not cgpa_model:
        return {"error": "Models not loaded. Please train models first."}
    
    # Convert input to DataFrame
    df = pd.DataFrame([data.dict()])
    
    # Ensure columns match training
    df = df[feature_names]
    
    # Scale
    X_scaled = scaler.transform(df)
    
    # Predict
    raw_cgpa_pred = float(cgpa_model.predict(X_scaled)[0])
    cgpa_pred = min(4.0, max(0.0, raw_cgpa_pred)) # Cap at 4.0
    place_pred = placement_model.predict(X_scaled)[0]
    
    return {
        "predicted_cgpa": cgpa_pred,
        "predicted_placement_status": int(place_pred)
    }

@app.post("/ask_advisor")
def ask_advisor(query: ChatQuery):
    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        return {"response": "Groq API key is missing. Please set GROQ_API_KEY in your .env file."}
        
    # Construct a context-rich query
    context_query = f"Student Profile: Study Time: {query.student_data.StudyTimeWeekly} hrs/week, Absences: {query.student_data.Absences}, Predicted CGPA: {query.predicted_cgpa:.2f}. "
    context_query += f"Question: {query.question}"
    
    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json"
    }

    payload = {
        "model": query.model_name,
        "messages": [
            {"role": "system", "content": "You are a helpful and concise student advisor. Answer the student's question based on their profile data."},
            {"role": "user", "content": context_query}
        ]
    }

    try:
        res = requests.post("https://api.groq.com/openai/v1/chat/completions", headers=headers, json=payload, timeout=15)
        res.raise_for_status()
        data = res.json()
        response_text = data["choices"][0]["message"]["content"]
    except Exception as e:
        print(f"Groq API Error: {e}")
        response_text = "Sorry, the AI Advisor is currently unable to process your request."

    return {"response": response_text}
