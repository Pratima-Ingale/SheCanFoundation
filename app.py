from flask import Flask, render_template, request, redirect, url_for
import mysql.connector

app = Flask(__name__)

# Database Configuration
db_config = {
    'host': 'localhost',
    'user': 'root', # Default XAMPP user
    'password': '', # Default XAMPP password (leave empty)
    'database': 'shecan_db'
}

def get_db_connection():
    return mysql.connector.connect(**db_config)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/join', methods=['POST'])
def join_team():
    if request.method == 'POST':
        name = request.form['name']
        email = request.form['email']
        skill = request.form['skill']
        
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("INSERT INTO volunteers (name, email, skill) VALUES (%s, %s, %s)", (name, email, skill))
        conn.commit()
        cursor.close()
        conn.close()
        
    return redirect(url_for('home'))

if __name__ == '__main__':
    app.run(debug=True)