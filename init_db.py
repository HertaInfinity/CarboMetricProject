import sqlite3

# Connect or create receipts.db
conn = sqlite3.connect("receipts.db")
cursor = conn.cursor()

# Create table
cursor.execute("""
CREATE TABLE IF NOT EXISTS receipts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    merchant TEXT,
    category TEXT,
    amount REAL,
    emission REAL,
    date TEXT
)
""")

conn.commit()
conn.close()

print("✅ Database and table created successfully.")
