import React from "react";
import { Star, ShoppingCart, Heart, Eye } from "lucide-react";
import { useCart } from "../hooks/useCart";
import { useWishlist } from "../contexts/WishlistContext";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../contexts/ToastContext";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { isAuthenticated } = useAuth();
  const { showSuccess, showError } = useToast();
  const navigate = useNavigate();

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    try {
      const result = await addToCart(product.productId || product.id, 1);
      if (result.success) {
        showSuccess(`${product.name} added to cart!`);
      } else {
        showError(result.error || "Failed to add product to cart");
      }
    } catch (error) {
      console.error("Error adding product to cart:", error);
      showError("Failed to add product to cart");
    }
  };

  const handleWishlistToggle = () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    const productId = product.productId || product.id;
    // Create a normalized product object with consistent id field
    const normalizedProduct = {
      ...product,
      id: productId,
    };

    if (isInWishlist(productId)) {
      removeFromWishlist(productId);
      showSuccess(`${product.name} removed from wishlist!`);
    } else {
      addToWishlist(normalizedProduct);
      showSuccess(`${product.name} added to wishlist!`);
    }
  };

  const handleQuickView = () => {
    const productId = product.productId || product.id;
    if (!productId) {
      console.error("Product ID is undefined:", product);
      showError("Unable to view product details");
      return;
    }
    navigate(`/product/${productId}`);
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

  // Get product image from product data or fallback to default
  const getProductImage = () => {
    // Use the imageUrl from the product data if available
    if (product.imageUrl) {
      return product.imageUrl;
    }

    // Fallback to a default image if no imageUrl is provided
    return "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop&crop=center";
  };

  // Handle image load errors
  const handleImageError = (e) => {
    // Set fallback image on error
    e.target.src =
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop&crop=center";
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Star
          key="half"
          className="w-4 h-4 text-yellow-400 fill-current opacity-50"
        />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />);
    }

    return stars;
  };

  return (
    <div className="card bg-base-100 shadow-xl hover:shadow-2xl group overflow-hidden transition-all duration-300">
      {/* Product Image */}
      <div className="relative overflow-hidden bg-gray-50 aspect-[4/3]">
        <img
          src={getProductImage()}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
          onError={handleImageError}
        />

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.discountPercentage > 0 && (
            <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
              -{product.discountPercentage}%
            </div>
          )}
          {product.stockQuantity === 0 && (
            <div className="bg-gray-900 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
              Sold Out
            </div>
          )}
          {product.stockQuantity > 0 && product.stockQuantity <= 5 && (
            <div className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
              Only {product.stockQuantity} left
            </div>
          )}
        </div>

        {/* Hover Actions */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <div className="flex space-x-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <button
              onClick={handleQuickView}
              className="bg-white/90 backdrop-blur-sm p-3 rounded-full hover:bg-white transition-all duration-200 shadow-xl hover:scale-110"
              title="Quick View"
            >
              <Eye className="w-5 h-5 text-gray-700" />
            </button>
            <button
              onClick={handleWishlistToggle}
              className={`p-3 rounded-full transition-all duration-200 shadow-xl hover:scale-110 ${
                isInWishlist(product.productId || product.id)
                  ? "bg-red-500 text-white"
                  : "bg-white/90 backdrop-blur-sm hover:bg-white"
              }`}
              title={
                isInWishlist(product.productId || product.id)
                  ? "Remove from Wishlist"
                  : "Add to Wishlist"
              }
            >
              <Heart
                className={`w-5 h-5 ${
                  isInWishlist(product.productId || product.id)
                    ? "fill-current"
                    : "text-gray-700"
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-6 space-y-4">
        {/* Category */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full uppercase tracking-wider">
            {product.category}
          </span>
        </div>

        {/* Product Name */}
        <h3 className="font-bold text-lg text-gray-900 hover:text-purple-600 transition-colors duration-200 line-clamp-2 leading-tight">
          {product.name}
        </h3>

        {/* Description */}
        <p className="text-gray-600 line-clamp-2 leading-relaxed text-sm">
          {product.description}
        </p>

        {/* Rating */}
        {product.rating && (
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1">
              {renderStars(product.rating)}
            </div>
            <span className="text-sm font-medium text-gray-600">
              {product.rating.toFixed(1)}
            </span>
          </div>
        )}

        {/* Price */}
        <div className="flex items-center space-x-3 pt-2">
          <span className="text-2xl font-bold text-gray-900">
            {formatPrice(getDiscountedPrice())}
          </span>
          {product.discountPercentage > 0 && (
            <span className="text-lg text-gray-500 line-through">
              {formatPrice(product.price)}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={product.stockQuantity === 0}
          className={`w-full flex items-center justify-center space-x-2 py-4 px-6 rounded-xl font-bold transition-all duration-300 text-base ${
            product.stockQuantity === 0
              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
              : "btn-primary hover:scale-105"
          }`}
        >
          <ShoppingCart className="w-5 h-5" />
          <span>
            {product.stockQuantity === 0 ? "Out of Stock" : "Add to Cart"}
          </span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
