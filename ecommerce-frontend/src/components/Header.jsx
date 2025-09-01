import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  User,
  Search,
  Menu,
  X,
  LogOut,
  Settings,
  ChevronDown,
  Heart,
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useCart } from "../hooks/useCart";
import { useWishlist } from "../contexts/WishlistContext";
import easyGamesLogo from "../images/EasyGames.png";

const Header = () => {
  const { isAuthenticated, user, logout, isAdmin } = useAuth();
  const { getCartItemCount } = useCart();
  const { wishlistCount } = useWishlist();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  // Debug logging
  console.log(
    "Header render - isAuthenticated:",
    isAuthenticated,
    "user:",
    user
  );

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm("");
    }
  };

  return (
    <header className="!sticky !top-0 !z-50 !bg-white !shadow-lg !border-b !border-gray-200 !w-full">
      <div className="!max-w-[1400px] !mx-auto !px-4 lg:!px-6">
        <div className="!flex !items-center !justify-between !h-16 lg:!h-20 !gap-4">
          {/* LEFT: Logo + Navigation (Professional Layout) */}
          <div className="!flex !items-center !gap-6 lg:!gap-8 !flex-shrink-0">
            {/* Logo - Left aligned like Amazon/eBay */}
            <Link
              to="/"
              className="!flex !items-center !gap-3 !no-underline group"
            >
              <div className="!w-10 !h-10 lg:!w-12 lg:!h-12 !rounded-xl !flex !items-center !justify-center !shadow-lg group-hover:!shadow-xl !transition-all !overflow-hidden">
                <img
                  src={easyGamesLogo}
                  alt="Easy Games Logo"
                  className="!w-full !h-full !object-cover"
                  onError={(e) => {
                    // Fallback to text logo if image fails to load
                    e.target.style.display = "none";
                    e.target.nextSibling.style.display = "flex";
                  }}
                />
                <div className="!w-full !h-full !bg-gradient-to-br !from-blue-600 !to-purple-600 !rounded-xl !flex !items-center !justify-center !hidden">
                  <span className="!text-white !font-bold !text-lg lg:!text-xl">
                    EG
                  </span>
                </div>
              </div>
              <div className="!hidden sm:!block">
                <div className="!text-xl lg:!text-2xl !font-bold !text-gray-800 group-hover:!text-blue-600 !transition-colors !leading-tight">
                  Easy Games
                </div>
                <div className="!text-xs !text-gray-500 !font-medium !-mt-1">
                  Premium Store
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="!hidden lg:!flex !items-center !gap-6">
              <Link
                to="/"
                className="!text-gray-700 hover:!text-blue-600 !font-medium !text-base !px-3 !py-2 !rounded-lg hover:!bg-gray-50 !transition-all !no-underline"
              >
                Home
              </Link>
              <Link
                to="/products"
                className="!text-gray-700 hover:!text-blue-600 !font-medium !text-base !px-3 !py-2 !rounded-lg hover:!bg-gray-50 !transition-all !no-underline"
              >
                Products
              </Link>
            </nav>
          </div>

          {/* CENTER: Search Bar (Like Amazon) */}
          <div className="!flex-1 !max-w-2xl !mx-4 lg:!mx-8">
            <form onSubmit={handleSearch} className="!relative !w-full">
              <div className="!flex !w-full">
                <div className="!relative !flex-1">
                  <input
                    type="text"
                    placeholder="Search products, brands and more..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="!w-full !h-12 !pl-12 !pr-4 !border-2 !border-gray-300 !rounded-l-lg focus:!border-blue-500 focus:!ring-2 focus:!ring-blue-200 focus:!outline-none !text-gray-700 !bg-white"
                  />
                  <Search className="!absolute !left-4 !top-1/2 !transform !-translate-y-1/2 !text-gray-400 !w-5 !h-5" />
                </div>
                <button
                  type="submit"
                  className="!h-12 !px-6 lg:!px-8 !bg-blue-600 !text-white !rounded-r-lg hover:!bg-blue-700 !transition-colors !font-semibold !border-0 !cursor-pointer"
                >
                  <span className="!hidden sm:!inline">Search</span>
                  <Search className="!w-5 !h-5 sm:!hidden" />
                </button>
              </div>
            </form>
          </div>

          {/* RIGHT: User Actions */}
          <div className="!flex !items-center !gap-3 !flex-shrink-0">
            {isAuthenticated ? (
              <>
                {/* Wishlist */}
                <Link
                  to="/wishlist"
                  className="!relative !p-3 hover:!bg-gray-100 !rounded-xl !transition-colors group !no-underline"
                >
                  <Heart className="!w-6 !h-6 !text-gray-700 group-hover:!text-red-500" />
                  {wishlistCount > 0 && (
                    <span className="!absolute !-top-1 !-right-1 !bg-red-500 !text-white !text-xs !rounded-full !w-5 !h-5 !flex !items-center !justify-center !font-bold">
                      {wishlistCount}
                    </span>
                  )}
                </Link>

                {/* Cart */}
                <Link
                  to="/cart"
                  className="!relative !p-3 hover:!bg-gray-100 !rounded-xl !transition-colors group !no-underline"
                >
                  <ShoppingCart className="!w-6 !h-6 !text-gray-700 group-hover:!text-blue-600" />
                  {getCartItemCount() > 0 && (
                    <span className="!absolute !-top-1 !-right-1 !bg-red-500 !text-white !text-xs !rounded-full !w-6 !h-6 !flex !items-center !justify-center !font-bold !min-w-6">
                      {getCartItemCount()}
                    </span>
                  )}
                </Link>

                {/* User Menu */}
                <div className="!relative group">
                  <button
                    onClick={() =>
                      document
                        .getElementById("user-dropdown")
                        .classList.toggle("!hidden")
                    }
                    className="!flex !items-center !gap-2 !p-2 hover:!bg-gray-100 !rounded-xl !transition-colors !border-0 !bg-transparent !cursor-pointer"
                  >
                    <div className="!w-10 !h-10 !bg-blue-600 !rounded-full !flex !items-center !justify-center">
                      <span className="!text-white !font-bold !text-sm">
                        {user?.firstName?.charAt(0)?.toUpperCase() || "U"}
                      </span>
                    </div>
                    <div className="!hidden lg:!block !text-left">
                      <div className="!text-sm !font-semibold !text-gray-800">
                        {user?.firstName}
                      </div>
                      <div className="!text-xs !text-gray-500">Account</div>
                    </div>
                    <ChevronDown className="!w-4 !h-4 !text-gray-400" />
                  </button>

                  {/* Dropdown */}
                  <div
                    id="user-dropdown"
                    className="!hidden !absolute !right-0 !mt-2 !w-56 !bg-white !rounded-xl !shadow-lg !border !border-gray-200 !py-2 !z-50"
                  >
                    <div className="!px-4 !py-3 !border-b !border-gray-100">
                      <div className="!font-semibold !text-gray-800">
                        {user?.firstName} {user?.lastName}
                      </div>
                      <div className="!text-sm !text-gray-500">
                        {user?.email}
                      </div>
                    </div>

                    <Link
                      to="/orders"
                      className="!flex !items-center !px-4 !py-3 !text-sm !text-gray-700 hover:!bg-gray-50 !transition-colors !no-underline"
                      onClick={() =>
                        document
                          .getElementById("user-dropdown")
                          .classList.add("!hidden")
                      }
                    >
                      <Settings className="!w-4 !h-4 !mr-3" />
                      My Orders
                    </Link>

                    {isAdmin && (
                      <Link
                        to="/admin"
                        className="!flex !items-center !px-4 !py-3 !text-sm !text-gray-700 hover:!bg-gray-50 !transition-colors !no-underline"
                        onClick={() =>
                          document
                            .getElementById("user-dropdown")
                            .classList.add("!hidden")
                        }
                      >
                        <User className="!w-4 !h-4 !mr-3" />
                        Admin Panel
                      </Link>
                    )}

                    <hr className="!my-2 !border-gray-200" />

                    <button
                      onClick={handleLogout}
                      className="!flex !items-center !w-full !px-4 !py-3 !text-sm !text-red-600 hover:!bg-red-50 !transition-colors !bg-transparent !border-0 !cursor-pointer !text-left"
                    >
                      <LogOut className="!w-4 !h-4 !mr-3" />
                      Logout
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="!flex !items-center !gap-3">
                <Link
                  to="/login"
                  className="!text-gray-700 hover:!text-blue-600 !font-semibold !px-4 !py-2 !border !border-gray-300 !rounded-lg hover:!border-blue-600 hover:!bg-blue-50 !transition-all !no-underline"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="!bg-blue-600 !text-white !font-semibold !px-4 !py-2 !rounded-lg hover:!bg-blue-700 !transition-colors !shadow-md hover:!shadow-lg !no-underline"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() =>
                document
                  .getElementById("mobile-menu")
                  .classList.toggle("!hidden")
              }
              className="lg:!hidden !p-2 hover:!bg-gray-100 !rounded-xl !transition-colors !border-0 !bg-transparent !cursor-pointer"
            >
              <Menu className="!w-6 !h-6" />
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="lg:!hidden !pb-4">
          <form onSubmit={handleSearch} className="!w-full">
            <div className="!flex !gap-2">
              <div className="!relative !flex-1">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="!w-full !h-10 !pl-10 !pr-4 !border !border-gray-300 !rounded-lg focus:!border-blue-500 focus:!outline-none !bg-white"
                />
                <Search className="!absolute !left-3 !top-1/2 !transform !-translate-y-1/2 !text-gray-400 !w-4 !h-4" />
              </div>
              <button
                type="submit"
                className="!h-10 !px-4 !bg-blue-600 !text-white !rounded-lg hover:!bg-blue-700 !transition-colors !border-0 !cursor-pointer"
              >
                <Search className="!w-4 !h-4" />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className="!hidden lg:!hidden !bg-white !border-t !border-gray-200 !shadow-lg"
      >
        <div className="!max-w-[1400px] !mx-auto !px-4 !py-4 !space-y-2">
          <Link
            to="/"
            className="!block !px-4 !py-3 !text-gray-700 hover:!text-blue-600 hover:!bg-gray-50 !rounded-xl !transition-colors !font-medium !no-underline"
            onClick={() =>
              document.getElementById("mobile-menu").classList.add("!hidden")
            }
          >
            Home
          </Link>
          <Link
            to="/products"
            className="!block !px-4 !py-3 !text-gray-700 hover:!text-blue-600 hover:!bg-gray-50 !rounded-xl !transition-colors !font-medium !no-underline"
            onClick={() =>
              document.getElementById("mobile-menu").classList.add("!hidden")
            }
          >
            Products
          </Link>

          {isAuthenticated ? (
            <>
              <hr className="!my-4 !border-gray-200" />
              <Link
                to="/wishlist"
                className="!flex !items-center !px-4 !py-3 !text-gray-700 hover:!text-red-500 hover:!bg-gray-50 !rounded-xl !transition-colors !font-medium !no-underline"
                onClick={() =>
                  document
                    .getElementById("mobile-menu")
                    .classList.add("!hidden")
                }
              >
                <Heart className="!w-5 !h-5 !mr-3" />
                Wishlist
              </Link>
              <Link
                to="/cart"
                className="!flex !items-center !px-4 !py-3 !text-gray-700 hover:!text-blue-600 hover:!bg-gray-50 !rounded-xl !transition-colors !font-medium !no-underline"
                onClick={() =>
                  document
                    .getElementById("mobile-menu")
                    .classList.add("!hidden")
                }
              >
                <ShoppingCart className="!w-5 !h-5 !mr-3" />
                Cart ({getCartItemCount()})
              </Link>
              <Link
                to="/orders"
                className="!block !px-4 !py-3 !text-gray-700 hover:!text-blue-600 hover:!bg-gray-50 !rounded-xl !transition-colors !font-medium !no-underline"
                onClick={() =>
                  document
                    .getElementById("mobile-menu")
                    .classList.add("!hidden")
                }
              >
                My Orders
              </Link>
              {isAdmin && (
                <Link
                  to="/admin"
                  className="!block !px-4 !py-3 !text-gray-700 hover:!text-blue-600 hover:!bg-gray-50 !rounded-xl !transition-colors !font-medium !no-underline"
                  onClick={() =>
                    document
                      .getElementById("mobile-menu")
                      .classList.add("!hidden")
                  }
                >
                  Admin Panel
                </Link>
              )}
              <button
                onClick={() => {
                  handleLogout();
                  document
                    .getElementById("mobile-menu")
                    .classList.add("!hidden");
                }}
                className="!block !w-full !text-left !px-4 !py-3 !text-red-600 hover:!bg-red-50 !rounded-xl !transition-colors !font-medium !bg-transparent !border-0 !cursor-pointer"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <hr className="!my-4 !border-gray-200" />
              <Link
                to="/login"
                className="!block !px-4 !py-3 !text-gray-700 hover:!text-blue-600 hover:!bg-gray-50 !rounded-xl !transition-colors !font-medium !no-underline"
                onClick={() =>
                  document
                    .getElementById("mobile-menu")
                    .classList.add("!hidden")
                }
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="!block !px-4 !py-3 !bg-blue-600 !text-white hover:!bg-blue-700 !rounded-xl !transition-colors !font-medium !text-center !no-underline"
                onClick={() =>
                  document
                    .getElementById("mobile-menu")
                    .classList.add("!hidden")
                }
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
