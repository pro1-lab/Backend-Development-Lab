from flask import Flask, request, render_template
import re

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("register.html")

@app.route("/register", methods=["POST"])
def register():
    name = request.form.get("name", "").strip()
    email = request.form.get("email", "").strip()

    if not name or not email:
        return "<h3 style='color:red;'>Name and email are required.</h3>", 400

    pattern = r"^[\w.-]+@[\w.-]+\.\w+$"
    if not re.match(pattern, email):
        return "<h3 style='color:red;'>Invalid email format.</h3>", 400

    return (
        "<h2 style='color:green;'>Student Registered Successfully!</h2>"
        f"<p><b>Name:</b> {name}</p><p><b>Email:</b> {email}</p>"
        "<a href='/'>Register another student</a>"
    )

if __name__ == "__main__":
    app.run(debug=True)
