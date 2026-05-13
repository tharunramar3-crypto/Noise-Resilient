from textblob import TextBlob


def normalize_accent(text):

    blob = TextBlob(text)

    corrected_text = blob.correct()

    return str(corrected_text)