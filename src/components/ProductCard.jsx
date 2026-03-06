import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="border rounded-lg p-4 flex flex-col items-center hover:shadow-lg transition shadow-sm">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-48 object-contain mb-4"
      />
      <h2 className="text-lg font-semibold text-center mb-2">{product.title}</h2>
      <p className="text-gray-800 font-bold mb-3">${product.price}</p>
      <div className="flex gap-2 w-full">
        <Link
          to={`/product/${product.id}`}
          className="flex-1 text-center bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded"
        >
          View Details
        </Link>
        <button
          onClick={() => addToCart(product)}
          className="flex-1 text-center bg-green-500 hover:bg-green-600 text-white px-2 py-1 rounded"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;