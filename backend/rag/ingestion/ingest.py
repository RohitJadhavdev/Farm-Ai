from pathlib import Path
from preprocessing.cleaner import clean_text

from loaders.pdf_loader import (
    extract_text_from_pdf,
    save_text,
)

RAW_FOLDER = Path("backend/rag/data/raw")
PROCESSED_FOLDER = Path("backend/rag/data/processed")


def ingest_documents():

    pdf_files = list(RAW_FOLDER.glob("*.pdf"))

    if not pdf_files:
        print("No PDF files found.")
        return

    print(f"\nFound {len(pdf_files)} PDF(s).\n")

    for pdf_file in pdf_files:

        print(f"Processing: {pdf_file.name}")

        text = extract_text_from_pdf(pdf_file)
        text = clean_text(text)

        output_path = PROCESSED_FOLDER / f"{pdf_file.stem}.txt"

        save_text(text, output_path)

        print(f"Saved: {output_path.name}")

    print("\nAll PDFs processed successfully!")


if __name__ == "__main__":
    ingest_documents()