import pandas as pd

file_path = r"F:\Ambe-App\ATTENDANCE - AMBE (5).xlsx"

try:
    df = pd.read_excel(file_path, header=None)
    
    # Search for a row that looks like a header (contains 'Name' or 'S.No' or 'Date')
    header_row_index = -1
    for i, row in df.iterrows():
        row_str = row.astype(str).str.lower().tolist()
        if any('name' in s for s in row_str) or any('s.no' in s for s in row_str):
            header_row_index = i
            break
            
    if header_row_index != -1:
        print(f"Found potential header at row {header_row_index}")
        print(df.iloc[header_row_index].tolist())
        
        # Print next few rows
        print("\nData Sample:")
        print(df.iloc[header_row_index+1:header_row_index+5].to_string())
    else:
        print("Could not identify header row. Printing first 10 rows:")
        print(df.head(10).to_string())

except Exception as e:
    print(f"Error: {e}")
