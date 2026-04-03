import { useEffect, useState } from "react";
import { ORDER_API } from "../api";

export default function OrderList() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch(`${ORDER_API}/orders`)
      .then(res => res.json())
      .then(data => setOrders(data));
  }, []);

  return (
    <div>
      <h2>Orders</h2>

      {orders.map(order => (
        <div key={order.id} style={{ border: "1px solid blue", margin: 10 }}>
          <p>Order ID: {order.id}</p>
          <p>Product ID: {order.product_id}</p>
          <p>Quantity: {order.quantity}</p>
          <p>Total: ₹ {order.total_price}</p>
        </div>
      ))}
    </div>
  );
}