# AI Multi Disease Detection System

An AI-powered healthcare support application designed to predict multiple diseases using machine learning models. The platform provides a user-friendly interface for entering medical parameters and viewing prediction results.

## 🚀 Project Overview

The AI Multi Disease Detection System integrates machine learning with a web application to support preliminary disease risk prediction.

The system currently focuses on:

- Diabetes Prediction
- Cardiovascular Disease Prediction
- Kidney Disease Prediction

## ✨ Key Features

- Multiple Disease Prediction
- Machine Learning Model Integration
- Interactive React User Interface
- Flask REST API Backend
- Patient and Doctor Authentication
- JWT-Based Authentication
- Prediction Results Dashboard
- PDF Report Generation
- AI Chatbot Support
- Health Monitoring Dashboard
- Prediction History and Analytics

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3

### Backend
- Python
- Flask
- Flask REST API
- Flask-CORS
- JWT Authentication

### Machine Learning
- Python
- Scikit-learn
- XGBoost
- NumPy
- Pandas

### Database
- SQLite
- PostgreSQL (deployment configuration)

### Deployment
- Vercel – Frontend
- Render – Backend

## 🏗️ System Architecture

```text
              User
               |
               v
        React Frontend
               |
               v
          Flask API
               |
       +-------+-------+
       |       |       |
       v       v       v
    Diabetes Cardio  Kidney
     Model    Model   Model
       |       |       |
       +-------+-------+
               |
               v
        Prediction Result
               |
               v
        Dashboard / Report
```

## ⚙️ Local Installation

### 1. Clone the Repository

```bash
git clone https://github.com/janani757/ai_multi_disease.git
cd ai_multi_disease
```

### 2. Create a Python Virtual Environment

```powershell
py -3.11 -m venv venv
venv\Scripts\activate
```

### 3. Install Backend Dependencies

```powershell
pip install -r requirements.txt
```

### 4. Start the Backend

From the project root directory:

```powershell
$env:PYTHONPATH="$PWD;$PWD\backend"
python -m backend.app
```

Backend URL:

```text
http://127.0.0.1:5000
```

### 5. Start the Frontend

Open another terminal:

```powershell
cd frontend
npm install
npm start
```

Frontend URL:

```text
http://localhost:3000
```

## 🌐 Live Deployment

- **Frontend:** https://ai-multi-disease-avcb.vercel.app/
- **Backend API:** https://ai-multi-disease-29h5.onrender.com

## 🎯 Project Objective

The primary objective is to develop an AI-powered platform that integrates multiple machine learning models into a single healthcare support application, making preliminary disease risk prediction more accessible.

## 🔮 Future Enhancements

- Improve prediction accuracy through advanced machine learning techniques.
- Integrate additional disease prediction models.
- Enhance patient health analytics.
- Improve doctor-patient collaboration.
- Strengthen application security.
- Expand cloud deployment capabilities.

## ⚠️ Disclaimer

This project is developed for educational and research purposes only. Its predictions are not medical diagnoses and must not be used for treatment decisions. Always consult qualified healthcare professionals and use clinically validated laboratory tests.

## 👩‍💻 Author

**Janani K**

GitHub: [@janani757](https://github.com/janani757)

---

⭐ If you find this project interesting, consider giving the repository a star.
