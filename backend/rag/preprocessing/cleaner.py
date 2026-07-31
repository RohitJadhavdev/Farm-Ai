import re


def clean_text(text: str) -> str:
    """
    Clean extracted PDF text.
    """

    # Remove multiple spaces
    text = re.sub(r"\s+", " ", text)

    # Remove extra blank lines
    text = re.sub(r"\n+", "\n", text)

    return text.strip()