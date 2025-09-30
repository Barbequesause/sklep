import "./App.css";
import { useState } from "react";
import { ProductItem } from "./ProductItem";



//glowne
function App() {
  const [cart, setCart] = useState([]);
  const [newProduct, setNewProduct] = useState("");

  const handleChange = (event) => {
    setNewProduct(event.target.value);
  };

  const addProduct = () => {
    if (newProduct.trim() === "") return;
    const product = {
      id: cart.length === 0 ? 1 : cart[cart.length - 1].id + 1,
      name: newProduct,
      bought: false,
    };
    setCart([...cart, product]);
    setNewProduct("");
  };

  const deleteProduct = (id) => {
    setCart(cart.filter((product) => product.id !== id));
  };

  const buyProduct = (id) => {
    setCart(
      cart.map((product) =>
        product.id === id ? { ...product, bought: !product.bought } : product
      )
    );
  };

//poka
  return (
    <>
    <h1>SUPER MEGA KOSZYK ZAKUPÓW</h1>
      <div className="addProduct">
        <input
          value={newProduct}
          onChange={handleChange}
          placeholder="Dodaj produkt..."
        />
        <button onClick={addProduct}>ADD</button>
      </div>

      <div className="list">
        {cart.map((product) => (
          <ProductItem
            key={product.id}
            id={product.id}
            name={product.name}
            bought={product.bought}
            deleteProduct={deleteProduct}
            buyProduct={buyProduct}
          />
        ))}
      </div>
    </>
  );
}







export default App;
