import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "../Redux/CartSlice";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cartItems = useSelector(state => state.cart.items);
  const inCart = cartItems.some(i => i.id === product.id);

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      style={{
        border: "1px solid black",
        padding: "15px",
        margin: "10px",
        cursor: "pointer",
        width: "200px"
      }}
    >
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>

      {inCart ? (
        <div style={{ display: "flex", gap: "10px" }}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              dispatch(addToCart(product)); // increment
            }}
          >
            +
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              dispatch(removeFromCart(product.id)); // remove
            }}
          >
            Remove
          </button>
        </div>
      ) : (
        <button
          onClick={(e) => {
            e.stopPropagation();
            dispatch(addToCart(product)); // first add
          }}
        >
          Add to Cart
        </button>
      )}
    </div>
  );
};

export default ProductCard;
