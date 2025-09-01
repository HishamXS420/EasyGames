using ECommerceAPI.DTOs;

namespace ECommerceAPI.Services
{
    public interface ICartService
    {
        Task<CartDto?> GetCartByUserIdAsync(string userId);
        Task<CartDto> AddToCartAsync(string userId, AddToCartDto addToCartDto);
        Task<CartDto?> UpdateCartItemAsync(string userId, int cartItemId, UpdateCartItemDto updateCartItemDto);
        Task<bool> RemoveFromCartAsync(string userId, int cartItemId);
        Task<bool> ClearCartAsync(string userId);
    }
}
