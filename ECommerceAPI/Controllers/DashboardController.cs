using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ECommerceAPI.Data;

namespace ECommerceAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles = "Admin")]
    public class DashboardController : ControllerBase
    {
        private readonly ECommerceDbContext _context;

        public DashboardController(ECommerceDbContext context)
        {
            _context = context;
        }

        [HttpGet("stats")]
        public async Task<IActionResult> GetDashboardStats()
        {
            try
            {
                var totalProducts = await _context.Products.CountAsync();
                var totalOrders = await _context.Orders.CountAsync();
                var totalRevenue = await _context.Orders
                    .Where(o => o.Status != "Cancelled")
                    .SumAsync(o => o.TotalAmount);
                var totalCustomers = await _context.Users.CountAsync();

                // Get recent activity (last 10 activities)
                var recentOrders = await _context.Orders
                    .OrderByDescending(o => o.OrderDate)
                    .Take(5)
                    .Select(o => new
                    {
                        Type = "New order placed",
                        Description = $"Order #{o.OrderId}",
                        Timestamp = o.OrderDate,
                        Amount = o.TotalAmount
                    })
                    .ToListAsync();

                var recentProducts = await _context.Products
                    .OrderByDescending(p => p.UpdatedAt)
                    .Take(3)
                    .Select(p => new
                    {
                        Type = "Product updated",
                        Description = p.Name,
                        Timestamp = p.UpdatedAt,
                        Amount = (decimal?)null
                    })
                    .ToListAsync();

                var recentActivity = recentOrders
                    .Cast<object>()
                    .Concat(recentProducts.Cast<object>())
                    .OrderByDescending(a => ((dynamic)a).Timestamp)
                    .Take(10)
                    .ToList();

                var stats = new
                {
                    TotalProducts = totalProducts,
                    TotalRevenue = totalRevenue,
                    ActiveOrders = totalOrders,
                    Customers = totalCustomers,
                    RecentActivity = recentActivity,
                    // Calculate growth percentages (mock data for now)
                    ProductsGrowth = "+12%",
                    RevenueGrowth = "+8%",
                    OrdersGrowth = "+23%",
                    CustomersGrowth = "+15%"
                };

                return Ok(stats);
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = "Error fetching dashboard stats", error = ex.Message });
            }
        }

        [HttpGet("recent-orders")]
        public async Task<IActionResult> GetRecentOrders()
        {
            try
            {
                var recentOrders = await _context.Orders
                    .Include(o => o.User)
                    .OrderByDescending(o => o.OrderDate)
                    .Take(10)
                    .Select(o => new
                    {
                        o.OrderId,
                        CustomerName = $"{o.User.FirstName} {o.User.LastName}",
                        o.TotalAmount,
                        o.Status,
                        o.OrderDate
                    })
                    .ToListAsync();

                return Ok(recentOrders);
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = "Error fetching recent orders", error = ex.Message });
            }
        }

        [HttpGet("top-products")]
        public async Task<IActionResult> GetTopProducts()
        {
            try
            {
                var topProducts = await _context.Products
                    .OrderByDescending(p => p.Stock)
                    .Take(5)
                    .Select(p => new
                    {
                        p.ProductId,
                        p.Name,
                        p.Price,
                        p.Stock,
                        p.Category
                    })
                    .ToListAsync();

                return Ok(topProducts);
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = "Error fetching top products", error = ex.Message });
            }
        }
    }
}
