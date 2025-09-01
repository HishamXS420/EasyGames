using ECommerceAPI.DTOs;

namespace ECommerceAPI.Services
{
    public interface IOrderService
    {
        Task<IEnumerable<OrderDto>> GetOrdersByUserIdAsync(string userId);
        Task<OrderDto?> GetOrderByIdAsync(int orderId, string userId);
        Task<IEnumerable<OrderDto>> GetAllOrdersAsync();
        Task<OrderDto> CreateOrderAsync(string userId, CreateOrderDto createOrderDto);
        Task<OrderDto?> UpdateOrderStatusAsync(int orderId, string status);
        Task<PaymentDto> ProcessPaymentAsync(int orderId, CreatePaymentDto createPaymentDto);
        Task<bool> CancelOrderAsync(int orderId, string userId);
    }
}
