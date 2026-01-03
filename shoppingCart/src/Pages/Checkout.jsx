import { useDispatch } from "react-redux";
import { clearCart } from "../Redux/CartSlice";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(clearCart());
  }, [dispatch]);

  return (
    <>
      <h2>Order Placed Successfully</h2>
      <button onClick={() => navigate("/")}>
        Continue Shopping
      </button>
    </>
  );
};

export default Checkout;
