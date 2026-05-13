# ⚡ Aura Resume: AI-Powered ATS Analyzer

A premium, full-stack AI application designed to help job seekers optimize their resumes for Applicant Tracking Systems (ATS). Using Natural Language Processing (NLP) and Large Language Models, Aura Resume extracts key information, calculates matching scores, and provides actionable feedback to improve resume visibility.

![UI Mockup](https://raw.githubusercontent.com/surabhi2408/ai-resume-analyzer-ats/master/ui_mockup.png)

## 🚀 Features

- **Deep Resume Parsing**: Extracts skills, experience, and education from PDF and DOCX files.
- **ATS Compatibility Scoring**: Dynamic calculation of how well a resume matches a specific Job Description.
- **AI-Powered Suggestions**: Actionable insights to bridge skill gaps and improve resume impact.
- **Glassmorphism UI**: A sleek, modern dashboard with real-time visual feedback.
- **Cloud Ready**: Fully containerized and optimized for AWS deployment.

## 🛠️ Tech Stack

- **Frontend**: Vanilla JavaScript, HTML5, CSS3 (Glassmorphism), Lucide Icons.
- **Backend**: FastAPI (Python 3.12), Pydantic.
- **AI/NLP**: Google Gemini Pro API, PyMuPDF, Python-docx.
- **Deployment**: AWS (App Runner, Amplify, S3), Docker.

## 📂 Project Structure

```text
├── backend/
│   ├── main.py          # FastAPI Entry Point
│   ├── analyzer.py      # AI & Extraction Logic
│   ├── Dockerfile       # Containerization
│   └── requirements.txt # Dependencies
├── frontend/
│   ├── index.html       # Dashboard Layout
│   ├── style.css        # Premium Styling
│   └── script.js        # API Interaction
└── .gitignore           # Version Control rules
```

## 💻 Local Setup

### 1. Clone the repository
```bash
git clone https://github.com/surabhi2408/ai-resume-analyzer-ats.git
cd ai-resume-analyzer-ats
```

### 2. Backend Setup
```bash
cd backend
pip install -r requirements.txt
python main.py
```
*The backend will run on `http://localhost:8001`.*

### 3. Frontend Setup
Simply open `frontend/index.html` in your browser, or serve it using any HTTP server:
```bash
cd frontend
python -m http.server 8002
```
*Access the dashboard at `http://localhost:8002`.*

## ☁️ AWS Deployment

### Backend (AWS App Runner)
1. Build the Docker image: `docker build -t aura-resume-backend ./backend`
2. Push to **Amazon ECR**.
3. Point **AWS App Runner** to the ECR image.

### Frontend (AWS Amplify)
1. Connect your GitHub repository to **AWS Amplify**.
2. Select the `frontend/` directory for deployment.

---
Developed with ❤️ by [surabhi2408](https://github.com/surabhi2408)
