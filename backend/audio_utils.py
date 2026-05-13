import subprocess
import os

def convert_audio(input_path):

    output_path = os.path.splitext(input_path)[0] + ".wav"

    subprocess.run([
        "ffmpeg",
        "-y",          # automatically overwrite
        "-i", input_path,
        "-ar", "16000",
        "-ac", "1",
        output_path
    ])

    return output_path