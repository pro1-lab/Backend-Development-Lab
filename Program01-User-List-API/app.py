from flask import Flask, jsonify

app = Flask(__name__)

users = [
    {"id": 1, "name": "Alice", "age": 22, "email": "alice@example.com"},
    {"id": 2, "name": "Bob", "age": 25, "email": "bob@example.com"},
    {"id": 3, "name": "Charlie", "age": 28, "email": "charlie@example.com"},
    {"id": 4, "name": "David", "age": 24, "email": "david@example.com"},
    {"id": 5, "name": "Emma", "age": 21, "email": "emma@example.com"}
]

@app.route("/users", methods=["GET"])
def get_users():
    return jsonify(users)

@app.route("/user/<int:user_id>", methods=["GET"])
def get_user(user_id):
    for user in users:
        if user["id"] == user_id:
            return jsonify(user)
    return jsonify({"message": "User not found"}), 404

if __name__ == "__main__":
    app.run(debug=True)
