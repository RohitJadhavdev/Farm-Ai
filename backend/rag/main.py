from pathlib import Path
from loaders.pdf_loader import extract_text_from_pdf, save_text

# Paths
raw_folder = Path("backend/rag/data/raw")
processed_folder = Path("backend/rag/data/processed")

# Select the first PDF
pdf_file = list(raw_folder.glob("*.pdf"))[0]

print(f"Reading: {pdf_file.name}")

# Extract text
text = extract_text_from_pdf(pdf_file)

print(f"Extracted {len(text)} characters.")

# Save text
output_file = processed_folder / f"{pdf_file.stem}.txt"

save_text(text, output_file)

print(f"Saved: {output_file}")