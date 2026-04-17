const express = require('express');
const app = express();
app.use(express.json());

let products = [];

app.get('/products', (req, res) => {
    res.json(products);
});


app.post('/products', (req, res) => {
    const { name, price } = req.body;

    if (!name || !price) {
        return res.status(400).json({ message: "Invalid input" });
    }

    const product = {
        id: Date.now(),
        name,
        price
    };

    products.push(product);
    res.json(product);
});


app.get('/', (req, res) => {
    res.send("E-commerce API Running");
});

app.listen(3000, () => console.log("Server running on port 3000"));