import pickle
import numpy as np
import librosa
from pyAudioAnalysis import audioTrainTest as aT
from pyAudioAnalysis import ShortTermFeatures, audioBasicIO

print("Loading Sincerity Model...")
try:
    with open('sincerity_model1.pkl', 'rb') as f:
        sincerity_model = pickle.load(f)
        print("Loaded model:", type(sincerity_model))
except Exception as e:
    print(f"Warning: Could not load sincerity_model1.pkl: {e}")
    sincerity_model = None


def analyze_sincerity(file_path: str) -> float:
    """Predicts a sincerity score from 0.00 to 10.00."""

    if sincerity_model is None:
        return 7.45  # Mock score

    try:
        # --- LOAD AUDIO (EXACT SAME AS TRAINING) ---
        #sampling_rate, signal = audioBasicIO.read_audio_file(file_path)
        #signal = audioBasicIO.stereo_to_mono(signal)
        signal, sampling_rate = librosa.load(file_path, sr=None)

        # --- FEATURE EXTRACTION (EXACT SAME LOGIC) ---
        features_matrix, _ = ShortTermFeatures.feature_extraction(
            signal,
            sampling_rate,
            0.05 * sampling_rate,
            0.025 * sampling_rate
        )

        # --- TAKE MEAN (CRITICAL STEP) ---
        mean_features = np.mean(features_matrix, axis=1)

        # --- RESHAPE FOR MODEL ---
        features = mean_features.reshape(1, -1)

        # 🔍 DEBUG
        print("Feature shape:", features.shape)

        # --- PREDICTION ---
        prediction = sincerity_model.predict(features)[0]

        # --- FORMAT OUTPUT ---
        score = max(0.0, min(10.0, float(prediction)))
        return round(score, 2)

    except Exception as e:
        print(f"Error analyzing sincerity: {e}")
        return 0.0  # Return a default score on error

# if __name__ == "__main__":
#     test_file = r"C:\Users\seyad\Downloads\WA-audio-saf1.wav"  # 🔁 change this

#     score = analyze_sincerity(test_file)
#     print("Predicted Sincerity Score:", score)