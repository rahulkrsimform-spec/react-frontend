import { useState } from "react";
import { ORDER_API } from "../api";

export default function OrderForm({ product }) {
  const [quantity, setQuantity] = useState(1);

  if (!product) return <p>Select a product</p>;

  const handleOrder = async () => {
    const res = await fetch(`${ORDER_API}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        product_id: product.id,
        quantity: quantity
      })
    });

    const data = await res.json();
    alert("Order created!");
    console.log(data);
  };

  return (
    <div>
      <h2>Order: {product.name}</h2>

      <input
        type="number"
        value={quantity}
        onChange={e => setQuantity(e.target.value)}
      />

      <button onClick={handleOrder}>
        Place Order
      </button>
    </div>
  );
}
