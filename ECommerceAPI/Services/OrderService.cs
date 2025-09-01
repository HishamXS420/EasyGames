using Microsoft.EntityFrameworkCore;
using AutoMapper;
using ECommerceAPI.Data;
using ECommerceAPI.Models;
using ECommerceAPI.DTOs;

namespace ECommerceAPI.Services
{
    public class OrderService : IOrderService
    {
        private readonly ECommerceDbContext _context;
        private readonly IMapper _mapper;
        private readonly ICartService _cartService;

        public OrderService(ECommerceDbContext context, IMapper mapper, ICartService cartService)
        {
            _context = context;
            _mapper = mapper;
            _cartService = cartService;
        }

        public async Task<IEnumerable<OrderDto>> GetOrdersByUserIdAsync(string userId)
        {
            var orders = await _context.Orders
                .Include(o => o.OrderItems)
                .ThenInclude(oi => oi.Product)
                .Include(o => o.Payment)
                .Where(o => o.UserId == userId)
                .OrderByDescending(o => o.OrderDate)
                .ToListAsync();

            return _mapper.Map<IEnumerable<OrderDto>>(orders);
        }

        public async Task<OrderDto?> GetOrderByIdAsync(int orderId, string userId)
        {
            var order = await _context.Orders
                .Include(o => o.OrderItems)
                .ThenInclude(oi => oi.Product)
                .Include(o => o.Payment)
                .FirstOrDefaultAsync(o => o.OrderId == orderId && o.UserId == userId);

            return order == null ? null : _mapper.Map<OrderDto>(order);
        }

        public async Task<IEnumerable<OrderDto>> GetAllOrdersAsync()
        {
            var orders = await _context.Orders
                .Include(o => o.OrderItems)
                .ThenInclude(oi => oi.Product)
                .Include(o => o.Payment)
                .Include(o => o.User)
                .OrderByDescending(o => o.OrderDate)
                .ToListAsync();

            return _mapper.Map<IEnumerable<OrderDto>>(orders);
        }

        public async Task<OrderDto> CreateOrderAsync(string userId, CreateOrderDto createOrderDto)
        {
            using var transaction = await _context.Database.BeginTransactionAsync();
            try
            {
                var order = new Order
                {
                    UserId = userId,
                    ShippingAddress = createOrderDto.ShippingAddress,
                    Notes = createOrderDto.Notes,
                    Status = "Pending"
                };

                decimal totalAmount = 0;
                var orderItems = new List<OrderItem>();

                foreach (var orderItemDto in createOrderDto.OrderItems)
                {
                    var product = await _context.Products.FindAsync(orderItemDto.ProductId);
                    if (product == null)
                    {
                        throw new KeyNotFoundException($"Product with ID {orderItemDto.ProductId} not found");
                    }

                    if (product.Stock < orderItemDto.Quantity)
                    {
                        throw new InvalidOperationException($"Insufficient stock for product {product.Name}");
                    }

                    var orderItem = new OrderItem
                    {
                        ProductId = orderItemDto.ProductId,
                        Quantity = orderItemDto.Quantity,
                        UnitPrice = product.Price,
                        Subtotal = product.Price * orderItemDto.Quantity
                    };

                    orderItems.Add(orderItem);
                    totalAmount += orderItem.Subtotal;

                    // Update product stock
                    product.Stock -= orderItemDto.Quantity;
                }

                order.TotalAmount = totalAmount;
                order.OrderItems = orderItems;

                _context.Orders.Add(order);
                await _context.SaveChangesAsync();

                // Clear user's cart
                await _cartService.ClearCartAsync(userId);

                await transaction.CommitAsync();

                // Reload order with related data
                var createdOrder = await _context.Orders
                    .Include(o => o.OrderItems)
                    .ThenInclude(oi => oi.Product)
                    .FirstAsync(o => o.OrderId == order.OrderId);

                return _mapper.Map<OrderDto>(createdOrder);
            }
            catch
            {
                await transaction.RollbackAsync();
                throw;
            }
        }

        public async Task<OrderDto?> UpdateOrderStatusAsync(int orderId, string status)
        {
            var order = await _context.Orders
                .Include(o => o.OrderItems)
                .ThenInclude(oi => oi.Product)
                .Include(o => o.Payment)
                .FirstOrDefaultAsync(o => o.OrderId == orderId);

            if (order == null) return null;

            order.Status = status;
            await _context.SaveChangesAsync();

            return _mapper.Map<OrderDto>(order);
        }

        public async Task<PaymentDto> ProcessPaymentAsync(int orderId, CreatePaymentDto createPaymentDto)
        {
            var order = await _context.Orders.FindAsync(orderId);
            if (order == null)
            {
                throw new KeyNotFoundException("Order not found");
            }

            // Check if payment already exists
            var existingPayment = await _context.Payments.FirstOrDefaultAsync(p => p.OrderId == orderId);
            if (existingPayment != null)
            {
                throw new InvalidOperationException("Payment already processed for this order");
            }

            var payment = new Payment
            {
                OrderId = orderId,
                PaymentMethod = createPaymentDto.PaymentMethod,
                Amount = order.TotalAmount,
                Status = "Completed", // Simplified - in real scenario, integrate with payment gateway
                TransactionId = createPaymentDto.TransactionId ?? Guid.NewGuid().ToString(),
                Notes = createPaymentDto.Notes
            };

            _context.Payments.Add(payment);

            // Update order status
            order.Status = "Processing";

            await _context.SaveChangesAsync();

            return _mapper.Map<PaymentDto>(payment);
        }

        public async Task<bool> CancelOrderAsync(int orderId, string userId)
        {
            var order = await _context.Orders
                .Include(o => o.OrderItems)
                .ThenInclude(oi => oi.Product)
                .FirstOrDefaultAsync(o => o.OrderId == orderId && o.UserId == userId);

            if (order == null || order.Status == "Shipped" || order.Status == "Delivered")
            {
                return false;
            }

            using var transaction = await _context.Database.BeginTransactionAsync();
            try
            {
                // Restore product stock
                foreach (var orderItem in order.OrderItems)
                {
                    orderItem.Product.Stock += orderItem.Quantity;
                }

                order.Status = "Cancelled";
                await _context.SaveChangesAsync();

                await transaction.CommitAsync();
                return true;
            }
            catch
            {
                await transaction.RollbackAsync();
                throw;
            }
        }
    }
}
