import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useContext } from "react";
import { UserContext } from "../Context/UserContext";

const Navbar = () => {
  const cartItems = useSelector(state => state.cart.items);
  const { user } = useContext(UserContext);

  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav style={{ display: "flex", gap: "20px", padding: "10px" }}>
      <Link to="/">Home</Link>
      <Link to="/cart">Cart ({itemCount})</Link>
      <Link to="/profile">{user.username}</Link>
    </nav>
  );
};

export default Navbar;
