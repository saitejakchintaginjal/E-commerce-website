/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function ProductList() {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    api.get("/products/").then((res) => setProducts(res.data));
  }, []);

  return (
    <div className="container mt-4">
      <h3>Products</h3>
      {products.map((p) => (
        <div key={p.id} className="card mb-3">
          <div className="card-body">
            <h5>{p.name}</h5>
            {p.variants.map((v: any) => (
              <div key={v.id}>
                SKU: {v.sku} | Price: ₹{v.price} | Stock: {v.stock}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
