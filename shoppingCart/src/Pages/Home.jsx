import { useState, useEffect, useContext } from "react";
import { useSelector } from "react-redux";
import { UserContext } from "../Context/UserContext";
import productsData from "../Data/Porduct";
import ProductCard from "../Components/ProductCard";

const Home = () => {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const cartItems = useSelector(state => state.cart.items);
  const { user } = useContext(UserContext);

  useEffect(() => {
    setProducts(productsData);
  }, []);

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <>
      <h2>Welcome, {user.username}</h2>

      <input
        placeholder="Search products"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <p>
        Cart Items: {cartItems.length} | Total: ₹{totalPrice}
      </p>

      {filteredProducts.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </>
  );
};

export default Home;
