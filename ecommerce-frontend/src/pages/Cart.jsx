import React from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Trash2,
  ShoppingBag,
  ArrowLeft,
  Shield,
  CreditCard,
} from "lucide-react";
import { useCart } from "../hooks/useCart";
import { useAuth } from "../hooks/useAuth";
import CartItem from "../components/CartItem";

const Cart = () => {
  const { items: cartItems, getCartItemCount, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    navigate("/checkout");
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  const getCartTotal = () => {
    return (cartItems || []).reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );
  };

  const calculateShipping = () => {
    return getCartTotal() >= 50 ? 0 : 9.99;
  };

  const calculateTax = () => {
    return getCartTotal() * 0.08;
  };

  const getFinalTotal = () => {
    return getCartTotal() + calculateShipping() + calculateTax();
  };

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-20">
            <div className="w-32 h-32 bg-gradient-to-br from-slate-100 to-slate-200 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg border border-slate-200">
              <ShoppingBag className="w-16 h-16 text-slate-400" />
            </div>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Your cart is empty
            </h2>
            <p className="text-xl text-slate-600 mb-10 max-w-md mx-auto leading-relaxed">
              Discover amazing products and start building your perfect
              collection
            </p>
            <Link
              to="/"
              className="group inline-flex items-center space-x-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl font-semibold text-lg"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span>Start Shopping</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
       
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-16">
          <div className="mb-8 lg:mb-0">
            <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 mb-4">
              Shopping Cart
            </h1>
            <p className="text-xl text-slate-600">
              {getCartItemCount()} item{getCartItemCount() !== 1 ? "s" : ""}{" "}
              ready for checkout
            </p>
          </div>
          <Link
            to="/"
            className="group inline-flex items-center space-x-3 text-blue-600 hover:text-blue-800 font-semibold text-lg transition-colors duration-200 bg-blue-50 hover:bg-blue-100 px-6 py-3 rounded-xl border border-blue-200"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span>Continue Shopping</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-12">
        
          <div className="xl:col-span-8">
            <div className="bg-white rounded-3xl shadow-lg border border-slate-200 overflow-hidden">
              <div className="px-10 py-8 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-slate-100">
                <h2 className="text-3xl font-bold text-slate-900 flex items-center">
                  <ShoppingBag className="w-8 h-8 mr-4 text-blue-600" />
                  Cart Items
                </h2>
              </div>

              <div className="p-10">
                <div className="space-y-8">
                  {(cartItems || []).map((item, index) => (
                    <div
                      key={item.product.id || index}
                      className="pb-8 border-b border-slate-100 last:border-b-0 last:pb-0"
                    >
                      <CartItem item={item} />
                    </div>
                  ))}
                </div>
              </div>

             
              <div className="px-10 py-8 bg-slate-50 border-t border-slate-200">
                <button
                  onClick={clearCart}
                  className="flex items-center space-x-3 px-8 py-4 bg-red-50 text-red-600 hover:bg-red-100 rounded-xl transition-all duration-200 font-semibold border border-red-200 hover:border-red-300 text-lg"
                >
                  <Trash2 className="w-5 h-5" />
                  <span>Clear Cart</span>
                </button>
              </div>
            </div>
          </div>

         
          <div className="xl:col-span-4">
            <div className="sticky top-8 space-y-8">
             
              <div className="bg-white rounded-3xl shadow-lg border border-slate-200 overflow-hidden">
                <div className="px-10 py-8 border-b border-slate-200 bg-gradient-to-r from-blue-50 to-indigo-50">
                  <h3 className="text-3xl font-bold text-slate-900">
                    Order Summary
                  </h3>
                </div>

                <div className="p-10">
                  <div className="space-y-6 mb-10">
                    <div className="flex justify-between items-center text-xl">
                      <span className="text-slate-600 font-medium">
                        Subtotal
                      </span>
                      <span className="font-semibold text-slate-900 text-xl">
                        {formatPrice(getCartTotal())}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-xl">
                      <span className="text-slate-600 font-medium">
                        Shipping
                      </span>
                      <span className="font-semibold">
                        {calculateShipping() === 0 ? (
                          <span className="text-green-600 font-bold text-xl">
                            Free
                          </span>
                        ) : (
                          <span className="text-slate-900 text-xl">
                            {formatPrice(calculateShipping())}
                          </span>
                        )}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-xl">
                      <span className="text-slate-600 font-medium">Tax</span>
                      <span className="font-semibold text-slate-900 text-xl">
                        {formatPrice(calculateTax())}
                      </span>
                    </div>

                    <hr className="border-slate-200 my-8" />

                    <div className="flex justify-between items-center">
                      <span className="text-slate-900 font-bold text-2xl">
                        Total
                      </span>
                      <span className="text-3xl font-bold text-slate-900">
                        {formatPrice(getFinalTotal())}
                      </span>
                    </div>
                  </div>

               
                  {getCartTotal() < 50 && (
                    <div className="mb-10 p-6 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-xl">
                      <div className="flex items-center space-x-4">
                        <div className="w-4 h-4 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full"></div>
                        <p className="text-base font-semibold text-yellow-800">
                          Add {formatPrice(50 - getCartTotal())} more for{" "}
                          <span className="font-bold">FREE SHIPPING!</span>
                        </p>
                      </div>
                    </div>
                  )}

                
                  <button
                    onClick={handleCheckout}
                    className="w-full flex items-center justify-center space-x-4 py-5 px-8 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-xl"
                  >
                    <CreditCard className="w-6 h-6" />
                    <span>Proceed to Checkout →</span>
                  </button>

                  {!isAuthenticated && (
                    <p className="text-base text-slate-500 text-center mt-6 bg-slate-50 p-4 rounded-xl font-medium">
                      Please log in to complete your purchase
                    </p>
                  )}
                </div>
              </div>

            
              <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-8">
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Shield className="w-10 h-10 text-green-600" />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-3 text-xl">
                    Secure Checkout
                  </h4>
                  <p className="text-base text-slate-600 leading-relaxed">
                    Your payment information is encrypted and secure. We protect
                    your privacy with industry-leading security.
                  </p>
                </div>
              </div>

             
              <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-8">
                <div className="grid grid-cols-2 gap-6 text-center">
                  <div className="p-4">
                    <div className="text-3xl font-bold text-blue-600 mb-2">
                      256-bit
                    </div>
                    <div className="text-sm text-slate-600 font-medium">
                      SSL Encryption
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="text-3xl font-bold text-green-600 mb-2">
                      24/7
                    </div>
                    <div className="text-sm text-slate-600 font-medium">
                      Customer Support
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
