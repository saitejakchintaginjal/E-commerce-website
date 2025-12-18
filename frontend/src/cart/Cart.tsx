/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Cart() {
  const [cart, setCart] = useState<any>(null);

  useEffect(() => {
    api.get("/cart/").then((res) => setCart(res.data));
  }, []);

  return (
    <div className="container mt-4">
      <h3>Cart</h3>
      {cart?.items.map((item: any) => (
        <div key={item.id}>
          Variant ID: {item.variant_id} | Qty: {item.quantity}
        </div>
      ))}
    </div>
  );
}
