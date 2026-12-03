require("dotenv").config();
const express = require("express");
const OpenAI = require("openai");
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
const client = new OpenAI({apiKey: process.env.OPENAI_API_KEY});
const products = [
    {id: 1, name: "Laptop", price: 50000},
    {id: 2, name: "Mouse", price: 800},
    {id: 3, name: "Keyboard", price: 1500},
    {id: 4, name: "Laptop Bag", price: 1200},
    {id: 5, name: "Headphones", price: 2500}
];
let cart = [];
app.get("/products", (req, res) => res.json(products));
app.post("/cart", (req, res) => {
    const product = products.find(p => p.id === Number(req.body.id));
    if (!product) return res.status(404).json({message: "Product not found"});
    cart.push(product);
    res.status(201).json({message: "Added Successfully", cart});
});
app.get("/cart", (req, res) => {
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    res.json({cart, total});
});
app.delete("/cart/:id", (req, res) => {
    const id = Number(req.params.id);
    const oldLength = cart.length;
    cart = cart.filter(item => item.id !== id);
    if (cart.length === oldLength) return res.status(404).json({message: "Product not found in cart"});
    res.json({message: "Removed", cart});
});
app.get("/recommend", async (req, res) => {
    if (!cart.length) return res.json({message: "Cart Empty"});
    if (!process.env.OPENAI_API_KEY) return res.status(500).json({error: "OPENAI_API_KEY is not configured"});
    try {
        const names = cart.map(item => item.name).join(", ");
        const result = await client.chat.completions.create({
            model: "gpt-4.1-mini",
            messages: [{role: "user", content: `Customer cart contains ${names}. Recommend two products in simple words.`}]
        });
        res.json({recommendation: result.choices[0].message.content});
    } catch (error) {
        res.status(502).json({error: error.message});
    }
});
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
