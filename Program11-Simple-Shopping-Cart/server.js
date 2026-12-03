const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static("public"));
let orders = [];
app.post("/addOrder", (req, res) => {
    const customer = typeof req.body.customer === "string" ? req.body.customer.trim() : "";
    const product = typeof req.body.product === "string" ? req.body.product.trim() : "";
    if (!customer || !product) return res.status(400).json({message: "Please enter all fields."});
    const order = {id: orders.length + 1, customer, product};
    orders.push(order);
    res.status(201).json({message: "Order Added Successfully!", order});
});
app.get("/showOrders", (req, res) => res.json(orders));
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
