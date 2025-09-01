import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { LoadingSpinner, Alert } from "../components/UI";
import { productService } from "../services/apiService";
import { useCart } from "../hooks/useCart";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../contexts/ToastContext";

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const { showSuccess, showError, showWarning } = useToast();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await productService.getProducts();
      setFeaturedProducts(data.slice(0, 4));
    } catch (err) {
      console.error("Error fetching products:", err);
      setError("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (productId) => {
    if (!isAuthenticated) {
      showWarning("Please log in to add items to cart");
      return;
    }

    try {
      const result = await addToCart(productId, 1);
      if (result.success) {
        showSuccess("Item added to cart successfully!");
      } else {
        showError(result.error || "Failed to add item to cart");
      }
    } catch (err) {
      showError("Failed to add item to cart");
      console.error("Add to cart error:", err);
    }
  };

  const handleSubscribe = async (e) => {
    e.preventDefault();

    if (!email) {
      showWarning("Please enter your email address");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showError("Please enter a valid email address");
      return;
    }

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      showSuccess("Successfully subscribed to newsletter!");
      setEmail("");
    } catch (err) {
      showError("Failed to subscribe. Please try again.");
      console.error("Newsletter subscription error:", err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-base-200 to-base-300">
        <div className="text-center">
          <LoadingSpinner size="large" />
          <p className="mt-4 text-lg font-medium">
            Loading amazing products...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 flex items-center min-h-screen">
          <div className="text-center w-full">
            <div className="space-y-8 mb-12">
              <div className="inline-flex items-center px-4 py-2 bg-blue-500/10 backdrop-blur-sm border border-blue-500/20 rounded-full">
                <svg
                  className="w-4 h-4 text-blue-400 mr-2"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-blue-100 text-sm font-medium">
                  Trusted by 10,000+ gamers worldwide
                </span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight max-w-5xl mx-auto">
                Discover
                <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Epic Gaming
                </span>
                Adventures
              </h1>

              <p className="text-xl sm:text-2xl text-blue-100/80 max-w-3xl mx-auto leading-relaxed font-light">
                Dive into the ultimate gaming experience with our curated
                collection of games, accessories, and more.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <Link
                to="/products"
                className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <span className="flex items-center">
                  Shop Games
                  <svg
                    className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </span>
              </Link>
              <Link
                to="/products"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/20 text-white hover:bg-white/20 hover:border-white/40 font-semibold rounded-2xl transition-all duration-300"
              >
                Explore Categories
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  10K+
                </div>
                <div className="text-sm text-blue-200 font-medium">
                  Happy Gamers
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  500+
                </div>
                <div className="text-sm text-blue-200 font-medium">
                  Awesome Games
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  99%
                </div>
                <div className="text-sm text-blue-200 font-medium">
                  Satisfaction Rate
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg
            className="w-6 h-6 text-white/60"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </section>

      <section className="py-32 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 right-20 w-64 h-64 bg-blue-50 rounded-full opacity-50"></div>
          <div className="absolute bottom-20 left-20 w-48 h-48 bg-purple-50 rounded-full opacity-50"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-full mb-6">
              <span className="text-blue-600 text-sm font-semibold">
                Why Choose Us
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6 max-w-3xl mx-auto leading-tight">
              Experience Shopping
              <span className="block text-blue-600">Redefined</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Discover what makes us the preferred choice for discerning
              customers worldwide
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            <div className="group relative">
              <div className="bg-gradient-to-br from-white to-blue-50/50 p-8 rounded-3xl shadow-sm border border-blue-100/50 hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">
                  Free Worldwide Shipping
                </h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  Complimentary express shipping on all orders over $50. Fast,
                  secure delivery to your doorstep, anywhere in the world.
                </p>
                <div className="mt-6 text-blue-600 font-semibold text-sm flex items-center">
                  Learn more
                  <svg
                    className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="group relative">
              <div className="bg-gradient-to-br from-white to-emerald-50/50 p-8 rounded-3xl shadow-sm border border-emerald-100/50 hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">
                  Quality Guarantee
                </h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  30-day money-back guarantee on all products. Premium quality
                  you can trust, backed by our commitment to excellence.
                </p>
                <div className="mt-6 text-emerald-600 font-semibold text-sm flex items-center">
                  Learn more
                  <svg
                    className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="group relative">
              <div className="bg-gradient-to-br from-white to-purple-50/50 p-8 rounded-3xl shadow-sm border border-purple-100/50 hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">
                  24/7 Expert Support
                </h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  Round-the-clock customer support through chat, email, or
                  phone. Our experts are always ready to assist you.
                </p>
                <div className="mt-6 text-purple-600 font-semibold text-sm flex items-center">
                  Learn more
                  <svg
                    className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-gradient-to-br from-slate-50 to-blue-50/30 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full mb-6">
              <span className="text-blue-700 text-sm font-semibold">
                Featured Collection
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6 max-w-4xl mx-auto leading-tight">
              Handpicked for You
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Discover our carefully curated selection of premium products,
              chosen for their exceptional quality and innovative design
            </p>
          </div>

          {error && (
            <div className="max-w-2xl mx-auto mb-12">
              <div className="bg-red-50 border-l-4 border-red-400 p-6 rounded-lg">
                <div className="flex items-center">
                  <svg
                    className="h-6 w-6 text-red-400 mr-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                    />
                  </svg>
                  <p className="text-red-700 font-medium">{error}</p>
                </div>
              </div>
            </div>
          )}

          {featuredProducts.length > 0 ? (
            <div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                {featuredProducts.slice(0, 3).map((product) => (
                  <div
                    key={product.productId || product.id}
                    className="group relative"
                  >
                    <div className="bg-white rounded-3xl shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-100 hover:-translate-y-3">
                      <div className="relative h-80 overflow-hidden">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        {product.discountPercentage > 0 && (
                          <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                            -{product.discountPercentage}%
                          </div>
                        )}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                      </div>

                      <div className="p-8">
                        <div className="mb-3">
                          <span className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-700 text-sm font-semibold rounded-full">
                            {product.category}
                          </span>
                        </div>

                        <h3 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
                          {product.name}
                        </h3>

                        <p className="text-slate-600 mb-4 line-clamp-2 leading-relaxed">
                          {product.description}
                        </p>

                        {product.rating && (
                          <div className="flex items-center gap-2 mb-6">
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <svg
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < Math.floor(product.rating)
                                      ? "text-yellow-400"
                                      : "text-gray-300"
                                  }`}
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                              ))}
                            </div>
                            <span className="text-sm text-slate-500 font-medium">
                              {product.rating.toFixed(1)} / 5
                            </span>
                          </div>
                        )}

                        <div className="flex items-center justify-between mb-6">
                          <div className="flex items-center gap-2">
                            <span className="text-2xl font-bold text-slate-900">
                              $
                              {product.discountPercentage > 0
                                ? (
                                    product.price *
                                    (1 - product.discountPercentage / 100)
                                  ).toFixed(2)
                                : product.price.toFixed(2)}
                            </span>
                            {product.discountPercentage > 0 && (
                              <span className="text-lg line-through text-slate-400">
                                ${product.price.toFixed(2)}
                              </span>
                            )}
                          </div>
                        </div>

                        <button
                          onClick={() =>
                            handleAddToCart(product.productId || product.id)
                          }
                          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <Link
                  to="/products"
                  className="inline-flex items-center px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <span>View All Products</span>
                  <svg
                    className="w-5 h-5 ml-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-24 h-24 mx-auto mb-8 bg-slate-100 rounded-full flex items-center justify-center">
                <svg
                  className="w-12 h-12 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                No Products Available
              </h3>
              <p className="text-lg text-slate-600 max-w-md mx-auto">
                We're updating our inventory with amazing new products. Check
                back soon!
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="py-32 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <div className="mb-12">
            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6">
              <span className="text-blue-200 text-sm font-semibold">
                Stay Connected
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6 max-w-3xl mx-auto leading-tight">
              Get the Latest Updates
            </h2>
            <p className="text-xl text-blue-100/80 max-w-2xl mx-auto leading-relaxed">
              Subscribe to our newsletter for exclusive offers, new product
              launches, and style inspiration delivered directly to your inbox.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <form onSubmit={handleSubscribe}>
              <div className="flex flex-col sm:flex-row gap-4 p-2 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-transparent text-white placeholder:text-white/70 border-0 outline-none px-4 py-3 text-lg"
                />
                <button
                  type="submit"
                  className="bg-white text-slate-900 hover:bg-blue-50 font-semibold px-8 py-3 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg whitespace-nowrap"
                >
                  Subscribe Now
                </button>
              </div>
            </form>
            <p className="text-sm text-blue-200/70 mt-4">
              Join 10,000+ subscribers • No spam • Unsubscribe anytime
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
