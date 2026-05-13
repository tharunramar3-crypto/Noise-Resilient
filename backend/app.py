from flask import Flask, request, jsonify
from flask_cors import CORS
import os

from speech_to_text import transcribe_audio
from noise_reduction import reduce_noise
from audio_utils import convert_audio

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = "../uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

@app.route("/")
def home():
    return "Noise Resilient Speech-to-Text Backend Running ✅"


@app.route("/transcribe", methods=["POST"])
def transcribe():

    if "audio" not in request.files:
        return jsonify({"error": "No audio file uploaded"}), 400

    file = request.files["audio"]

    filepath = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(filepath)

    # Step 1: Convert audio to WAV
    converted_audio = convert_audio(filepath)

    # Step 2: Reduce noise
    clean_audio = reduce_noise(converted_audio)

    # Step 3: Transcribe
    transcription, language = transcribe_audio(clean_audio)

    return jsonify({
        "message": "File uploaded successfully",
        "language_detected": language,
        "transcription": transcription
    })


if __name__ == "__main__":
    app.run(debug=True)