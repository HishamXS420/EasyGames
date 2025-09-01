import React, { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { LoadingSpinner, Alert, Select } from "../components/UI";
import { productService } from "../services/apiService";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    category: "",
    sortBy: "name",
    minPrice: "",
    maxPrice: "",
  });

  const searchQuery = searchParams.get("q") || "";

  const applyFilters = useCallback(() => {
    let filtered = [...products];

    // Search filter - Only search in product names/titles
    if (searchQuery) {
      filtered = filtered.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (filters.category) {
      filtered = filtered.filter(
        (product) => product.category === filters.category
      );
    }

    // Price range filter
    if (filters.minPrice) {
      filtered = filtered.filter(
        (product) => product.price >= parseFloat(filters.minPrice)
      );
    }
    if (filters.maxPrice) {
      filtered = filtered.filter(
        (product) => product.price <= parseFloat(filters.maxPrice)
      );
    }

    // Sort
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "name":
        default:
          return a.name.localeCompare(b.name);
      }
    });

    setFilteredProducts(filtered);
  }, [products, filters, searchQuery]);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      let data = await productService.getProducts();

      // If no products from API, create sample products
      if (!data || data.length === 0) {
        data = [
          {
            id: 1,
            name: "Programming Book: Clean Code",
            description:
              "A handbook of agile software craftsmanship. Learn how to write maintainable, readable code.",
            price: 29.99,
            category: "Books",
            stockQuantity: 15,
            rating: 4.8,
            discountPercentage: 0,
            imageUrl:
              "https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=300&fit=crop&crop=center",
          },
          {
            id: 2,
            name: "Chess Set - Wooden",
            description:
              "Premium wooden chess set with hand-carved pieces. Perfect for strategy game enthusiasts.",
            price: 49.99,
            category: "Games",
            stockQuantity: 8,
            rating: 4.6,
            discountPercentage: 0,
            imageUrl:
              "https://images.unsplash.com/photo-1566694271453-390536dd1f2d?w=400&h=300&fit=crop&crop=center",
          },
          {
            id: 3,
            name: "LEGO Building Set",
            description:
              "Creative building blocks for kids and adults. Hours of imaginative fun for all ages.",
            price: 79.99,
            category: "Toys",
            stockQuantity: 12,
            rating: 4.9,
            discountPercentage: 0,
            imageUrl:
              "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&crop=center",
          },
          {
            id: 4,
            name: "JavaScript: The Good Parts",
            description:
              "Essential JavaScript programming guide. Master the core concepts of modern JavaScript.",
            price: 34.99,
            category: "Books",
            stockQuantity: 20,
            rating: 4.7,
            discountPercentage: 15,
            imageUrl:
              "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&crop=center",
          },
          {
            id: 5,
            name: "Wireless Headphones",
            description:
              "High-quality wireless headphones with noise cancellation. Premium audio experience.",
            price: 149.99,
            category: "Electronics",
            stockQuantity: 25,
            rating: 4.5,
            discountPercentage: 20,
            imageUrl:
              "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=300&fit=crop&crop=center",
          },
          {
            id: 6,
            name: "Coffee Maker",
            description:
              "Professional-grade coffee maker. Brew the perfect cup every morning.",
            price: 89.99,
            category: "Home & Kitchen",
            stockQuantity: 18,
            rating: 4.4,
            discountPercentage: 10,
            imageUrl:
              "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400&h=300&fit=crop&crop=center",
          },
          {
            id: 7,
            name: "Fitness Tracker",
            description:
              "Advanced fitness tracker with heart rate monitoring. Track your health goals.",
            price: 199.99,
            category: "Electronics",
            stockQuantity: 30,
            rating: 4.3,
            discountPercentage: 0,
            imageUrl:
              "https://images.unsplash.com/photo-1557935728-e6d1eaabe558?w=400&h=300&fit=crop&crop=center",
          },
          {
            id: 8,
            name: "Desk Lamp LED",
            description:
              "Modern LED desk lamp with adjustable brightness. Perfect for work and study.",
            price: 45.99,
            category: "Home & Office",
            stockQuantity: 22,
            rating: 4.6,
            discountPercentage: 0,
            imageUrl:
              "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop&crop=center",
          },
        ];
      }

      setProducts(data);
    } catch (err) {
      // If API fails, use sample products
      const sampleProducts = [
        {
          id: 1,
          name: "Programming Book: Clean Code",
          description:
            "A handbook of agile software craftsmanship. Learn how to write maintainable, readable code.",
          price: 29.99,
          category: "Books",
          stockQuantity: 15,
          rating: 4.8,
          discountPercentage: 0,
          imageUrl:
            "https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=300&fit=crop&crop=center",
        },
        {
          id: 2,
          name: "Chess Set - Wooden",
          description:
            "Premium wooden chess set with hand-carved pieces. Perfect for strategy game enthusiasts.",
          price: 49.99,
          category: "Games",
          stockQuantity: 8,
          rating: 4.6,
          discountPercentage: 0,
          imageUrl:
            "https://images.unsplash.com/photo-1566694271453-390536dd1f2d?w=400&h=300&fit=crop&crop=center",
        },
        {
          id: 3,
          name: "LEGO Building Set",
          description:
            "Creative building blocks for kids and adults. Hours of imaginative fun for all ages.",
          price: 79.99,
          category: "Toys",
          stockQuantity: 12,
          rating: 4.9,
          discountPercentage: 0,
          imageUrl:
            "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&crop=center",
        },
        {
          id: 4,
          name: "JavaScript: The Good Parts",
          description:
            "Essential JavaScript programming guide. Master the core concepts of modern JavaScript.",
          price: 34.99,
          category: "Books",
          stockQuantity: 20,
          rating: 4.7,
          discountPercentage: 15,
          imageUrl:
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&crop=center",
        },
        {
          id: 5,
          name: "Wireless Headphones",
          description:
            "High-quality wireless headphones with noise cancellation. Premium audio experience.",
          price: 149.99,
          category: "Electronics",
          stockQuantity: 25,
          rating: 4.5,
          discountPercentage: 20,
          imageUrl:
            "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=300&fit=crop&crop=center",
        },
        {
          id: 6,
          name: "Coffee Maker",
          description:
            "Professional-grade coffee maker. Brew the perfect cup every morning.",
          price: 89.99,
          category: "Home & Kitchen",
          stockQuantity: 18,
          rating: 4.4,
          discountPercentage: 10,
          imageUrl:
            "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400&h=300&fit=crop&crop=center",
        },
        {
          id: 7,
          name: "Fitness Tracker",
          description:
            "Advanced fitness tracker with heart rate monitoring. Track your health goals.",
          price: 199.99,
          category: "Electronics",
          stockQuantity: 30,
          rating: 4.3,
          discountPercentage: 0,
          imageUrl:
            "https://images.unsplash.com/photo-1557935728-e6d1eaabe558?w=400&h=300&fit=crop&crop=center",
        },
        {
          id: 8,
          name: "Desk Lamp LED",
          description:
            "Modern LED desk lamp with adjustable brightness. Perfect for work and study.",
          price: 45.99,
          category: "Home & Office",
          stockQuantity: 22,
          rating: 4.6,
          discountPercentage: 0,
          imageUrl:
            "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop&crop=center",
        },
      ];
      setProducts(sampleProducts);
      setError("");
      console.error("Error fetching products, using sample data:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      category: "",
      sortBy: "name",
      minPrice: "",
      maxPrice: "",
    });
  };

  const getUniqueCategories = () => {
    const categories = [
      ...new Set(products.map((product) => product.category?.toLowerCase())),
    ].filter(Boolean); // Remove any null/undefined categories

    // Create a map to get the original casing for each unique category
    const categoryMap = {};
    products.forEach((product) => {
      if (product.category) {
        const lowerCategory = product.category.toLowerCase();
        if (!categoryMap[lowerCategory]) {
          categoryMap[lowerCategory] = product.category;
        }
      }
    });

    return categories.map((category) => ({
      value: categoryMap[category],
      label: categoryMap[category],
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <div className="container-custom">
        <div className="py-8 lg:py-12">
          <div className="mb-8 lg:mb-12 lg:ml-4">
            <h1 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
              {searchQuery
                ? `Search Results for "${searchQuery}"`
                : "Our Products"}
            </h1>
            <p className="text-gray-600 mb-6 text-lg">
              Discover our amazing collection of products
            </p>
            <div className="inline-flex items-center space-x-2 bg-white px-6 py-3 rounded-xl shadow-sm border border-gray-200">
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
              <span className="text-sm text-gray-700 font-medium">
                {filteredProducts.length} product
                {filteredProducts.length !== 1 ? "s" : ""} available
              </span>
            </div>
          </div>

          {error && (
            <div className="mb-8 max-w-md mx-auto">
              <Alert type="error" message={error} />
            </div>
          )}

          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            <div className="lg:w-64 flex-shrink-0 lg:ml-4 lg:mr-6">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-24">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Filters
                  </h3>
                  <button
                    onClick={clearFilters}
                    className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    Clear All
                  </button>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category
                    </label>
                    <select
                      value={filters.category}
                      onChange={(e) =>
                        handleFilterChange("category", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">All Categories</option>
                      {getUniqueCategories().map((category) => (
                        <option key={category.value} value={category.value}>
                          {category.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Sort By
                    </label>
                    <select
                      value={filters.sortBy}
                      onChange={(e) =>
                        handleFilterChange("sortBy", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="name">Name (A-Z)</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Price Range
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="number"
                        placeholder="Min $"
                        value={filters.minPrice}
                        onChange={(e) =>
                          handleFilterChange("minPrice", e.target.value)
                        }
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                      <input
                        type="number"
                        placeholder="Max $"
                        value={filters.maxPrice}
                        onChange={(e) =>
                          handleFilterChange("maxPrice", e.target.value)
                        }
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 lg:mr-4">
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 lg:gap-10">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.productId || product.id}
                      product={product}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg
                      className="w-10 h-10 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                    No products found
                  </h3>
                  <p className="text-gray-500 mb-6 text-lg">
                    {searchQuery
                      ? `We couldn't find any products matching "${searchQuery}"`
                      : "No products match your current filters"}
                  </p>
                  <button
                    onClick={clearFilters}
                    className="bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700 transition-colors duration-200 font-medium"
                  >
                    Clear filters and try again
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
