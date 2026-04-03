import { useEffect, useState } from "react";
import { PRODUCT_API } from "../api";

export default function ProductList({ onSelect }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(`${PRODUCT_API}/products`)
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <div>
      <h2>Products</h2>

      {products.map(product => (
        <div key={product.id} style={{ border: "1px solid gray", margin: 10 }}>
          <p>{product.name}</p>
          <p>₹ {product.price}</p>

          <button onClick={() => onSelect(product)}>
            Order
          </button>
        </div>
      ))}
    </div>
  );
}
