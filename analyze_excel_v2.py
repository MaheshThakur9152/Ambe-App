import pandas as pd
import json

file_path = r"F:\Ambe-App\ATTENDANCE - AMBE (5).xlsx"

try:
    df = pd.read_excel(file_path, header=4) # Based on previous finding
    
    # Get columns
    columns = df.columns.tolist()
    print("Columns:")
    print(json.dumps(columns, indent=2))
    
    # Get first row of data
    print("\nFirst Row Data:")
    print(df.iloc[0].to_json(indent=2))
    
except Exception as e:
    print(f"Error: {e}")
