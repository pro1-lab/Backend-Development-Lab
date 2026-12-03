const express = require("express");
const axios = require("axios");
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.static("public"));
app.get("/send-data", async (req, res) => {
    const webhookURL = process.env.N8N_WEBHOOK_URL;
    if (!webhookURL) return res.status(500).json({message: "Set N8N_WEBHOOK_URL in your environment."});
    try {
        const response = await axios.post(webhookURL, {
            name: "Student", course: "Node.js Lab", message: "Hello from Express API"
        });
        res.json({message: "Data sent successfully!", n8nResponse: response.data});
    } catch (error) {
        res.status(502).json({message: "Failed to connect to n8n.", error: error.message});
    }
});
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
