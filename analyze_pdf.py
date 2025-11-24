from pypdf import PdfReader
import os

file_path = r"F:\Ambe-App\Key_Oct 2025-Manpower-ASF (2).pdf"

try:
    reader = PdfReader(file_path)
    print(f"Number of pages: {len(reader.pages)}")
    
    for i, page in enumerate(reader.pages):
        print(f"\n--- Page {i+1} ---")
        print(page.extract_text())
        
except Exception as e:
    print(f"Error reading PDF: {e}")
