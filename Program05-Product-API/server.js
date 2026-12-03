const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static("public"));
let products = [
    {id: 1, name: "Laptop", price: 50000},
    {id: 2, name: "Mobile", price: 20000}
];
app.get("/products", (req, res) => res.json(products));
app.post("/products", (req, res) => {
    const product = {
        id: products.length ? Math.max(...products.map(p => p.id)) + 1 : 1,
        name: req.body.name,
        price: req.body.price
    };
    products.push(product);
    res.status(201).json({message: "Product Added Successfully!", product});
});
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
