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

@app.route("/students")
def students():
    with sqlite3.connect(DB) as conn:
        conn.row_factory = sqlite3.Row
        rows = conn.execute("SELECT * FROM student").fetchall()
    return jsonify([dict(row) for row in rows])

@app.route("/update/<int:student_id>", methods=["POST"])
def update_student(student_id):
    new_name = request.form.get("name", "").strip()
    if not new_name:
        return "New name is required.", 400
    with sqlite3.connect(DB) as conn:
        cursor = conn.execute("UPDATE student SET name = ? WHERE id = ?", (new_name, student_id))
    if cursor.rowcount == 0:
        return "Student not found.", 404
    return "Student Updated Successfully! <a href='/'>Go back</a>"

@app.route("/delete/<int:student_id>", methods=["POST"])
def delete_student(student_id):
    with sqlite3.connect(DB) as conn:
        cursor = conn.execute("DELETE FROM student WHERE id = ?", (student_id,))
    if cursor.rowcount == 0:
        return jsonify({"message": "Student not found"}), 404
    return jsonify({"message": "Student Deleted Successfully!"})

if __name__ == "__main__":
    init_db()
    app.run(debug=True)
