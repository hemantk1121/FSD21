const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

const products = [
  {
    "id": 1,
    "name": "Wireless Mouse 1",
    "category": "Electronics",
    "price": 346.5,
    "stock": 17,
    "description": "High-quality product number 1 suitable for everyday use."
  },
  {
    "id": 2,
    "name": "Mechanical Keyboard 2",
    "category": "Books",
    "price": 394.0,
    "stock": 24,
    "description": "High-quality product number 2 suitable for everyday use."
  },
  {
    "id": 3,
    "name": "USB-C Hub 3",
    "category": "Clothing",
    "price": 441.5,
    "stock": 31,
    "description": "High-quality product number 3 suitable for everyday use."
  },
  {
    "id": 4,
    "name": "Bluetooth Speaker 4",
    "category": "Home",
    "price": 489.0,
    "stock": 38,
    "description": "High-quality product number 4 suitable for everyday use."
  },
  {
    "id": 5,
    "name": "Laptop Stand 5",
    "category": "Sports",
    "price": 536.5,
    "stock": 45,
    "description": "High-quality product number 5 suitable for everyday use."
  },
  {
    "id": 6,
    "name": "Webcam 6",
    "category": "Grocery",
    "price": 584.0,
    "stock": 52,
    "description": "High-quality product number 6 suitable for everyday use."
  },
  {
    "id": 7,
    "name": "Power Bank 7",
    "category": "Beauty",
    "price": 631.5,
    "stock": 59,
    "description": "High-quality product number 7 suitable for everyday use."
  },
  {
    "id": 8,
    "name": "Desk Lamp 8",
    "category": "Toys",
    "price": 679.0,
    "stock": 66,
    "description": "High-quality product number 8 suitable for everyday use."
  },
  {
    "id": 9,
    "name": "Notebook 9",
    "category": "Stationery",
    "price": 726.5,
    "stock": 73,
    "description": "High-quality product number 9 suitable for everyday use."
  },
  {
    "id": 10,
    "name": "Water Bottle 10",
    "category": "Accessories",
    "price": 774.0,
    "stock": 80,
    "description": "High-quality product number 10 suitable for everyday use."
  },
  {
    "id": 11,
    "name": "Wireless Mouse 11",
    "category": "Electronics",
    "price": 821.5,
    "stock": 87,
    "description": "High-quality product number 11 suitable for everyday use."
  },
  {
    "id": 12,
    "name": "Mechanical Keyboard 12",
    "category": "Books",
    "price": 869.0,
    "stock": 94,
    "description": "High-quality product number 12 suitable for everyday use."
  },
  {
    "id": 13,
    "name": "USB-C Hub 13",
    "category": "Clothing",
    "price": 916.5,
    "stock": 10,
    "description": "High-quality product number 13 suitable for everyday use."
  },
  {
    "id": 14,
    "name": "Bluetooth Speaker 14",
    "category": "Home",
    "price": 964.0,
    "stock": 17,
    "description": "High-quality product number 14 suitable for everyday use."
  },
  {
    "id": 15,
    "name": "Laptop Stand 15",
    "category": "Sports",
    "price": 1011.5,
    "stock": 24,
    "description": "High-quality product number 15 suitable for everyday use."
  },
  {
    "id": 16,
    "name": "Webcam 16",
    "category": "Grocery",
    "price": 1059.0,
    "stock": 31,
    "description": "High-quality product number 16 suitable for everyday use."
  },
  {
    "id": 17,
    "name": "Power Bank 17",
    "category": "Beauty",
    "price": 1106.5,
    "stock": 38,
    "description": "High-quality product number 17 suitable for everyday use."
  },
  {
    "id": 18,
    "name": "Desk Lamp 18",
    "category": "Toys",
    "price": 1154.0,
    "stock": 45,
    "description": "High-quality product number 18 suitable for everyday use."
  },
  {
    "id": 19,
    "name": "Notebook 19",
    "category": "Stationery",
    "price": 1201.5,
    "stock": 52,
    "description": "High-quality product number 19 suitable for everyday use."
  },
  {
    "id": 20,
    "name": "Water Bottle 20",
    "category": "Accessories",
    "price": 1249.0,
    "stock": 59,
    "description": "High-quality product number 20 suitable for everyday use."
  },
  {
    "id": 21,
    "name": "Wireless Mouse 21",
    "category": "Electronics",
    "price": 1296.5,
    "stock": 66,
    "description": "High-quality product number 21 suitable for everyday use."
  },
  {
    "id": 22,
    "name": "Mechanical Keyboard 22",
    "category": "Books",
    "price": 1344.0,
    "stock": 73,
    "description": "High-quality product number 22 suitable for everyday use."
  },
  {
    "id": 23,
    "name": "USB-C Hub 23",
    "category": "Clothing",
    "price": 1391.5,
    "stock": 80,
    "description": "High-quality product number 23 suitable for everyday use."
  },
  {
    "id": 24,
    "name": "Bluetooth Speaker 24",
    "category": "Home",
    "price": 1439.0,
    "stock": 87,
    "description": "High-quality product number 24 suitable for everyday use."
  },
  {
    "id": 25,
    "name": "Laptop Stand 25",
    "category": "Sports",
    "price": 1486.5,
    "stock": 94,
    "description": "High-quality product number 25 suitable for everyday use."
  },
  {
    "id": 26,
    "name": "Webcam 26",
    "category": "Grocery",
    "price": 1534.0,
    "stock": 10,
    "description": "High-quality product number 26 suitable for everyday use."
  },
  {
    "id": 27,
    "name": "Power Bank 27",
    "category": "Beauty",
    "price": 1581.5,
    "stock": 17,
    "description": "High-quality product number 27 suitable for everyday use."
  },
  {
    "id": 28,
    "name": "Desk Lamp 28",
    "category": "Toys",
    "price": 1629.0,
    "stock": 24,
    "description": "High-quality product number 28 suitable for everyday use."
  },
  {
    "id": 29,
    "name": "Notebook 29",
    "category": "Stationery",
    "price": 1676.5,
    "stock": 31,
    "description": "High-quality product number 29 suitable for everyday use."
  },
  {
    "id": 30,
    "name": "Water Bottle 30",
    "category": "Accessories",
    "price": 1724.0,
    "stock": 38,
    "description": "High-quality product number 30 suitable for everyday use."
  },
  {
    "id": 31,
    "name": "Wireless Mouse 31",
    "category": "Electronics",
    "price": 1771.5,
    "stock": 45,
    "description": "High-quality product number 31 suitable for everyday use."
  },
  {
    "id": 32,
    "name": "Mechanical Keyboard 32",
    "category": "Books",
    "price": 1819.0,
    "stock": 52,
    "description": "High-quality product number 32 suitable for everyday use."
  },
  {
    "id": 33,
    "name": "USB-C Hub 33",
    "category": "Clothing",
    "price": 1866.5,
    "stock": 59,
    "description": "High-quality product number 33 suitable for everyday use."
  },
  {
    "id": 34,
    "name": "Bluetooth Speaker 34",
    "category": "Home",
    "price": 1914.0,
    "stock": 66,
    "description": "High-quality product number 34 suitable for everyday use."
  },
  {
    "id": 35,
    "name": "Laptop Stand 35",
    "category": "Sports",
    "price": 1961.5,
    "stock": 73,
    "description": "High-quality product number 35 suitable for everyday use."
  },
  {
    "id": 36,
    "name": "Webcam 36",
    "category": "Grocery",
    "price": 2009.0,
    "stock": 80,
    "description": "High-quality product number 36 suitable for everyday use."
  },
  {
    "id": 37,
    "name": "Power Bank 37",
    "category": "Beauty",
    "price": 2056.5,
    "stock": 87,
    "description": "High-quality product number 37 suitable for everyday use."
  },
  {
    "id": 38,
    "name": "Desk Lamp 38",
    "category": "Toys",
    "price": 2104.0,
    "stock": 94,
    "description": "High-quality product number 38 suitable for everyday use."
  },
  {
    "id": 39,
    "name": "Notebook 39",
    "category": "Stationery",
    "price": 2151.5,
    "stock": 10,
    "description": "High-quality product number 39 suitable for everyday use."
  },
  {
    "id": 40,
    "name": "Water Bottle 40",
    "category": "Accessories",
    "price": 2199.0,
    "stock": 17,
    "description": "High-quality product number 40 suitable for everyday use."
  },
  {
    "id": 41,
    "name": "Wireless Mouse 41",
    "category": "Electronics",
    "price": 2246.5,
    "stock": 24,
    "description": "High-quality product number 41 suitable for everyday use."
  },
  {
    "id": 42,
    "name": "Mechanical Keyboard 42",
    "category": "Books",
    "price": 2294.0,
    "stock": 31,
    "description": "High-quality product number 42 suitable for everyday use."
  },
  {
    "id": 43,
    "name": "USB-C Hub 43",
    "category": "Clothing",
    "price": 2341.5,
    "stock": 38,
    "description": "High-quality product number 43 suitable for everyday use."
  },
  {
    "id": 44,
    "name": "Bluetooth Speaker 44",
    "category": "Home",
    "price": 2389.0,
    "stock": 45,
    "description": "High-quality product number 44 suitable for everyday use."
  },
  {
    "id": 45,
    "name": "Laptop Stand 45",
    "category": "Sports",
    "price": 2436.5,
    "stock": 52,
    "description": "High-quality product number 45 suitable for everyday use."
  },
  {
    "id": 46,
    "name": "Webcam 46",
    "category": "Grocery",
    "price": 2484.0,
    "stock": 59,
    "description": "High-quality product number 46 suitable for everyday use."
  },
  {
    "id": 47,
    "name": "Power Bank 47",
    "category": "Beauty",
    "price": 2531.5,
    "stock": 66,
    "description": "High-quality product number 47 suitable for everyday use."
  },
  {
    "id": 48,
    "name": "Desk Lamp 48",
    "category": "Toys",
    "price": 2579.0,
    "stock": 73,
    "description": "High-quality product number 48 suitable for everyday use."
  },
  {
    "id": 49,
    "name": "Notebook 49",
    "category": "Stationery",
    "price": 2626.5,
    "stock": 80,
    "description": "High-quality product number 49 suitable for everyday use."
  },
  {
    "id": 50,
    "name": "Water Bottle 50",
    "category": "Accessories",
    "price": 2674.0,
    "stock": 87,
    "description": "High-quality product number 50 suitable for everyday use."
  },
  {
    "id": 51,
    "name": "Wireless Mouse 51",
    "category": "Electronics",
    "price": 2721.5,
    "stock": 94,
    "description": "High-quality product number 51 suitable for everyday use."
  },
  {
    "id": 52,
    "name": "Mechanical Keyboard 52",
    "category": "Books",
    "price": 2769.0,
    "stock": 10,
    "description": "High-quality product number 52 suitable for everyday use."
  },
  {
    "id": 53,
    "name": "USB-C Hub 53",
    "category": "Clothing",
    "price": 2816.5,
    "stock": 17,
    "description": "High-quality product number 53 suitable for everyday use."
  },
  {
    "id": 54,
    "name": "Bluetooth Speaker 54",
    "category": "Home",
    "price": 2864.0,
    "stock": 24,
    "description": "High-quality product number 54 suitable for everyday use."
  },
  {
    "id": 55,
    "name": "Laptop Stand 55",
    "category": "Sports",
    "price": 2911.5,
    "stock": 31,
    "description": "High-quality product number 55 suitable for everyday use."
  },
  {
    "id": 56,
    "name": "Webcam 56",
    "category": "Grocery",
    "price": 2959.0,
    "stock": 38,
    "description": "High-quality product number 56 suitable for everyday use."
  },
  {
    "id": 57,
    "name": "Power Bank 57",
    "category": "Beauty",
    "price": 3006.5,
    "stock": 45,
    "description": "High-quality product number 57 suitable for everyday use."
  },
  {
    "id": 58,
    "name": "Desk Lamp 58",
    "category": "Toys",
    "price": 3054.0,
    "stock": 52,
    "description": "High-quality product number 58 suitable for everyday use."
  },
  {
    "id": 59,
    "name": "Notebook 59",
    "category": "Stationery",
    "price": 3101.5,
    "stock": 59,
    "description": "High-quality product number 59 suitable for everyday use."
  },
  {
    "id": 60,
    "name": "Water Bottle 60",
    "category": "Accessories",
    "price": 3149.0,
    "stock": 66,
    "description": "High-quality product number 60 suitable for everyday use."
  },
  {
    "id": 61,
    "name": "Wireless Mouse 61",
    "category": "Electronics",
    "price": 3196.5,
    "stock": 73,
    "description": "High-quality product number 61 suitable for everyday use."
  },
  {
    "id": 62,
    "name": "Mechanical Keyboard 62",
    "category": "Books",
    "price": 3244.0,
    "stock": 80,
    "description": "High-quality product number 62 suitable for everyday use."
  },
  {
    "id": 63,
    "name": "USB-C Hub 63",
    "category": "Clothing",
    "price": 3291.5,
    "stock": 87,
    "description": "High-quality product number 63 suitable for everyday use."
  },
  {
    "id": 64,
    "name": "Bluetooth Speaker 64",
    "category": "Home",
    "price": 3339.0,
    "stock": 94,
    "description": "High-quality product number 64 suitable for everyday use."
  },
  {
    "id": 65,
    "name": "Laptop Stand 65",
    "category": "Sports",
    "price": 3386.5,
    "stock": 10,
    "description": "High-quality product number 65 suitable for everyday use."
  },
  {
    "id": 66,
    "name": "Webcam 66",
    "category": "Grocery",
    "price": 3434.0,
    "stock": 17,
    "description": "High-quality product number 66 suitable for everyday use."
  },
  {
    "id": 67,
    "name": "Power Bank 67",
    "category": "Beauty",
    "price": 3481.5,
    "stock": 24,
    "description": "High-quality product number 67 suitable for everyday use."
  },
  {
    "id": 68,
    "name": "Desk Lamp 68",
    "category": "Toys",
    "price": 3529.0,
    "stock": 31,
    "description": "High-quality product number 68 suitable for everyday use."
  },
  {
    "id": 69,
    "name": "Notebook 69",
    "category": "Stationery",
    "price": 3576.5,
    "stock": 38,
    "description": "High-quality product number 69 suitable for everyday use."
  },
  {
    "id": 70,
    "name": "Water Bottle 70",
    "category": "Accessories",
    "price": 3624.0,
    "stock": 45,
    "description": "High-quality product number 70 suitable for everyday use."
  },
  {
    "id": 71,
    "name": "Wireless Mouse 71",
    "category": "Electronics",
    "price": 3671.5,
    "stock": 52,
    "description": "High-quality product number 71 suitable for everyday use."
  },
  {
    "id": 72,
    "name": "Mechanical Keyboard 72",
    "category": "Books",
    "price": 3719.0,
    "stock": 59,
    "description": "High-quality product number 72 suitable for everyday use."
  },
  {
    "id": 73,
    "name": "USB-C Hub 73",
    "category": "Clothing",
    "price": 3766.5,
    "stock": 66,
    "description": "High-quality product number 73 suitable for everyday use."
  },
  {
    "id": 74,
    "name": "Bluetooth Speaker 74",
    "category": "Home",
    "price": 3814.0,
    "stock": 73,
    "description": "High-quality product number 74 suitable for everyday use."
  },
  {
    "id": 75,
    "name": "Laptop Stand 75",
    "category": "Sports",
    "price": 3861.5,
    "stock": 80,
    "description": "High-quality product number 75 suitable for everyday use."
  },
  {
    "id": 76,
    "name": "Webcam 76",
    "category": "Grocery",
    "price": 3909.0,
    "stock": 87,
    "description": "High-quality product number 76 suitable for everyday use."
  },
  {
    "id": 77,
    "name": "Power Bank 77",
    "category": "Beauty",
    "price": 3956.5,
    "stock": 94,
    "description": "High-quality product number 77 suitable for everyday use."
  },
  {
    "id": 78,
    "name": "Desk Lamp 78",
    "category": "Toys",
    "price": 4004.0,
    "stock": 10,
    "description": "High-quality product number 78 suitable for everyday use."
  },
  {
    "id": 79,
    "name": "Notebook 79",
    "category": "Stationery",
    "price": 4051.5,
    "stock": 17,
    "description": "High-quality product number 79 suitable for everyday use."
  },
  {
    "id": 80,
    "name": "Water Bottle 80",
    "category": "Accessories",
    "price": 4099.0,
    "stock": 24,
    "description": "High-quality product number 80 suitable for everyday use."
  },
  {
    "id": 81,
    "name": "Wireless Mouse 81",
    "category": "Electronics",
    "price": 4146.5,
    "stock": 31,
    "description": "High-quality product number 81 suitable for everyday use."
  },
  {
    "id": 82,
    "name": "Mechanical Keyboard 82",
    "category": "Books",
    "price": 4194.0,
    "stock": 38,
    "description": "High-quality product number 82 suitable for everyday use."
  },
  {
    "id": 83,
    "name": "USB-C Hub 83",
    "category": "Clothing",
    "price": 4241.5,
    "stock": 45,
    "description": "High-quality product number 83 suitable for everyday use."
  },
  {
    "id": 84,
    "name": "Bluetooth Speaker 84",
    "category": "Home",
    "price": 4289.0,
    "stock": 52,
    "description": "High-quality product number 84 suitable for everyday use."
  },
  {
    "id": 85,
    "name": "Laptop Stand 85",
    "category": "Sports",
    "price": 4336.5,
    "stock": 59,
    "description": "High-quality product number 85 suitable for everyday use."
  },
  {
    "id": 86,
    "name": "Webcam 86",
    "category": "Grocery",
    "price": 4384.0,
    "stock": 66,
    "description": "High-quality product number 86 suitable for everyday use."
  },
  {
    "id": 87,
    "name": "Power Bank 87",
    "category": "Beauty",
    "price": 4431.5,
    "stock": 73,
    "description": "High-quality product number 87 suitable for everyday use."
  },
  {
    "id": 88,
    "name": "Desk Lamp 88",
    "category": "Toys",
    "price": 4479.0,
    "stock": 80,
    "description": "High-quality product number 88 suitable for everyday use."
  },
  {
    "id": 89,
    "name": "Notebook 89",
    "category": "Stationery",
    "price": 4526.5,
    "stock": 87,
    "description": "High-quality product number 89 suitable for everyday use."
  },
  {
    "id": 90,
    "name": "Water Bottle 90",
    "category": "Accessories",
    "price": 4574.0,
    "stock": 94,
    "description": "High-quality product number 90 suitable for everyday use."
  },
  {
    "id": 91,
    "name": "Wireless Mouse 91",
    "category": "Electronics",
    "price": 4621.5,
    "stock": 10,
    "description": "High-quality product number 91 suitable for everyday use."
  },
  {
    "id": 92,
    "name": "Mechanical Keyboard 92",
    "category": "Books",
    "price": 4669.0,
    "stock": 17,
    "description": "High-quality product number 92 suitable for everyday use."
  },
  {
    "id": 93,
    "name": "USB-C Hub 93",
    "category": "Clothing",
    "price": 4716.5,
    "stock": 24,
    "description": "High-quality product number 93 suitable for everyday use."
  },
  {
    "id": 94,
    "name": "Bluetooth Speaker 94",
    "category": "Home",
    "price": 4764.0,
    "stock": 31,
    "description": "High-quality product number 94 suitable for everyday use."
  },
  {
    "id": 95,
    "name": "Laptop Stand 95",
    "category": "Sports",
    "price": 311.5,
    "stock": 38,
    "description": "High-quality product number 95 suitable for everyday use."
  },
  {
    "id": 96,
    "name": "Webcam 96",
    "category": "Grocery",
    "price": 359.0,
    "stock": 45,
    "description": "High-quality product number 96 suitable for everyday use."
  },
  {
    "id": 97,
    "name": "Power Bank 97",
    "category": "Beauty",
    "price": 406.5,
    "stock": 52,
    "description": "High-quality product number 97 suitable for everyday use."
  },
  {
    "id": 98,
    "name": "Desk Lamp 98",
    "category": "Toys",
    "price": 454.0,
    "stock": 59,
    "description": "High-quality product number 98 suitable for everyday use."
  },
  {
    "id": 99,
    "name": "Notebook 99",
    "category": "Stationery",
    "price": 501.5,
    "stock": 66,
    "description": "High-quality product number 99 suitable for everyday use."
  },
  {
    "id": 100,
    "name": "Water Bottle 100",
    "category": "Accessories",
    "price": 549.0,
    "stock": 73,
    "description": "High-quality product number 100 suitable for everyday use."
  }
];

app.get("/", (req, res) => {
    res.json({
        message: "Products REST API is running",
        endpoints: {
            allProducts: "GET /products",
            singleProduct: "GET /products/:id",
            addProduct: "POST /products",
            updateProduct: "PUT /products/:id",
            deleteProduct: "DELETE /products/:id"
        }
    });
});

app.get("/products", (req, res) => {
    res.json(products);
});

app.get("/products/:id", (req, res) => {
    const id = Number(req.params.id);
    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
});

app.post("/products", (req, res) => {
    const { name, category, price, stock, description } = req.body;

    if (!name || !category || price === undefined || stock === undefined) {
        return res.status(400).json({
            message: "name, category, price and stock are required"
        });
    }

    const newProduct = {
        id: products.length ? Math.max(...products.map(p => p.id)) + 1 : 1,
        name,
        category,
        price: Number(price),
        stock: Number(stock),
        description: description || ""
    };

    products.push(newProduct);

    res.status(201).json({
        message: "Product added successfully",
        product: newProduct
    });
});

app.put("/products/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Product not found" });
    }

    const { name, category, price, stock, description } = req.body;

    products[index] = {
        ...products[index],
        ...(name !== undefined && { name }),
        ...(category !== undefined && { category }),
        ...(price !== undefined && { price: Number(price) }),
        ...(stock !== undefined && { stock: Number(stock) }),
        ...(description !== undefined && { description })
    };

    res.json({
        message: "Product updated successfully",
        product: products[index]
    });
});

app.delete("/products/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Product not found" });
    }

    const deletedProduct = products.splice(index, 1)[0];

    res.json({
        message: "Product deleted successfully",
        product: deletedProduct
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
