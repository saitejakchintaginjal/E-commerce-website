/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Orders() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    api.get("/orders/").then((res) => setOrders(res.data));
  }, []);

  return (
    <div className="container mt-4">
      <h3>My Orders</h3>
      {orders.map((o) => (
        <div key={o.id} className="card mb-2">
          <div className="card-body">
            Order #{o.id} | Total: ₹{o.total_amount}
          </div>
        </div>
      ))}
    </div>
  );
}
