import os
import numpy as np
import pickle
import librosa
from tensorflow.keras.models import load_model

# =========================
# PATHS (UPDATED)
# =========================
AUDIO_FILE = r"C:\Users\seyad\Downloads\MyAudioTrial.wav"

MODEL_PATH = r"C:\Users\seyad\Documents\College\8th\wilf_model\wilfred_hybrid_emotion_model.h5"
ENCODER_PATH = r"C:\Users\seyad\Documents\College\8th\wilf_model\wilfred_emotion_encoder.pkl"

# =========================
# LOAD MODEL
# =========================
print("🔄 Loading model...")
model = load_model(MODEL_PATH)

with open(ENCODER_PATH, "rb") as f:
    encoder = pickle.load(f)

print("✅ Model loaded successfully!")

# Emotion labels (same order as training)
emotions = ['angry', 'disgust', 'fear', 'happy', 'neutral', 'sad', 'surprise']

# =========================
# FEATURE EXTRACTION (MFCC)
# =========================
print("🔄 Extracting features...")

y, sr = librosa.load(AUDIO_FILE, duration=3, offset=0.5)

mfcc = librosa.feature.mfcc(y=y, sr=sr, n_mfcc=40)
mfcc = mfcc.T

# Ensure shape (130, 40)
max_len = 130
if mfcc.shape[0] < max_len:
    pad_width = max_len - mfcc.shape[0]
    mfcc = np.pad(mfcc, pad_width=((0, pad_width), (0, 0)), mode='constant')
else:
    mfcc = mfcc[:max_len, :]

# Add batch dimension
mfcc = np.expand_dims(mfcc, axis=0)

# =========================
# PREDICTION
# =========================
print("🔄 Predicting...")
prediction = model.predict(mfcc, verbose=0)[0]

pred_index = np.argmax(prediction)
predicted_emotion = emotions[pred_index]
confidence = prediction[pred_index] * 100

# =========================
# RESULTS
# =========================
print("\n" + "="*50)
print("🎯 EMOTION RESULT")
print("="*50)

print(f"📁 File: {AUDIO_FILE}")
print(f"🎭 Emotion: {predicted_emotion.upper()}")
print(f"📊 Confidence: {confidence:.2f}%")

print("\n📈 All Probabilities:")
for i, emotion in enumerate(emotions):
    print(f"{emotion:10}: {prediction[i]*100:.2f}%")

print("="*50)