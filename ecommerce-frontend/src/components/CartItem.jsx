import React from "react";
import { Trash2, Plus, Minus, Package } from "lucide-react";
import { useCart } from "../hooks/useCart";
import easyGamesLogo from "../images/EasyGames.png";

const CartItem = ({ item }) => {
  const { updateCartItem, removeFromCart } = useCart();

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(item.cartItemId);
    } else {
      updateCartItem(item.cartItemId, newQuantity);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  const getDiscountedPrice = () => {
    if (
      item.product.discountPercentage &&
      item.product.discountPercentage > 0
    ) {
      return item.product.price * (1 - item.product.discountPercentage / 100);
    }
    return item.product.price;
  };

  const itemPrice = getDiscountedPrice();
  const totalPrice = itemPrice * item.quantity;
  const stockQuantity = item.product.stock || item.product.stockQuantity || 0;

  return (
    <div className="flex flex-col lg:flex-row lg:items-start space-y-6 lg:space-y-0 lg:space-x-8 p-8 bg-gradient-to-r from-white to-slate-50 rounded-3xl border border-slate-200 hover:shadow-xl transition-all duration-300">
     
      <div className="flex-shrink-0">
        <div className="relative">
          <img
            src={item.product.imageUrl || easyGamesLogo}
            alt={item.product.name}
            className="w-40 h-40 object-cover rounded-2xl shadow-lg border border-slate-200"
            onError={(e) => {
              e.target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Crect width='160' height='160' fill='%23f1f5f9'/%3E%3Ctext x='80' y='80' font-family='Arial, sans-serif' font-size='16' fill='%2364748b' text-anchor='middle' dominant-baseline='middle'%3E${
                item.product.name || "Product"
              }%3C/text%3E%3C/svg%3E`;
            }}
          />
          {item.product.discountPercentage &&
            item.product.discountPercentage > 0 && (
              <div className="absolute -top-3 -right-3 bg-red-500 text-white text-sm font-bold px-3 py-2 rounded-full shadow-lg">
                -{item.product.discountPercentage}%
              </div>
            )}
        </div>

     
        <div className="lg:hidden mt-4">
          <div className="flex items-center justify-center space-x-4 bg-slate-100 rounded-2xl p-3">
            <button
              onClick={() => handleQuantityChange(item.quantity - 1)}
              disabled={item.quantity <= 1}
              className={`p-3 rounded-xl transition-all duration-200 ${
                item.quantity <= 1
                  ? "text-slate-300 cursor-not-allowed"
                  : "text-slate-600 hover:bg-white hover:text-blue-600 hover:shadow-md"
              }`}
            >
              <Minus className="w-5 h-5" />
            </button>

            <span className="w-16 text-center font-bold text-xl text-slate-900 bg-white px-4 py-2 rounded-xl shadow-sm">
              {item.quantity}
            </span>

            <button
              onClick={() => handleQuantityChange(item.quantity + 1)}
              disabled={stockQuantity > 0 && item.quantity >= stockQuantity}
              className={`p-3 rounded-xl transition-all duration-200 ${
                stockQuantity > 0 && item.quantity >= stockQuantity
                  ? "text-slate-300 cursor-not-allowed"
                  : "text-slate-600 hover:bg-white hover:text-blue-600 hover:shadow-md"
              }`}
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

     
      <div className="flex-1 min-w-0">
        <h3 className="text-2xl font-bold text-slate-900 mb-4 line-clamp-2">
          {item.product.name}
        </h3>

        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="inline-flex items-center space-x-2 text-base font-medium text-blue-700 bg-blue-100 px-4 py-2 rounded-full">
            <Package className="w-4 h-4" />
            <span>{item.product.category}</span>
          </span>
          {stockQuantity > 0 && stockQuantity <= 5 && (
            <span className="text-base font-medium text-orange-700 bg-orange-100 px-4 py-2 rounded-full">
              Only {stockQuantity} left
            </span>
          )}
        </div>

       
        <div className="flex items-baseline space-x-3 mb-4">
          <span className="text-3xl font-bold text-slate-900">
            {formatPrice(itemPrice)}
          </span>
          {item.product.discountPercentage &&
            item.product.discountPercentage > 0 && (
              <span className="text-xl text-slate-500 line-through">
                {formatPrice(item.product.price)}
              </span>
            )}
        </div>

      
        {item.product.description && (
          <p className="text-base text-slate-600 line-clamp-2 mb-4">
            {item.product.description}
          </p>
        )}

       
        {item.quantity > stockQuantity && stockQuantity > 0 && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl">
            <p className="text-base font-medium text-red-700 flex items-center">
              <svg
                className="w-5 h-5 mr-3"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              Limited stock: Only {stockQuantity} available
            </p>
          </div>
        )}
      </div>

    
      <div className="flex flex-col lg:flex-row lg:items-center space-y-6 lg:space-y-0 lg:space-x-8">
      
        <div className="hidden lg:flex items-center justify-center space-x-4 bg-slate-100 rounded-2xl p-3">
          <button
            onClick={() => handleQuantityChange(item.quantity - 1)}
            disabled={item.quantity <= 1}
            className={`p-3 rounded-xl transition-all duration-200 ${
              item.quantity <= 1
                ? "text-slate-300 cursor-not-allowed"
                : "text-slate-600 hover:bg-white hover:text-blue-600 hover:shadow-md"
            }`}
          >
            <Minus className="w-5 h-5" />
          </button>

          <span className="w-16 text-center font-bold text-xl text-slate-900 bg-white px-4 py-2 rounded-xl shadow-sm">
            {item.quantity}
          </span>

          <button
            onClick={() => handleQuantityChange(item.quantity + 1)}
            disabled={stockQuantity > 0 && item.quantity >= stockQuantity}
            className={`p-3 rounded-xl transition-all duration-200 ${
              stockQuantity > 0 && item.quantity >= stockQuantity
                ? "text-slate-300 cursor-not-allowed"
                : "text-slate-600 hover:bg-white hover:text-blue-600 hover:shadow-md"
            }`}
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

    
        <div className="text-center lg:text-right min-w-0">
          <p className="text-3xl font-bold text-slate-900 mb-2">
            {formatPrice(totalPrice)}
          </p>
          <p className="text-base text-slate-500">
            {item.quantity} × {formatPrice(itemPrice)}
          </p>
        </div>

     
        <button
          onClick={() => removeFromCart(item.cartItemId)}
          className="self-center p-4 text-red-500 hover:bg-red-50 rounded-2xl transition-all duration-300 hover:scale-110 group border border-red-200 hover:border-red-300 shadow-sm hover:shadow-md"
          title="Remove from cart"
        >
          <Trash2 className="w-6 h-6 group-hover:scale-110 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
