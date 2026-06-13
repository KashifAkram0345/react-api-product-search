import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const products = [
  { id: 1, name: "Wooden Chair", price: 2500, category: "Furniture" },
  { id: 2, name: " WoodenTable", price: 5500, category: "Furniture" },
  { id: 3, name: "Gaming Mouse", price: 1800, category: "Electronics" },
  { id: 4, name: "Mechanical Keyboard", price: 4500, category: "Electronics" },
  { id: 5, name: "Wooden Shelf", price: 3200, category: "Furniture" },
];

app.get("/api/products", (req, res) => {
  try {
    const search = req.query.search?.toLowerCase() || "";

    const filteredProducts = products.filter((product) =>
      product.name.toLowerCase().includes(search)
    );

    res.status(200).json(filteredProducts);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});