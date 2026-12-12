from flask import Flask, render_template, request, redirect, jsonify
import pytesseract
pytesseract.pytesseract.tesseract_cmd = r'C:\Program Files\Tesseract-OCR\tesseract.exe'
from PIL import Image
import os
import sqlite3
from datetime import datetime
import re

app = Flask(__name__)
UPLOAD_FOLDER = 'uploads'
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# Merchant to Category Mapping
merchant_categories = {
    "Big Bazaar": "Retail",
    "Vishal Mega Mart": "Retail",
    "D-Mart": "Retail",
    "Pantaloons": "Retail",
    "Lifestyle": "Retail",
    "Westside": "Retail",
    "Max Fashion": "Retail",
    "Central": "Retail",
    "Reliance Trends": "Retail",
    "Reliance Fresh": "Grocery",
    "More Supermarket": "Grocery",
    "BigBasket": "Grocery",
    "Nature's Basket": "Grocery",
    "Spencer's": "Grocery",
    "Star Bazaar": "Grocery",
    "Easyday": "Grocery",
    "JioMart": "Grocery",
    "Domino's": "Food & Restaurants",
    "McDonald's": "Food & Restaurants",
    "KFC": "Food & Restaurants",
    "Pizza Hut": "Food & Restaurants",
    "Subway": "Food & Restaurants",
    "Burger King": "Food & Restaurants",
    "Apollo Pharmacy": "Medical & Pharmacy",
    "1mg": "Medical & Pharmacy",
    "Netmeds": "Medical & Pharmacy",
    "HP Petrol Pump": "Fuel",
    "Indian Oil": "Fuel",
    "Bharat Petroleum": "Fuel",
    "IRCTC": "Travel & Transport",
    "Amazon": "E-commerce",
    "Flipkart": "E-commerce",
    "Paytm": "Financial",
}

# Emission Factors per Category
emission_factors = {
    "Retail": 0.025,
    "Grocery": 0.012,
    "Food & Restaurants": 0.045,
    "Medical & Pharmacy": 0.007,
    "Fuel": 0.023,
    "Travel & Transport": 0.04,
    "E-commerce": 0.035,
    "Financial": 0.002,
    "Unknown": 0.015
}

# ✅ INIT DB with additional table
def init_db():
    conn = sqlite3.connect('transactions.db')
    c = conn.cursor()
    c.execute('''
        CREATE TABLE IF NOT EXISTS transactions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            merchant TEXT,
            category TEXT,
            amount REAL,
            emission REAL,
            timestamp TEXT
        )
    ''')

    # ✅ New table to store dropdown activities
    c.execute('''
        CREATE TABLE IF NOT EXISTS user_activities (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            activity TEXT,
            points INTEGER,
            timestamp TEXT
        )
    ''')

    conn.commit()
    conn.close()

init_db()

@app.route('/')
def get_started():
    return render_template("get_started.html")

@app.route('/dashboard')
def dashboard():
    conn = sqlite3.connect('transactions.db')
    c = conn.cursor()

    # ✅ Get total carbon emission
    c.execute("SELECT SUM(emission) FROM transactions")
    emission = c.fetchone()[0] or 0

    # ✅ Get total points from activities
    c.execute("SELECT SUM(points) FROM user_activities")
    points = c.fetchone()[0] or 0

    conn.close()

    return render_template("dashboard.html", emission=emission, points=points)

@app.route('/dash')
def dash():
    return render_template("dash.html")

@app.route('/leaderboard')
def leaderboard():
    return render_template("leaderboard.html")

@app.route('/chatbot')
def chatbot():
    return render_template("chatbot.html")

@app.route('/scan', methods=['GET', 'POST'])
def scan():
    result = None
    error = None

    if request.method == 'POST':
        if 'bill_image' not in request.files:
            error = "No file part in request."
        else:
            image_file = request.files['bill_image']

            if image_file.filename == '':
                error = "No file selected."
            else:
                try:
                    image_path = os.path.join(UPLOAD_FOLDER, image_file.filename)
                    image_file.save(image_path)

                    text = pytesseract.image_to_string(Image.open(image_path))
                    text = text.replace('\u00A0', ' ').replace(' ', ' ').replace('Rs ', 'Rs. ')

                    text_lower = text.lower()
                    matched_merchant = None
                    for name in merchant_categories:
                        if name.lower() in text_lower:
                            matched_merchant = name
                            break

                    merchant = matched_merchant if matched_merchant else (text.split('\n')[0].strip() if text else "Unknown")
                    category = merchant_categories.get(matched_merchant, "Unknown")

                    amount_match = re.findall(r'(?:₹|Rs\.?)\s*([\d,]+(?:\.\d{1,2})?)', text.replace('\u00A0', ' '), flags=re.IGNORECASE)
                    amount = 0.0
                    if amount_match:
                        try:
                            amounts = [float(m.replace(",", "")) for m in amount_match]
                            amount = max(amounts)
                        except:
                            amount = 0.0

                    factor = emission_factors.get(category, 0.015)
                    emission = round(amount * factor, 2) if amount else 0

                    conn = sqlite3.connect('transactions.db')
                    c = conn.cursor()
                    c.execute('INSERT INTO transactions (merchant, category, amount, emission, timestamp) VALUES (?, ?, ?, ?, ?)',
                              (merchant, category, amount, emission, datetime.now().strftime('%Y-%m-%d %H:%M:%S')))
                    conn.commit()
                    conn.close()

                    result = {
                        "merchant": merchant,
                        "category": category,
                        "amount": amount,
                        "emission": emission
                    }

                except Exception as e:
                    error = f"Error during scan: {str(e)}"

    conn = sqlite3.connect('transactions.db')
    c = conn.cursor()
    c.execute('SELECT merchant, category, amount, emission, timestamp FROM transactions ORDER BY id DESC LIMIT 5')
    recent_transactions = c.fetchall()
    conn.close()

    return render_template("scan.html", result=result, error=error, recent=recent_transactions)

# ✅ New route to save dropdown activity
@app.route('/add-points', methods=['POST'])
def add_points():
    activity = request.form['activity']
    points_dict = {
        "Used Bicycle": 15,
        "Planted Tree": 20,
        "Avoided Plastic": 10,
        "Carpool Ride": 12,
        "Recycled Waste": 8,
        "Used Public Transport": 14
    }
    points = points_dict.get(activity, 0)

    conn = sqlite3.connect('transactions.db')
    c = conn.cursor()
    c.execute("INSERT INTO user_activities (activity, points, timestamp) VALUES (?, ?, ?)",
              (activity, points, datetime.now().strftime('%Y-%m-%d %H:%M:%S')))
    conn.commit()
    conn.close()

    return redirect('/dashboard')

if __name__ == "__main__":
    app.run(debug=True)
