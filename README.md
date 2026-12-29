# AI-Powered Multi-Disease Prediction & Hospital Management System

An AI-powered healthcare application that predicts the risk of **Diabetes, Heart Disease (Cardio), and Chronic Kidney Disease** using trained Machine Learning models. The platform also provides hospital management functionality through a web-based interface.

## 🚀 Live Deployment

| Component | Link |
|---|---|
| Frontend (Vercel) | https://ai-multi-disease-djxh.vercel.app |
| Backend (Render) | https://ai-multi-disease-2-mac9.onrender.com |
| Backend Health | https://ai-multi-disease-2-mac9.onrender.com/api/health |
| GitHub Repository | https://github.com/janani757/ai_multi_disease |
LIVE DEMO VIDEO:[https://youtu.be/qZ2nf0DrLK8](https://youtu.be/qZ2nf0DrLK8)
## ✨ Key Features

- **Diabetes Prediction:** Machine Learning-based diabetes risk prediction.
- **Heart Disease Prediction:** Predicts cardiovascular disease risk.
- **Kidney Disease Prediction:** Estimates kidney disease risk using patient health parameters.
- **Hospital Management:** Web-based healthcare management functionality.
- **Risk Classification:** Displays prediction results, probability, and risk categories.
- **Patient Management:** Supports patient-related application workflows.
- **Database Integration:** PostgreSQL database integration using Neon.
- **REST API:** Flask-powered backend prediction endpoints.
- **Responsive Interface:** React-based frontend.
- **Memory-Efficient Deployment:** Compact tree-based model loading to reduce peak memory consumption during predictions.

## 🧠 Machine Learning Models

The application uses trained Random Forest models for three disease prediction tasks.

| Model | Algorithm |
|---|---|
| Diabetes | Random Forest Classifier |
| Heart Disease | Random Forest Classifier |
| Kidney Disease | Random Forest Classifier |

### Memory Optimization

To support deployment within limited server memory:

- Converted trained Random Forest models into compact individual decision-tree files.
- Implemented a StreamingForest prediction mechanism.
- Loads and evaluates one decision tree at a time.
- Aggregates individual tree probabilities to generate the final prediction.
- Preserved the original trained model files.

This optimization helped the application run successfully within the Render deployment environment.

## 🛠️ Technology Stack

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3

**Backend**
- Python
- Flask
- Flask REST APIs
- Gunicorn

**Machine Learning**
- Scikit-learn
- NumPy
- SciPy
- Joblib
- Random Forest

**Database**
- PostgreSQL
- Neon Database

**Deployment**
- Vercel – Frontend Hosting
- Render – Backend Hosting
- GitHub – Version Control

## 📂 Project Structure

```text
ai_multi_disease/
│
├── backend/
│   ├── app.py
│   ├── config.py
│   ├── routes/
│   ├── services/
│   ├── ml/
│   │   ├── compact_forest.py
│   │   └── load_models.py
│   └── requirements.txt
│
├── frontend/
│
├── models/
│   ├── diabetes_compact/
│   ├── cardio_compact/
│   ├── kidney_compact/
│   ├── diabetes_model.pkl
│   ├── cardio_model.pkl
│   └── kidney_model.pkl
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/janani757/ai_multi_disease.git
cd ai_multi_disease
```

### 2. Backend Setup

```bash
cd backend
python -m venv venv
```

Activate the virtual environment.

**Windows:**

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure the required environment variables for the database and application.

Start the backend:

```bash
python app.py
```

### 3. Frontend Setup

Open the frontend directory and install dependencies:

```bash
npm install
```

Configure the backend API URL using the frontend environment variable:

```env
REACT_APP_API_URL=http://127.0.0.1:5000
```

Start the frontend:

```bash
npm start
```

## 🔗 Prediction API Endpoints

| Disease | Method | Endpoint |
|---|---|---|
| Diabetes | POST | `/api/predict/diabetes` |
| Cardio | POST | `/api/predict/cardio` |
| Kidney | POST | `/api/predict/kidney` |

The prediction APIs return:
- Prediction result
- Prediction probability
- Risk classification
- Health recommendation

## ☁️ Deployment Architecture

```text
           User
             |
             v
     React Frontend
        (Vercel)
             |
             v
      Flask REST API
        (Render)
             |
       +-----+------+
       |     |      |
       v     v      v
    Diabetes Cardio Kidney
      ML      ML     ML
       |     |      |
       +-----+------+
             |
             v
      Neon PostgreSQL
```

## 🔒 Security and Configuration

- Environment-based configuration.
- Database credentials managed through deployment environment variables.
- API-based frontend and backend communication.
- CORS configuration for the deployed frontend.

Never commit database passwords, secret keys, or private credentials to GitHub.

## 🧪 Testing and Verification

The following deployment checks have been completed:

- Diabetes prediction API – Passed.
- Cardio prediction API – Passed.
- Kidney prediction API – Passed.
- Compact model loading – Passed.
- Frontend and backend integration – Verified.
- Production deployment – Verified.

## ⚠️ Medical Disclaimer

This project is developed for educational and research purposes. Predictions are not a substitute for professional medical diagnosis, clinical evaluation, or treatment.

## 👩‍💻 Author

**Janani K**

BE Computer Science and Engineering

GitHub: https://github.com/janani757

---

⭐ If you find this project interesting, consider giving the repository a star!
