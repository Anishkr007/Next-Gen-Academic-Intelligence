import requests
import json

payload = {
    "Age": 20, "Gender": 0, "Ethnicity": 0, "ParentalEducation": 2,
    "StudyTimeWeekly": 30.0, "Absences": 2, "Tutoring": 1,
    "ParentalSupport": 3, "Extracurricular": 1,
    "Sports": 1, "Music": 0, "Volunteering": 1
}

print("Testing /predict...")
try:
    res = requests.post("http://localhost:8000/predict", json=payload)
    data = res.json()
    print("Prediction Response:", data)
except Exception as e:
    print("Failed /predict:", e)
    exit(1)

print("\nTesting /ask_advisor...")
chat_payload = {
    "student_data": payload,
    "predicted_cgpa": data["predicted_cgpa"],
    "predicted_placement": data["predicted_placement_status"],
    "question": "How can I prepare for software engineering interviews?"
}
try:
    res_chat = requests.post("http://localhost:8000/ask_advisor", json=chat_payload)
    print("Advisor Response:", res_chat.json())
except Exception as e:
    print("Failed /ask_advisor:", e)
