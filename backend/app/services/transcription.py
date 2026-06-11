import whisper

print("Loading Whisper model...")
# "base" is a good balance of speed and accuracy. You can use "tiny" for faster testing.
whisper_model = whisper.load_model("base") 

def transcribe_audio(file_path: str) -> str:
    """Transcribes audio using OpenAI's Whisper model."""
    try:
        result = whisper_model.transcribe(file_path)
        return result["text"].strip()
    except Exception as e:
        print(f"Error in transcription: {e}")
        return "Transcription failed."