import { useState } from "react";
import ProductList from "./components/ProductList";
import OrderForm from "./components/OrderForm";
import OrderList from "./components/OrderList";

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div>
      <h1>Microservices Shop</h1>

      <ProductList onSelect={setSelectedProduct} />

      <hr />

      <OrderForm product={selectedProduct} />

      <hr />

      <OrderList />
    </div>
  );
}

export default App;