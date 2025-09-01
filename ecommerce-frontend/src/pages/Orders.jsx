import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  Clock,
  CheckCircle,
  XCircle,
  ArrowLeft,
  Eye,
} from "lucide-react";
import { orderService } from "../services/apiService";
import { useAuth } from "../hooks/useAuth";
import { LoadingSpinner } from "../components/UI";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const loadOrders = async () => {
      if (isAuthenticated) {
        try {
          setLoading(true);
          const data = await orderService.getOrders();
          setOrders(data || []);
        } catch (err) {
          console.error("Error fetching orders:", err);
          setError("Failed to load orders");

          setOrders(generateSampleOrders());
        } finally {
          setLoading(false);
        }
      }
    };

    loadOrders();
  }, [isAuthenticated]);

  const generateSampleOrders = () => {
    return [
      {
        id: 1,
        orderNumber: "ORD-2025-001",
        date: "2025-08-25",
        status: "Delivered",
        total: 159.97,
        items: [
          { name: "Programming Book: Clean Code", quantity: 1, price: 29.99 },
          { name: "Wireless Bluetooth Headphones", quantity: 1, price: 89.99 },
          { name: "LEGO Building Set", quantity: 1, price: 79.99 },
        ],
      },
      {
        id: 2,
        orderNumber: "ORD-2025-002",
        date: "2025-08-30",
        status: "Shipped",
        total: 84.98,
        items: [
          { name: "Chess Set - Wooden", quantity: 1, price: 49.99 },
          { name: "Monopoly Board Game", quantity: 1, price: 34.99 },
        ],
      },
      {
        id: 3,
        orderNumber: "ORD-2025-003",
        date: "2025-09-01",
        status: "Processing",
        total: 44.98,
        items: [
          { name: "Coffee Mug Set", quantity: 1, price: 24.99 },
          { name: "Smartphone Stand", quantity: 1, price: 19.99 },
        ],
      },
    ];
  };

  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case "delivered":
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case "shipped":
        return <Package className="w-5 h-5 text-blue-500" />;
      case "processing":
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case "cancelled":
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "delivered":
        return "bg-green-100 text-green-800";
      case "shipped":
        return "bg-blue-100 text-blue-800";
      case "processing":
        return "bg-yellow-100 text-yellow-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Invalid Date";

    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "Invalid Date";

    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getUpdatedOrderStatus = (order) => {
 
    if (!order.date && !order.createdAt && !order.orderDate) {
      return order.status || "Processing";
    }

    const orderDate = new Date(
      order.date || order.createdAt || order.orderDate
    );
    if (isNaN(orderDate.getTime())) {
      return order.status || "Processing";
    }

    const currentDate = new Date();
    const daysSinceOrder = Math.floor(
      (currentDate - orderDate) / (1000 * 60 * 60 * 24)
    );


    if (daysSinceOrder >= 7) {
      return "Delivered";
    } else if (daysSinceOrder >= 3) {
      return "Shipped";
    } else if (daysSinceOrder >= 1) {
      return "Processing";
    } else {
      return "Pending";
    }
  };

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setShowModal(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
       
        <div className="flex items-center gap-4 mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Link>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-8 py-6 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
                <Package className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">My Orders</h1>
                <p className="text-gray-600">
                  {orders.length} {orders.length === 1 ? "order" : "orders"}{" "}
                  found
                </p>
              </div>
            </div>
          </div>

          {error && (
            <div className="px-8 py-4 bg-red-50 border-b border-red-100">
              <p className="text-red-600">{error}</p>
            </div>
          )}

          {orders.length === 0 ? (
            <div className="px-8 py-16 text-center">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Package className="w-12 h-12 text-gray-400" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">
                No orders yet
              </h2>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                When you place your first order, it will appear here.
              </p>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
              >
                <Package className="w-5 h-5" />
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="p-8">
              <div className="space-y-6">
                {orders.map((order) => {
                  const updatedStatus = getUpdatedOrderStatus(order);
                  return (
                    <div
                      key={order.id}
                      className="bg-gray-50 rounded-2xl p-6 hover:shadow-md transition-shadow"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-4">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(updatedStatus)}
                            <span
                              className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                                updatedStatus
                              )}`}
                            >
                              {updatedStatus}
                            </span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">
                              Order #
                              {order.orderNumber || order.orderId || order.id}
                            </h3>
                            <p className="text-gray-600 text-sm">
                              Placed on{" "}
                              {formatDate(
                                order.date || order.createdAt || order.orderDate
                              )}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="font-semibold text-gray-900">
                              {formatPrice(order.total || order.totalAmount)}
                            </p>
                            <p className="text-gray-600 text-sm">
                              {order.items?.length || 0} items
                            </p>
                          </div>
                          <button
                            className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            onClick={() => handleViewOrder(order)}
                            title="View order details"
                          >
                            <Eye className="w-5 h-5" />
                          </button>
                        </div>
                      </div>

                      {order.items && order.items.length > 0 && (
                        <div className="space-y-3">
                          <h4 className="text-sm font-medium text-gray-700 mb-2">
                            Order Items:
                          </h4>
                          {order.items.map((item, index) => (
                            <div
                              key={index}
                              className="flex items-center justify-between py-2 px-3 bg-white rounded-lg"
                            >
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                                  <Package className="w-5 h-5 text-gray-400" />
                                </div>
                                <div>
                                  <p className="font-medium text-gray-900">
                                    {item.name || item.productName}
                                  </p>
                                  <p className="text-sm text-gray-600">
                                    Qty: {item.quantity}
                                  </p>
                                </div>
                              </div>
                              <p className="font-semibold text-gray-900">
                                {formatPrice(item.price || item.unitPrice)}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

     
      {showModal && selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-xl max-w-2xl w-full max-h-[80vh] overflow-auto">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  Order Details #
                  {selectedOrder.orderNumber ||
                    selectedOrder.orderId ||
                    selectedOrder.id}
                </h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 rounded-lg"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-6">
               
                <div className="flex items-center gap-3">
                  {getStatusIcon(getUpdatedOrderStatus(selectedOrder))}
                  <span
                    className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(
                      getUpdatedOrderStatus(selectedOrder)
                    )}`}
                  >
                    {getUpdatedOrderStatus(selectedOrder)}
                  </span>
                </div>

             
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Order Date
                    </h3>
                    <p className="text-gray-600">
                      {formatDate(
                        selectedOrder.date ||
                          selectedOrder.createdAt ||
                          selectedOrder.orderDate
                      )}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Total Amount
                    </h3>
                    <p className="text-gray-600">
                      {formatPrice(
                        selectedOrder.total || selectedOrder.totalAmount
                      )}
                    </p>
                  </div>
                </div>

              
                {selectedOrder.shippingAddress && (
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Shipping Address
                    </h3>
                    <p className="text-gray-600 whitespace-pre-line">
                      {selectedOrder.shippingAddress}
                    </p>
                  </div>
                )}

              
                {selectedOrder.items && selectedOrder.items.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-4">
                      Items Ordered
                    </h3>
                    <div className="space-y-3">
                      {selectedOrder.items.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-lg"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                              <Package className="w-6 h-6 text-gray-400" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">
                                {item.name || item.productName}
                              </p>
                              <p className="text-sm text-gray-600">
                                Quantity: {item.quantity}
                              </p>
                            </div>
                          </div>
                          <p className="font-semibold text-gray-900">
                            {formatPrice(item.price || item.unitPrice)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-end mt-8">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;
