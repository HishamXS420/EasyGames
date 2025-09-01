import React, { useReducer, useEffect } from "react";
import { cartAPI } from "../services/apiService";
import { useAuth } from "../hooks/useAuth";
import { CartContext } from "./CartContext.context";

const cartReducer = (state, action) => {
  switch (action.type) {
    case "FETCH_CART_START":
      return { ...state, loading: true };
    case "FETCH_CART_SUCCESS":
      return {
        ...state,
        loading: false,
        items: action.payload.cartItems || [],
        totalAmount: action.payload.totalAmount || 0,
      };
    case "FETCH_CART_ERROR":
      return { ...state, loading: false, error: action.payload };
    case "ADD_ITEM_SUCCESS":
      return {
        ...state,
        items: action.payload.cartItems || [],
        totalAmount: action.payload.totalAmount || 0,
      };
    case "UPDATE_ITEM_SUCCESS":
      return {
        ...state,
        items: action.payload.cartItems || [],
        totalAmount: action.payload.totalAmount || 0,
      };
    case "REMOVE_ITEM_SUCCESS":
      return {
        ...state,
        items: action.payload.cartItems || [],
        totalAmount: action.payload.totalAmount || 0,
      };
    case "CLEAR_CART":
      return { ...state, items: [], totalAmount: 0 };
    default:
      return state;
  }
};

const initialState = {
  items: [],
  totalAmount: 0,
  loading: false,
  error: null,
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    } else {
      dispatch({ type: "CLEAR_CART" });
    }
  }, [isAuthenticated]);

  const fetchCart = async () => {
    try {
      dispatch({ type: "FETCH_CART_START" });
      const response = await cartAPI.get();
      dispatch({
        type: "FETCH_CART_SUCCESS",
        payload: response.data || { cartItems: [], totalAmount: 0 },
      });
    } catch (error) {
      dispatch({
        type: "FETCH_CART_ERROR",
        payload: error.response?.data?.message || "Failed to fetch cart",
      });
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    if (!isAuthenticated) {
      return { success: false, error: "Please log in to add items to cart" };
    }

    try {
      const response = await cartAPI.addItem({ productId, quantity });
      dispatch({
        type: "ADD_ITEM_SUCCESS",
        payload: response.data,
      });
      return { success: true };
    } catch (error) {
      console.error("Add to cart error:", error);
      const errorMessage =
        error.response?.data?.message || "Failed to add item to cart";
      return { success: false, error: errorMessage };
    }
  };

  const updateCartItem = async (cartItemId, quantity) => {
    try {
      const response = await cartAPI.updateItem(cartItemId, { quantity });
      dispatch({
        type: "UPDATE_ITEM_SUCCESS",
        payload: response.data,
      });
      return { success: true };
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Failed to update cart item";
      return { success: false, error: errorMessage };
    }
  };

  const removeFromCart = async (cartItemId) => {
    try {
      await cartAPI.removeItem(cartItemId);
      await fetchCart();
      return { success: true };
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Failed to remove item from cart";
      return { success: false, error: errorMessage };
    }
  };

  const clearCart = async () => {
    try {
      await cartAPI.clear();
      dispatch({ type: "CLEAR_CART" });
      return { success: true };
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Failed to clear cart";
      return { success: false, error: errorMessage };
    }
  };

  const getCartItemCount = () => {
    return (state.items || []).reduce(
      (total, item) => total + (item.quantity || 0),
      0
    );
  };

  const value = {
    items: state.items || [],
    totalAmount: state.totalAmount || 0,
    loading: state.loading,
    error: state.error,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    fetchCart,
    getCartItemCount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
