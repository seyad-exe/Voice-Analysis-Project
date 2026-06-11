import os
from google.genai import Client, types

# The SDK automatically detects the GOOGLE_API_KEY environment variable.
# We configure it explicitly just to be safe.
#genai.configure(api_key=os.environ.get("GOOGLE_API_KEY"))

# Using gemini-1.5-flash as it is fast and perfect for text summarization tasks
#model = genai.GenerativeModel('gemini-flash-latest')
client = Client(api_key=os.environ.get("GOOGLE_API_KEY"))
model = "gemini-2.5-flash-lite"

def generate_feedback(transcription: str, emotion: dict, sincerity: float, ai_detection: dict) -> str:
    """Sends the aggregated voice metrics to Gemini for a qualitative summary."""
    
    # Format the emotion dictionary into a readable string (e.g., "happy: 0.65, neutral: 0.20")
    emotion_str = ", ".join([f"{k}: {v:.2f}" for k, v in emotion.items()])
    
    # Construct the prompt using the data from your other models
    prompt = f"""
    You are an expert communication and speech analyst. I have processed an audio file through several machine learning models. 
    Based on the following metrics, provide a short, constructive feedback summary (3 to 4 sentences) for the speaker.

    - Transcribed Text: "{transcription}"
    - Emotion Probabilities: {emotion_str}
    - Vocal Energy Score: {sincerity}/10
    - Authenticity: {ai_detection['label']} ({ai_detection['confidence']}% confidence)

    Focus on how the detected emotion and vocal energy align with the words spoken. If the transcribed text is too short or empty, base your feedback primarily on the vocal emotion and energy metrics. Keep your tone professional, direct, and helpful.
    """
    
    try:
            response = client.models.generate_content(
            model="gemini-2.5-flash-lite",  # ✅ hardcoded or from variable
            contents=[{"role": "user", "parts": [{"text": prompt}]}],
            config=types.GenerateContentConfig(
                max_output_tokens=512,
                temperature=0.7,
            ),
        )
            return response.text.strip()
    except Exception as e:
            print(f"Error generating Gemini feedback: {e}")
            return "Feedback generation failed. Please check your API key and connection."