using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using ECommerceAPI.Services;
using ECommerceAPI.DTOs;
using System.Security.Claims;

namespace ECommerceAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CartController : ControllerBase
    {
        private readonly ICartService _cartService;

        public CartController(ICartService cartService)
        {
            _cartService = cartService;
        }

        private string GetUserId()
        {
            var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(userId))
            {
                // Generate a guest user ID based on session/IP for unauthenticated users
                var sessionId = HttpContext.Session.Id;
                var clientIp = HttpContext.Connection.RemoteIpAddress?.ToString() ?? "unknown";
                return $"guest_{sessionId}_{clientIp}".Replace(".", "_").Replace(":", "_");
            }
            return userId;
        }

        [HttpGet]
        [Authorize]
        public async Task<ActionResult<CartDto>> GetCart()
        {
            var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(userId))
            {
                return Unauthorized();
            }

            var cart = await _cartService.GetCartByUserIdAsync(userId);
            
            // If user doesn't have a cart yet, return an empty cart
            if (cart == null)
            {
                return Ok(new CartDto
                {
                    CartId = 0,
                    UserId = userId,
                    CartItems = new List<CartItemDto>(),
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                });
            }
            
            return Ok(cart);
        }

        [HttpPost("items")]
        [Authorize]
        public async Task<ActionResult<CartDto>> AddToCart(AddToCartDto addToCartDto)
        {
            var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(userId))
            {
                return Unauthorized();
            }

            // Add logging for debugging
            Console.WriteLine($"AddToCart called with ProductId: {addToCartDto.ProductId}, Quantity: {addToCartDto.Quantity}");

            try
            {
                var cart = await _cartService.AddToCartAsync(userId, addToCartDto);
                return Ok(cart);
            }
            catch (KeyNotFoundException ex)
            {
                Console.WriteLine($"Product not found error: {ex.Message}");
                return NotFound(new { message = ex.Message });
            }
            catch (InvalidOperationException ex)
            {
                Console.WriteLine($"Invalid operation error: {ex.Message}");
                return BadRequest(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Unexpected error: {ex.Message}");
                return BadRequest(new { message = "An error occurred while adding item to cart" });
            }
        }

        [HttpPut("items/{cartItemId}")]
        [Authorize]
        public async Task<ActionResult<CartDto>> UpdateCartItem(int cartItemId, UpdateCartItemDto updateCartItemDto)
        {
            var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(userId))
            {
                return Unauthorized();
            }

            try
            {
                var cart = await _cartService.UpdateCartItemAsync(userId, cartItemId, updateCartItemDto);
                if (cart == null)
                {
                    return NotFound(new { message = "Cart item not found" });
                }
                return Ok(cart);
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpDelete("items/{cartItemId}")]
        [Authorize]
        public async Task<IActionResult> RemoveFromCart(int cartItemId)
        {
            var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(userId))
            {
                return Unauthorized();
            }

            var result = await _cartService.RemoveFromCartAsync(userId, cartItemId);
            if (!result)
            {
                return NotFound(new { message = "Cart item not found" });
            }
            return NoContent();
        }

        [HttpDelete]
        [Authorize]
        public async Task<IActionResult> ClearCart()
        {
            var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(userId))
            {
                return Unauthorized();
            }

            var result = await _cartService.ClearCartAsync(userId);
            if (!result)
            {
                return NotFound(new { message = "Cart not found" });
            }
            return NoContent();
        }
    }
}
