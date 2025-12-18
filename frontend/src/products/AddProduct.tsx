import { useState } from "react";
import api from "../api/axios";

export default function AddProduct() {
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  const handleAdd = async () => {
    await api.post("/products/", {
      name,
      description: "",
      variants: [
        {
          sku,
          price,
          stock,
        },
      ],
    });
    alert("Product created");
  };

  return (
    <div className="container mt-4 col-5">
      <h3>Add Product</h3>
      <input
        className="form-control mb-2"
        placeholder="Product Name"
        onChange={(e) => setName(e.target.value)}
      />
      <input
        className="form-control mb-2"
        placeholder="SKU"
        onChange={(e) => setSku(e.target.value)}
      />
      <input
        className="form-control mb-2"
        placeholder="Price"
        onChange={(e) => setPrice(e.target.value)}
      />
      <input
        className="form-control mb-2"
        placeholder="Stock"
        onChange={(e) => setStock(e.target.value)}
      />
      <button className="btn btn-success w-100" onClick={handleAdd}>
        Create
      </button>
    </div>
  );
}
