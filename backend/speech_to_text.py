import whisper

model = whisper.load_model("small")

# language code → full name
language_map = {
    "en": "English",
    "ta": "Tamil",
    "hi": "Hindi",
    "te": "Telugu",
    "ml": "Malayalam",
    "kn": "Kannada"
}

def transcribe_audio(audio_path):

    result = model.transcribe(
        audio_path,
        task="transcribe",
        fp16=False
    )

    text = result["text"]
    lang_code = result["language"]

    language = language_map.get(lang_code, lang_code)

    text = text.strip().capitalize()
    return text, language