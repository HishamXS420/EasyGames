import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CreditCard,
  MapPin,
  User,
  Mail,
  Phone,
  Lock,
  ArrowLeft,
  Check,
  Truck,
  Shield,
  Calendar,
} from "lucide-react";
import { useCart } from "../hooks/useCart";
import { useAuth } from "../hooks/useAuth";
import { orderService } from "../services/apiService";

const Checkout = () => {
  const { items: cartItems, clearCart, getCartItemCount } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderTotal, setOrderTotal] = useState(0);
  const [formData, setFormData] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.email || "",
    phone: "",

    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "Australia",

    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardName: "",

    saveInfo: false,
    newsletter: false,
  });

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

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const finalTotal = getFinalTotal();
    setOrderTotal(finalTotal);

    try {
      const shippingAddressString = `${formData.firstName} ${formData.lastName}\n${formData.address}\n${formData.city}, ${formData.state} ${formData.zipCode}\n${formData.country}\nEmail: ${formData.email}\nPhone: ${formData.phone}`;

      const orderData = {
        shippingAddress: shippingAddressString,
        notes: `Order placed via website. Payment method: Credit Card`,
        orderItems: cartItems.map((item) => ({
          productId: item.product.productId,
          quantity: item.quantity,
        })),
      };

      await orderService.createOrder(orderData);

      await clearCart();
      setOrderPlaced(true);

      setTimeout(() => {
        navigate("/");
      }, 3000);
    } catch (error) {
      console.error("Order processing error:", error);

      alert("Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-32 h-32 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl">
            <Check className="w-16 h-16 text-white" />
          </div>
          <h1 className="text-5xl font-bold text-slate-900 mb-6">
            Order Placed Successfully!
          </h1>
          <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Thank you for your purchase. Your order is being processed and
            you'll receive a confirmation email shortly.
          </p>

          <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-8 mb-10">
            <h3 className="text-2xl font-semibold text-slate-900 mb-6">
              Order Summary
            </h3>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center text-lg">
                <span className="text-slate-600">Subtotal</span>
                <span className="font-semibold text-slate-900">
                  {formatPrice(
                    orderTotal -
                      (orderTotal >= 50 ? 0 : 9.99) -
                      (orderTotal - (orderTotal >= 50 ? 0 : 9.99)) * 0.08
                  )}
                </span>
              </div>
              <div className="flex justify-between items-center text-lg">
                <span className="text-slate-600">Shipping</span>
                <span className="font-semibold">
                  {orderTotal >= 50 ? (
                    <span className="text-green-600">Free</span>
                  ) : (
                    formatPrice(9.99)
                  )}
                </span>
              </div>
              <div className="flex justify-between items-center text-lg">
                <span className="text-slate-600">Tax</span>
                <span className="font-semibold text-slate-900">
                  {formatPrice(
                    (orderTotal - (orderTotal >= 50 ? 0 : 9.99)) * 0.08
                  )}
                </span>
              </div>
              <hr className="border-slate-200 my-4" />
              <div className="flex justify-between items-center text-2xl">
                <span className="text-slate-900 font-bold">Total Amount</span>
                <span className="font-bold text-green-600">
                  {formatPrice(orderTotal)}
                </span>
              </div>
            </div>
          </div>

          <p className="text-lg text-slate-500 mb-4">
            Redirecting to home page in a few seconds...
          </p>
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-6 w-6 border-2 border-green-600 border-t-transparent"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!cartItems || cartItems.length === 0) {
    navigate("/cart");
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-5xl font-bold text-slate-900 mb-4">Checkout</h1>
            <p className="text-xl text-slate-600">
              {getCartItemCount()} item{getCartItemCount() !== 1 ? "s" : ""}{" "}
              ready for purchase
            </p>
          </div>
          <button
            onClick={() => navigate("/cart")}
            className="flex items-center space-x-3 text-blue-600 hover:text-blue-800 font-semibold transition-colors bg-blue-50 hover:bg-blue-100 px-6 py-3 rounded-xl border border-blue-200"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Cart</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8">
            <form onSubmit={handleSubmit} className="space-y-10">
              <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-10">
                <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center">
                  <User className="w-8 h-8 mr-4 text-blue-600" />
                  Billing Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">
                      First Name
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-5 py-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-5 py-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-5 py-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-5 py-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-lg"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-10">
                <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center">
                  <MapPin className="w-8 h-8 mr-4 text-blue-600" />
                  Shipping Address
                </h2>
                <div className="space-y-8">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">
                      Street Address
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      className="w-full px-5 py-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-lg"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-3">
                        City
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                        className="w-full px-5 py-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-3">
                        State
                      </label>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        required
                        className="w-full px-5 py-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-3">
                        ZIP Code
                      </label>
                      <input
                        type="text"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        required
                        className="w-full px-5 py-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-lg"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Information */}
              <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-10">
                <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center">
                  <CreditCard className="w-8 h-8 mr-4 text-blue-600" />
                  Payment Information
                </h2>
                <div className="space-y-8">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">
                      Card Number
                    </label>
                    <input
                      type="text"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      placeholder="1234 5678 9012 3456"
                      required
                      className="w-full px-5 py-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-lg"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-3">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        name="expiryDate"
                        value={formData.expiryDate}
                        onChange={handleInputChange}
                        placeholder="MM/YY"
                        required
                        className="w-full px-5 py-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-3">
                        CVV
                      </label>
                      <input
                        type="text"
                        name="cvv"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        placeholder="123"
                        required
                        className="w-full px-5 py-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-3">
                        Cardholder Name
                      </label>
                      <input
                        type="text"
                        name="cardName"
                        value={formData.cardName}
                        onChange={handleInputChange}
                        required
                        className="w-full px-5 py-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-lg"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-10">
                <div className="space-y-6">
                  <label className="flex items-center space-x-4">
                    <input
                      type="checkbox"
                      name="saveInfo"
                      checked={formData.saveInfo}
                      onChange={handleInputChange}
                      className="w-6 h-6 text-blue-600 border-slate-300 rounded focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="text-slate-700 font-medium text-lg">
                      Save this information for faster checkout next time
                    </span>
                  </label>
                  <label className="flex items-center space-x-4">
                    <input
                      type="checkbox"
                      name="newsletter"
                      checked={formData.newsletter}
                      onChange={handleInputChange}
                      className="w-6 h-6 text-blue-600 border-slate-300 rounded focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="text-slate-700 font-medium text-lg">
                      Subscribe to our newsletter for exclusive offers
                    </span>
                  </label>
                </div>
              </div>
            </form>
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-8 space-y-8">
              <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">
                  Order Items
                </h3>
                <div className="space-y-6 max-h-80 overflow-y-auto pr-2">
                  {(cartItems || []).map((item, index) => (
                    <div
                      key={item.product.id || index}
                      className="flex items-center space-x-4 p-4 bg-slate-50 rounded-xl border border-slate-100"
                    >
                      <img
                        src={item.product.imageUrl || "/api/placeholder/80/80"}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover rounded-xl border border-slate-200 shadow-sm"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-base font-semibold text-slate-900 truncate mb-1">
                          {item.product.name}
                        </h4>
                        <p className="text-sm text-slate-600">
                          Qty: {item.quantity} ×{" "}
                          {formatPrice(item.product.price)}
                        </p>
                      </div>
                      <div className="text-base font-bold text-slate-900">
                        {formatPrice(item.product.price * item.quantity)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">
                  Order Summary
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-slate-600 font-medium">Subtotal</span>
                    <span className="font-semibold text-slate-900">
                      {formatPrice(getCartTotal())}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-slate-600 font-medium">Shipping</span>
                    <span className="font-semibold">
                      {calculateShipping() === 0 ? (
                        <span className="text-green-600 font-bold">Free</span>
                      ) : (
                        formatPrice(calculateShipping())
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-slate-600 font-medium">Tax</span>
                    <span className="font-semibold text-slate-900">
                      {formatPrice(calculateTax())}
                    </span>
                  </div>
                  <hr className="border-slate-200 my-6" />
                  <div className="flex justify-between items-center text-xl">
                    <span className="font-bold text-slate-900">Total</span>
                    <span className="text-2xl font-bold text-slate-900">
                      {formatPrice(getFinalTotal())}
                    </span>
                  </div>
                </div>

                {/* Place Order Button */}
                <button
                  type="submit"
                  form="checkout-form"
                  onClick={handleSubmit}
                  disabled={loading}
                  className={`w-full mt-8 flex items-center justify-center space-x-4 py-5 px-8 rounded-xl font-bold text-xl transition-all duration-300 ${
                    loading
                      ? "bg-slate-400 cursor-not-allowed"
                      : "bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 transform hover:scale-105 shadow-lg hover:shadow-xl"
                  } text-white`}
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-6 w-6 border-2 border-white border-t-transparent"></div>
                      <span>Processing Order...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-6 h-6" />
                      <span>Place Order</span>
                    </>
                  )}
                </button>
              </div>

              {/* Security Features */}
              <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-8">
                <div className="grid grid-cols-1 gap-6">
                  <div className="flex items-center space-x-4">
                    <Shield className="w-6 h-6 text-green-600" />
                    <span className="text-base text-slate-700 font-medium">
                      Secure SSL encryption
                    </span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Truck className="w-6 h-6 text-blue-600" />
                    <span className="text-base text-slate-700 font-medium">
                      Free shipping on orders $50+
                    </span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Calendar className="w-6 h-6 text-purple-600" />
                    <span className="text-base text-slate-700 font-medium">
                      30-day money back guarantee
                    </span>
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

export default Checkout;
