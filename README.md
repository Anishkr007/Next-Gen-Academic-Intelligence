# 🎓 Student Performance Prediction System

A full-stack AI-powered web application that predicts student CGPA and placement status using Machine Learning, with an integrated AI Academic Advisor powered by Groq LLM.

---

## 🚀 Features

- **CGPA Prediction** – Predicts a student's GPA based on study habits, attendance, and personal factors
- **Placement Prediction** – Classifies likelihood of campus placement (0 or 1)
- **AI Academic Advisor** – Chat with an LLM-powered advisor (Groq / LLaMA 3.1) for personalized guidance
- **Modern React Frontend** – Built with Next.js 15, TypeScript, and Tailwind CSS
- **Secure Auth** – JWT-based authentication with MongoDB session storage

---

## 🧰 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15, TypeScript, Tailwind CSS |
| Backend | FastAPI (Python) |
| ML Models | scikit-learn, XGBoost, joblib |
| AI Advisor | Groq API (LLaMA 3.1 8B) |
| Database | MongoDB Atlas |
| Auth | JWT Tokens |

---

## 📁 Project Structure

```
my app/
├── backend/
│   └── main.py              # FastAPI app (predict + advisor endpoints)
├── frontend_react/          # Next.js frontend
│   ├── src/app/
│   │   ├── page.tsx         # Home / Prediction form
│   │   ├── advisor/         # AI Advisor chat page
│   │   └── api/auth/        # Login / Logout API routes
│   └── .env.local.example   # Environment variables template
├── models/                  # Trained ML model files (not committed)
├── data/                    # Raw/processed data
├── train_models.py          # Script to train and save ML models
├── Student_performance_data.csv
└── requirements.txt         # Python dependencies
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Python 3.10+
- Node.js 18+
- MongoDB Atlas account
- Groq API key (free at [console.groq.com](https://console.groq.com))

---

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/student-performance-prediction.git
cd student-performance-prediction
```

### 2. Backend Setup

```bash
# Create virtual environment
python -m venv venv
venv\Scripts\activate        # Windows
source venv/bin/activate     # Mac/Linux

# Install dependencies
pip install -r requirements.txt

# Create .env file (see Environment Variables section)
```

### 3. Train the ML Models

```bash
python train_models.py
```
This generates `models/best_cgpa_model.pkl`, `models/best_placement_model.pkl`, and `models/scaler.pkl`.

### 4. Start the Backend

```bash
uvicorn backend.main:app --reload --port 8000
```
API docs available at: [http://localhost:8000/docs](http://localhost:8000/docs)

### 5. Frontend Setup

```bash
cd frontend_react
npm install

# Create .env.local (see Environment Variables section)
npm run dev
```
Frontend running at: [http://localhost:3000](http://localhost:3000)

---

## 🔐 Environment Variables

### Root `.env` (Backend)
```env
GROQ_API_KEY=your_groq_api_key_here
```

### `frontend_react/.env.local` (Frontend)
```env
GROQ_API_KEY=your_groq_api_key_here
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/dbname
JWT_SECRET=your_super_secret_jwt_key
```

> ⚠️ **Never commit `.env` or `.env.local` files to GitHub!**

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/predict` | Predict CGPA & placement status |
| `POST` | `/ask_advisor` | Ask the AI Academic Advisor |

---

## 🤖 Input Features for Prediction

| Feature | Type | Description |
|---------|------|-------------|
| Age | int | Student age |
| Gender | int | 0 = Female, 1 = Male |
| Ethnicity | int | Encoded ethnicity group |
| ParentalEducation | int | 0–4 scale |
| StudyTimeWeekly | float | Hours/week studying |
| Absences | int | Number of absences |
| Tutoring | int | 0 = No, 1 = Yes |
| ParentalSupport | int | 0–4 scale |
| Extracurricular | int | 0 = No, 1 = Yes |
| Sports | int | 0 = No, 1 = Yes |
| Music | int | 0 = No, 1 = Yes |
| Volunteering | int | 0 = No, 1 = Yes |

---

## 📄 License

MIT License — feel free to use and modify!

---

## 🙋 Author

Built with ❤️ for placement interviews and AI/ML learning.
