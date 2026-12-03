const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static("public"));
const USERNAME = "admin";
const PASSWORD = "12345";
app.post("/login", (req, res) => {
    const {username, password} = req.body;
    if (username === USERNAME && password === PASSWORD) {
        return res.json({success: true, message: "Login Successful"});
    }
    return res.status(401).json({success: false, message: "Invalid Username or Password"});
});
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
