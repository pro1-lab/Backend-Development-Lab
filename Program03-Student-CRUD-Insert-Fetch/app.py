from flask import Flask, request, jsonify, render_template
import sqlite3

app = Flask(__name__)
DB = "students.db"

def init_db():
    with sqlite3.connect(DB) as conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS student (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL
            )
        """)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/register", methods=["POST"])
def register():
    name = request.form.get("name", "").strip()
    email = request.form.get("email", "").strip()
    if not name or not email:
        return "Name and email are required.", 400
    with sqlite3.connect(DB) as conn:
        conn.execute("INSERT INTO student (name, email) VALUES (?, ?)", (name, email))
    return "Student Registered Successfully! <a href='/'>Go back</a>"

@app.route("/students", methods=["GET"])
def students():
    with sqlite3.connect(DB) as conn:
        conn.row_factory = sqlite3.Row
        rows = conn.execute("SELECT * FROM student").fetchall()
    return jsonify([dict(row) for row in rows])

if __name__ == "__main__":
    init_db()
    app.run(debug=True)
