import { useSelector, useDispatch } from "react-redux";
import { updateQuantity, removeFromCart } from "../Redux/CartSlice";
import { useContext } from "react";
import { UserContext } from "../Context/UserContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useContext(UserContext);

  if (cartItems.length === 0) {
    return <h3>Your cart is empty</h3>;
  }

  const total = cartItems.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0
  );

  return (
    <>
      <h2>{user.username}'s Cart</h2>

      {cartItems.map(item => (
        <div key={item.id}>
          <p>{item.name} - ₹{item.price}</p>
          <input
            type="number"
            value={item.quantity}
            min="1"
            onChange={e =>
              dispatch(
                updateQuantity({
                  id: item.id,
                  quantity: Number(e.target.value),
                })
              )
            }
          />
          <button onClick={() => dispatch(removeFromCart(item.id))}>
            Remove
          </button>
        </div>
      ))}

      <h3>Total: ₹{total}</h3>

      <button onClick={() => navigate("/checkout")}>Checkout</button>
    </>
  );
};

export default Cart;
