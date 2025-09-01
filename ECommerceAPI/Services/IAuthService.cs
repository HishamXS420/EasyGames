using ECommerceAPI.DTOs;

namespace ECommerceAPI.Services
{
    public interface IAuthService
    {
        Task<AuthResponseDto> RegisterAsync(RegisterDto registerDto);
        Task<AuthResponseDto> LoginAsync(LoginDto loginDto);
        Task<bool> CreateRoleAsync(string roleName);
        Task<bool> AssignRoleAsync(string userId, string roleName);
        Task<UserDto> GetUserByIdAsync(string userId);
        Task<IEnumerable<UserDto>> GetAllUsersAsync();
        Task<bool> DeleteUserAsync(string userId);
    }
}
