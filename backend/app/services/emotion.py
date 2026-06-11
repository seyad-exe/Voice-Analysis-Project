import tensorflow as tf
import librosa
import numpy as np
import pickle

print("Loading Emotion Models...")
# 1. Load your Keras Deep Learning Model
try:
    emotion_model = tf.keras.models.load_model('C:\\Users\\seyad\\Documents\\College\\8th\\final_year_project\\ser_model.h5') # Update with your actual path
except Exception as e:
    print(f"Warning: Could not load .h5 model: {e}")
    emotion_model = None

# 2. Load your Pickle file (Assuming it's a LabelEncoder to map numbers to emotion names)
try:
    with open('C:\\Users\\seyad\\Documents\\College\\8th\\final_year_project\\label_encoder.pkl', 'rb') as f: # Update with your actual path
        label_encoder = pickle.load(f)
        # Example: label_encoder.classes_ might be ['angry', 'happy', 'neutral', 'sad']
except Exception as e:
    print(f"Warning: Could not load .pkl file: {e}")
    label_encoder = None


def predict_emotion(file_path: str) -> dict:
    """Extracts features from audio and predicts emotion probabilities."""
    
    if emotion_model is None:
        # Fallback mock data if models aren't placed in the directory yet
        return {"happy": 0.45, "neutral": 0.30, "sad": 0.15, "angry": 0.10}

    try:
        # --- LOAD AUDIO ---
        y, sr = librosa.load(file_path, sr=22050, mono=True)

        # --- MFCC EXTRACTION (EXACT SAME AS TRAINING) ---
        mfcc = librosa.feature.mfcc(y=y, sr=sr, n_mfcc=40)

        # Fix shape to (130, 40)
        if mfcc.shape[1] < 130:
            pad = 130 - mfcc.shape[1]
            mfcc = np.pad(mfcc, ((0, 0), (0, pad)))
        else:
            mfcc = mfcc[:, :130]

        # Transpose to (130, 40)
        features = mfcc.T

        # --- ADD CHANNEL + BATCH DIMENSIONS ---
        features = np.expand_dims(features, axis=-1)  # (130, 40, 1)
        features = np.expand_dims(features, axis=0)   # (1, 130, 40, 1)

        # --- PREDICTION ---
        prediction = emotion_model.predict(features)
        predictions = prediction[0]  # remove batch dimension

        # --- CLASS NAMES ---
        if label_encoder:
            # If using LabelEncoder
            try:
                class_names = label_encoder.classes_
            except:
                # If using OneHotEncoder like in Colab
                class_names = label_encoder.categories_[0]
        else:
            class_names = ['angry', 'happy', 'neutral', 'sad']

        # --- FORMAT OUTPUT ---
        result = {}
        for i, prob in enumerate(predictions):
            result[class_names[i]] = float(prob)

        return result

        
    except Exception as e:
        print(f"Error predicting emotion: {e}")
        return {"error": 1.0}