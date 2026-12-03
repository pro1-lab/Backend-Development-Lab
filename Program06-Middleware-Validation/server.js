const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static("public"));
app.use((req, res, next) => {
    console.log(req.method + " " + req.url);
    next();
});
let products = [
    {id: 1, name: "Laptop", price: 50000},
    {id: 2, name: "Mobile", price: 20000}
];
app.get("/products", (req, res) => res.json(products));
app.post("/products", (req, res) => {
    const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
    const price = Number(req.body.price);
    if (!name) return res.status(400).json({message: "Product name cannot be empty."});
    if (!Number.isFinite(price) || price <= 0) return res.status(400).json({message: "Product price must be greater than 0."});
    const product = {id: products.length + 1, name, price};
    products.push(product);
    res.status(201).json({message: "Product Added Successfully!", product});
});
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
