const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
const products = [{id: 1, name: "Laptop", price: 50000}, {id: 2, name: "Mobile", price: 20000}];

function success(res, message, data, status = 200) {
    return res.status(status).json({success: true, message, data});
}
function failure(res, message, status = 400) {
    return res.status(status).json({success: false, message, data: null});
}
app.get("/products", (req, res) => success(res, "Products fetched successfully.", products));
app.get("/products/:id", (req, res) => {
    const product = products.find(p => p.id === Number(req.params.id));
    if (!product) return failure(res, "Product not found.", 404);
    return success(res, "Product fetched successfully.", product);
});
app.post("/products", (req, res) => {
    const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
    const price = Number(req.body.price);
    if (!name) return failure(res, "Product name is required.");
    if (!Number.isFinite(price) || price <= 0) return failure(res, "Price must be greater than zero.");
    const product = {id: products.length + 1, name, price};
    products.push(product);
    return success(res, "Product created successfully.", product, 201);
});
app.use((req, res) => failure(res, "Endpoint not found.", 404));
app.listen(PORT, () => console.log(`Improved API running at http://localhost:${PORT}`));
