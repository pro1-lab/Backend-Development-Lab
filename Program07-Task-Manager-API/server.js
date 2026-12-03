const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static("public"));
let tasks = [];
let nextId = 1;
app.post("/tasks", (req, res) => {
    const title = typeof req.body.title === "string" ? req.body.title.trim() : "";
    const status = typeof req.body.status === "string" ? req.body.status.trim() : "";
    if (!title || !status) return res.status(400).json({message: "Please enter title and status."});
    const task = {id: nextId++, title, status};
    tasks.push(task);
    res.status(201).json({message: "Task added successfully.", task});
});
app.get("/tasks", (req, res) => res.json(tasks));
app.listen(PORT, () => console.log(`Task Manager API running at http://localhost:${PORT}`));
