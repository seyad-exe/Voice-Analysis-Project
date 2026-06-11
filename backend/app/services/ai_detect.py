import tensorflow as tf
import numpy as np
import librosa
import os

print("Loading AI Voice Detection Model...")

try:
    BASE_DIR = os.path.dirname(os.path.abspath(__file__))
    model_path = os.path.join(BASE_DIR, "AI_voice_model.h5")

    ai_model = tf.keras.models.load_model(model_path)
    print("AI Detection Model loaded successfully!")

except Exception as e:
    print(f"Warning: Could not load AI_voice_model.h5: {e}")
    ai_model = None


IMG_SIZE = 128
SAMPLE_RATE = 16000


def extract_spectrogram(file_path):
    # --- LOAD AUDIO ---
    audio, sr = librosa.load(file_path, sr=SAMPLE_RATE)

    if len(audio) < 1000:
        raise ValueError("Audio too short")

    # --- SAME PREPROCESSING AS TRAINING ---
    audio = librosa.util.normalize(audio)
    audio, _ = librosa.effects.trim(audio)

    # --- MEL SPECTROGRAM ---
    mel = librosa.feature.melspectrogram(
        y=audio,
        sr=sr,
        n_mels=128
    )

    mel_db = librosa.power_to_db(mel, ref=np.max)

    # --- FIX LENGTH TO 128 ---
    mel_db = librosa.util.fix_length(mel_db, size=IMG_SIZE, axis=1)

    return mel_db


def detect_ai_voice(file_path: str) -> dict:
    """
    Detects if the voice is AI-generated or Real.
    """

    if ai_model is None:
        return {"label": "Unknown", "confidence": 0.0}

    try:
        # --- FEATURE EXTRACTION ---
        spec = extract_spectrogram(file_path)

        # --- RESHAPE FOR CNN ---
        features = np.expand_dims(spec, axis=-1)   # (128,128,1)
        features = np.expand_dims(features, axis=0)  # (1,128,128,1)

        print("Input shape:", features.shape)

        # --- PREDICTION ---
        prediction = ai_model.predict(features)[0][0]  # sigmoid output

        # --- INTERPRET RESULT ---
        label = "Fake" if prediction > 0.5 else "Real"

        confidence = prediction if label == "Fake" else (1 - prediction)
        confidence = round(float(confidence) * 100, 2)

        return {
            "label": label,
            "confidence": confidence
        }

    except Exception as e:
        print(f"Error detecting AI voice: {e}")
        return {"label": "Error", "confidence": 0.0}


# --- TEST BLOCK ---
# if __name__ == "__main__":
#     test_file = r"C:\Users\seyad\Downloads\MyAudioTrial.wav"  # 🔁 change this

#     result = detect_ai_voice(test_file)
#     print("Detection Result:", result)