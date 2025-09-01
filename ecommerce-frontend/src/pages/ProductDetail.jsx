import React, { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Star,
  ShoppingCart,
  Heart,
  ArrowLeft,
  Truck,
  Shield,
  RotateCcw,
} from "lucide-react";
import { useCart } from "../hooks/useCart";
import { useAuth } from "../hooks/useAuth";
import { useWishlist } from "../contexts/WishlistContext";
import { productService } from "../services/apiService";
import { LoadingSpinner, Alert } from "../components/UI";
import { useToast } from "../contexts/ToastContext";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const { addToWishlist, isInWishlist } = useWishlist();
  const { showSuccess, showError } = useToast();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProduct = useCallback(async () => {
    if (!id || id === "undefined" || id === "null") {
      setError("Invalid product ID. Please check the URL and try again.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");
      console.log("Fetching product with ID:", id); 
      const data = await productService.getProduct(id);
      setProduct(data);
    } catch (err) {
      setError("Failed to load product details. Please try again later.");
      console.error("Error fetching product:", err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    try {
      const result = await addToCart(product.productId || product.id, 1);
      if (result.success) {
        showSuccess("Item added to cart successfully!");
      } else {
        showError(result.error || "Failed to add item to cart");
      }
    } catch (error) {
      showError("Failed to add item to cart");
      console.error("Add to cart error:", error);
    }
  };

  const handleAddToWishlist = () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    const productId = product.productId || product.id;
    if (isInWishlist(productId)) {
      showSuccess("Item is already in your wishlist!");
    } else {
      addToWishlist(product);
      showSuccess("Item added to wishlist!");
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  const getDiscountedPrice = () => {
    if (product.discountPercentage > 0) {
      return product.price * (1 - product.discountPercentage / 100);
    }
    return product.price;
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Star
          key="half"
          className="w-5 h-5 text-yellow-400 fill-current opacity-50"
        />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="w-5 h-5 text-gray-300" />);
    }

    return stars;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Alert type="error" message={error || "Product not found"} />
          <button
            onClick={() => navigate("/products")}
            className="mt-4 btn btn-primary"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <div className="container mx-auto max-w-7xl px-6 py-8 lg:py-12">
        <button
          onClick={() => navigate("/products")}
          className="flex items-center space-x-2 text-gray-600 hover:text-purple-600 mb-8 transition-colors duration-200"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back to Products</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div className="space-y-6">
            <div className="card bg-base-100 shadow-xl rounded-2xl overflow-hidden">
              <img
                src={product.imageUrl || "/api/placeholder/600/600"}
                alt={product.name}
                className="w-full h-96 lg:h-[500px] object-cover"
              />
            </div>
          </div>

          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-purple-600 bg-purple-50 px-4 py-2 rounded-full uppercase tracking-wider">
                {product.category}
              </span>
              <div className="flex space-x-2">
                {product.discountPercentage > 0 && (
                  <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    -{product.discountPercentage}% OFF
                  </span>
                )}
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight">
              {product.name}
            </h1>

            {product.rating && (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  {renderStars(product.rating)}
                </div>
                <span className="text-lg font-medium text-gray-600">
                  {product.rating.toFixed(1)} out of 5
                </span>
                <span className="text-gray-500">(124 reviews)</span>
              </div>
            )}

            <div className="flex items-center space-x-4">
              <span className="text-4xl font-bold text-gray-900">
                {formatPrice(getDiscountedPrice())}
              </span>
              {product.discountPercentage > 0 && (
                <span className="text-2xl text-gray-500 line-through">
                  {formatPrice(product.price)}
                </span>
              )}
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">
                Description
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                {product.description}
              </p>
            </div>

            <div className="space-y-4">
              <button
                onClick={handleAddToCart}
                disabled={product.stockQuantity === 0}
                className={`w-full flex items-center justify-center space-x-3 py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 btn ${
                  product.stockQuantity === 0
                    ? "btn-disabled"
                    : "btn-primary hover:scale-105"
                }`}
              >
                <ShoppingCart className="w-6 h-6" />
                <span>
                  {product.stockQuantity === 0 ? "Out of Stock" : "Add to Cart"}
                </span>
              </button>

              <button
                onClick={handleAddToWishlist}
                className="w-full flex items-center justify-center space-x-3 py-4 px-6 bg-gray-800 text-white rounded-xl font-bold text-lg hover:bg-gray-900 transition-all duration-300"
              >
                <Heart
                  className={`w-6 h-6 ${
                    isInWishlist(product.productId || product.id)
                      ? "fill-current text-red-500"
                      : ""
                  }`}
                />
                <span>
                  {isInWishlist(product.productId || product.id)
                    ? "In Wishlist"
                    : "Add to Wishlist"}
                </span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-gray-200">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Truck className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Free Shipping</h4>
                  <p className="text-sm text-gray-600">On orders over $50</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">
                    2 Year Warranty
                  </h4>
                  <p className="text-sm text-gray-600">Full protection</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <RotateCcw className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">
                    30-Day Returns
                  </h4>
                  <p className="text-sm text-gray-600">Easy returns</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
