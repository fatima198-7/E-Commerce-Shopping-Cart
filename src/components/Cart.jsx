import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import {
  updateQuantity,
  removeFromCart,
  clearCart,
} from "../features/ShopCart/cartSlice";
import Navbar from "./Navbar";

function Cart() {
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.items);
  const totalPrice = useSelector((state) => state.cart.totalPrice);

  const dispatch = useDispatch();

  // Input values local state mn rkhna hai
  const [quantities, setQuantities] = useState({});
  useEffect(() => {
    const next = {};
    cartItems.forEach((i) => {
      next[i.id] = i.quantity;
    });
    setQuantities(next);
  }, [cartItems]);

  const handleUpdate = (id) => {
    dispatch(updateQuantity({ id, quantity: quantities[id] }));
  };

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  return (
    <>
      <Navbar />
      <div className="cart-page-container">
        <div className="cart-container">
          <h2>Your Cart</h2>

          {cartItems.length === 0 && <p>Your cart is empty.</p>}

          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.title} />
              <div className="cart-itm-detail">
                <h3>{item.title}</h3>
                <p>Price: ${item.price}</p>
                <div>
                  <input
                    type="number"
                    min="1"
                    value={quantities[item.id] ?? item.quantity}
                    onChange={(e) =>
                      setQuantities((prev) => ({
                        ...prev,
                        [item.id]: Number(e.target.value),
                      }))
                    }
                  />
                  <button onClick={() => handleUpdate(item.id)}>Update</button>
                  <button onClick={() => handleRemove(item.id)}>Remove</button>
                </div>
              </div>
            </div>
          ))}

          <div className="cart-total">
            <p>Total : ${totalPrice}</p>
          </div>

          <div className="cart-actions">
            <button onClick={() => dispatch(clearCart())}>Clear Cart</button>
            <button className="back-button" onClick={() => navigate("/")}>
              Back to Shopping
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cart;
