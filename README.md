# Intelligent Voice Analysis using Machine and Deep Learning

##  Overview

This project is a full-stack web application designed to perform deep analysis on human voice audio. Built as a final year Computer Science and Engineering (CSE) research project, it bridges complex audio signal processing and neural networks with a responsive, user-friendly interface.

The system takes an audio input (either uploaded or recorded live via the browser) and runs it through multiple concurrent machine learning and deep learning models to extract emotion, transcribe speech, score sincerity, and detect AI-generated deepfake audio. Finally, it leverages a Large Language Model to synthesize these metrics into actionable communication feedback.

**Developed by:** Seyad Abdur Raheem & Wilfred Jose

---

##  Key Features

*  **Live Recording & Upload:** Users can upload `.wav`/`.mp3` files or record audio directly from their microphone.
*  **Interactive Waveform:** Visualizes the audio signal using `wavesurfer.js`.
*  **Speech-to-Text Transcription:** Accurately transcribes spoken words using OpenAI's Whisper model.
*  **Emotion Classification:** Analyzes the mel-spectrogram of the audio to predict emotion probabilities (Happy, Neutral, Sad, Angry) using a custom-trained Deep Learning (`.h5`) model.
*  **Sincerity Scoring:** Extracts MFCC features to output a sincerity score out of 10 using a Machine Learning (`.pkl`) model.
*  **AI Voice Detection:** Detects whether the audio is real or AI-generated using a specialized CNN model.
*  **Intelligent AI Summary:** Sends the transcribed text and extracted metrics to the Google Gemini API to generate a qualitative, constructive feedback summary on the speaker's communication style.

---

##  Tech Stack

### Frontend

* **Framework:** React.js powered by Vite
* **Styling:** Tailwind CSS (Custom `#ED643F` and `#EFE4B0` theme)
* **Visualizations:** Chart.js (`react-chartjs-2`) for pie charts, custom CSS for fill bars
* **Audio Handling:** `wavesurfer.js`

### Backend

* **Framework:** FastAPI (Python)
* **Audio Processing:** Librosa, FFmpeg
* **Machine/Deep Learning:** TensorFlow/Keras, Scikit-learn, NumPy
* **External APIs:** OpenAI Whisper (Local), Google Generative AI (Gemini)

---

##  Installation & Setup

### Prerequisites

* Node.js (v16+)
* Python (v3.8+)
* FFmpeg (required for Whisper and Librosa to process audio formats)

### 1. Backend Setup

Navigate to the backend directory and set up the Python environment:

```bash
cd backend

# Create and activate a virtual environment (optional but recommended)
python -m venv venv

# Windows
venv\Scripts\activate

# Mac/Linux
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Set your Gemini API Key

# Windows (Command Prompt)
set GOOGLE_API_KEY=your_api_key_here

# Windows (PowerShell)
$env:GOOGLE_API_KEY="your_api_key_here"

# Mac/Linux
export GOOGLE_API_KEY="your_api_key_here"

# Run the FastAPI server
uvicorn app.main:app --reload
```

The backend will be running at:

```text
http://127.0.0.1:8000
```

> Note: Ensure your trained `.h5` and `.pkl` model files are placed in the correct directories within `app/services/` as referenced in the code.

### 2. Frontend Setup

Open a new terminal, navigate to the frontend directory, and start the Vite development server:

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will be running at:

```text
http://localhost:5173
```

---

##  Project Structure

```text
voice-analysis-project/
├── backend/
│   ├── app/
│   │   ├── main.py                 # FastAPI entry point
│   │   └── services/
│   │       ├── emotion.py          # TensorFlow/Keras emotion classifier
│   │       ├── sincerity.py        # Scikit-learn sincerity scorer
│   │       ├── ai_detect.py        # Deepfake audio detector
│   │       ├── transcription.py    # OpenAI Whisper integration
│   │       └── gemini_feedback.py  # Gemini-powered feedback generator
│   └── requirements.txt
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── Home.jsx            # Landing page and recorder
    │   │   ├── Dashboard.jsx       # Main results dashboard
    │   │   ├── Waveform.jsx        # wavesurfer.js integration
    │   │   ├── EmotionPieChart.jsx
    │   │   ├── SincerityBar.jsx
    │   │   ├── AIDetectionBar.jsx
    │   │   └── Loading.jsx
    │   ├── App.jsx                 # Main state controller
    │   └── index.css               # Tailwind and theme configuration
    └── package.json
```

---

##  Research Objectives

* Analyze human speech beyond simple transcription.
* Measure emotional state through voice characteristics.
* Evaluate sincerity levels using acoustic features.
* Detect AI-generated speech and deepfake audio.
* Generate actionable communication insights using Generative AI.
* Provide an accessible platform for speech analytics research and real-world applications.

---

##  System Workflow

1. User uploads or records an audio sample.
2. Audio waveform is visualized in the browser.
3. Audio is sent to the FastAPI backend.
4. Multiple ML/DL models process the audio in parallel:

   * Emotion Classification
   * Sincerity Scoring
   * AI Voice Detection
   * Speech-to-Text Transcription
5. Results are aggregated and sent to Gemini.
6. Gemini generates an intelligent communication analysis report.
7. Results are displayed through charts, bars, and summary cards on the dashboard.

---

##  License

This project was created for academic and research purposes.
