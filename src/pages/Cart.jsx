// src/pages/Cart.jsx
import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart, addToCart, removeFromCart } = useContext(CartContext);

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return <p className="text-center mt-10 text-lg">Your cart is empty.</p>;
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>
      <div className="space-y-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex flex-col md:flex-row items-center border rounded p-4 gap-4"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-32 h-32 object-contain"
            />
            <div className="flex-1 flex flex-col gap-2">
              <h2 className="font-bold text-lg">{item.title}</h2>
              <p className="text-gray-700">Price: ${item.price}</p>
              <p className="text-gray-700">Quantity: {item.quantity}</p>

              <div className="flex gap-2">
                <button
                  onClick={() => addToCart(item)}
                  className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                >
                  +
                </button>
                <button
                  onClick={() =>
                    item.quantity > 1
                      ? addToCart({ ...item, quantity: 0 }) // Increase handled separately
                      : removeFromCart(item.id)
                  }
                  className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                >
                  -
                </button>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="bg-gray-600 text-white px-3 py-1 rounded hover:bg-gray-700"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 text-right text-xl font-bold">
        Total: ${totalPrice.toFixed(2)}
      </div>

      <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
        Proceed to Checkout
      </button>
    </div>
  );
};

export default Cart;