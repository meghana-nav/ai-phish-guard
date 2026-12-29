# 🛡️ AI PhishGuard

### Intelligent Phishing URL Detection System

AI PhishGuard is a machine learning-powered web application designed to identify potentially malicious and phishing URLs. It combines Python, Flask, Random Forest, and Next.js to provide an interactive cybersecurity interface for URL risk detection.

---

## 🚀 Project Overview

Phishing attacks trick users into visiting malicious websites to steal sensitive information such as passwords, banking details, and personal data.

AI PhishGuard addresses this problem by extracting characteristics from URLs and using a trained machine learning model to classify them as legitimate or potentially phishing.

The project demonstrates the practical integration of artificial intelligence, cybersecurity, backend development, and modern web technologies.

## ✨ Key Features

- 🔍 **URL Analysis** – Examines URL characteristics for suspicious patterns.
- 🤖 **Machine Learning Detection** – Uses a trained Random Forest classifier.
- 🛡️ **Phishing Classification** – Distinguishes between legitimate and potentially malicious URLs.
- 🎨 **Interactive Dashboard** – Provides a user-friendly web interface.
- 🚦 **Color-Coded Results** – Displays visual security warnings.
- ⚡ **Backend API** – Connects the frontend with the Python prediction model.
- 📊 **Feature-Based Detection** – Extracts URL-related features for classification.
- 🔗 **Full-Stack Integration** – Combines frontend, backend, and machine learning components.

## 🧠 How It Works

```text
        User enters a URL
                │
                ▼
       Next.js Frontend
                │
                ▼
          Flask API
                │
                ▼
       Feature Extraction
                │
                ▼
    Random Forest ML Model
                │
                ▼
       URL Classification
                │
                ▼
      Result displayed to user
```

1. The user enters a URL into the web application.
2. The frontend sends the URL to the Flask backend.
3. The backend extracts relevant URL features.
4. The trained Random Forest model analyzes those features.
5. The prediction is returned to the frontend.
6. The interface displays the classification using visual security indicators.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| Flask | REST API and backend |
| Scikit-learn | Machine learning |
| Random Forest | URL classification |
| Pandas | Dataset processing |
| Next.js | Frontend framework |
| React | User interface |
| TypeScript | Frontend development |
| Node.js | Frontend runtime |
| Git & GitHub | Version control |

## 📂 Project Structure

```text
ai-phish-guard/
│
├── ai-phish-guard/          # Frontend
│   ├── src/                 # Application source code
│   ├── public/              # Static assets
│   ├── package.json        # Frontend dependencies
│   └── next.config.ts      # Next.js configuration
│
├── backend/                # Python backend
│   ├── data/               # Training dataset
│   ├── model/              # Trained ML model
│   ├── train_model.py     # Model training
│   └── requirements.txt   # Python dependencies
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Python
- Node.js and npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/meghana-nav/ai-phish-guard.git
cd ai-phish-guard
```

### 2. Set up the Python backend

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install the required Python dependencies:

```bash
pip install -r requirements.txt
```

### 3. Train the machine learning model

```bash
python train_model.py
```

### 4. Start the Flask backend

Run the main Flask application file from the backend directory.

### 5. Set up the frontend

Open a separate terminal:

```bash
cd ai-phish-guard
npm install
npm run dev
```

Open the local URL displayed in the terminal to access the application.

## 🔬 Machine Learning Model

- **Algorithm:** Random Forest Classifier
- **Library:** Scikit-learn
- **Input:** Extracted URL features
- **Output:** URL classification
- **Model storage:** Serialized trained model

The model learns patterns from labeled URLs and uses the extracted features to make predictions on new inputs.

## 📊 Application Workflow

| Component | Responsibility |
|---|---|
| Frontend | Accept user input and display results |
| Flask API | Receive URLs and return predictions |
| Feature extraction | Convert URLs into numerical features |
| Random Forest | Predict URL classification |
| Dashboard | Present results visually |

## 🔮 Future Enhancements

- Integration with larger real-world phishing datasets
- Improved model evaluation and accuracy reporting
- Browser extension for automatic URL scanning
- Detection of suspicious domains and advanced URL patterns
- Phishing risk score visualization
- Deployment on cloud platforms
- Integration with external threat intelligence sources
- Enhanced detection of previously unseen phishing URLs

## ⚠️ Disclaimer

This project is an educational cybersecurity and machine learning prototype. Its current training data is limited, so predictions should not be treated as definitive security assessments. Users should always follow established cybersecurity practices before visiting unfamiliar websites.

## 👩‍💻 Author

**Meghana Nallamothu**

GitHub: [meghana-nav](https://github.com/meghana-nav)

---

⭐ If you find this project interesting, consider giving it a star!