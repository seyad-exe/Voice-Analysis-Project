from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import tempfile
import os
import time

from app.services.emotion import predict_emotion
from app.services.transcription import transcribe_audio
from app.services.sincerity import analyze_sincerity
from app.services.ai_detect import detect_ai_voice
from app.services.gemini_feedback import generate_feedback

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/analyze")
async def analyze_audio_endpoint(file: UploadFile = File(...)):
    # 1. Save the uploaded/recorded file to a temporary location
    # This is necessary because librosa and whisper require file paths, not byte streams.
    print("🎤 START: Received audio file")
    with tempfile.NamedTemporaryFile(delete=False, suffix=".wav") as temp_audio:
        content = await file.read()
        temp_audio.write(content)
        temp_file_path = temp_audio.name

    try:
        # 2. Run your models
        # (In a production app, you might run these asynchronously using asyncio.gather)
        print(f"📁 Temp file created: {temp_file_path}")
        
        start_time = time.time()
        print("😊 1. Running emotion detection...")
        emotion_results = predict_emotion(temp_file_path)
        print(f"✅ Emotion done: {time.time() - start_time:.1f}s")

        start_time = time.time()
        print("💬 2. Running transcription...")
        transcription_text = transcribe_audio(temp_file_path)
        print(f"✅ Transcription done: {time.time() - start_time:.1f}s")
        
        start_time = time.time()
        print("💬 3. Running sincerity analysis...")
        sincerity_score = analyze_sincerity(temp_file_path)
        print(f"✅ Sincerity done: {time.time() - start_time:.1f}s")
        
        start_time = time.time()
        print("🤖 4. Running AI voice detection...")
        ai_detection_results = detect_ai_voice(temp_file_path)
        print(f"✅ AI detection done: {time.time() - start_time:.1f}s")

        # Pass the results to Gemini for the final summary
        start_time = time.time()
        print("✨ 5. Running Gemini feedback...")
        gemini_summary = generate_feedback(
            transcription_text, 
            emotion_results, 
            sincerity_score, 
            ai_detection_results
        )
        print(f"✅ Gemini done: {time.time() - start_time:.1f}s")

        total_time = time.time() - time.time()
        print(f"🎉 TOTAL: {total_time:.1f}s")
        # 3. Return the combined data
        return {
            "emotion": emotion_results,
            "transcription": transcription_text,
            "sincerity": sincerity_score,
            "ai_detection": ai_detection_results,
            "gemini_feedback": gemini_summary
        }
    finally:
        # 4. Clean up the temporary file so your hard drive doesn't fill up
        if os.path.exists(temp_file_path):
            os.remove(temp_file_path)

@app.get("/test-gemini")
async def test_gemini():
    test_transcription = "Hello, this is a test."
    test_emotion = {"happy": 0.6, "neutral": 0.3}
    test_sincerity = 7.5
    test_ai_detection = {"label": "human", "confidence": 95}
    
    feedback = generate_feedback(
        test_transcription, test_emotion, test_sincerity, test_ai_detection
    )
    return {"feedback": feedback}