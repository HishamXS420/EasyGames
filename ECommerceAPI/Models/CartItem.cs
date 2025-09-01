using System.ComponentModel.DataAnnotations;

namespace ECommerceAPI.Models
{
    public class CartItem
    {
        public int CartItemId { get; set; }

        [Required]
        public int CartId { get; set; }

        [Required]
        public int ProductId { get; set; }

        [Required]
        [Range(1, int.MaxValue, ErrorMessage = "Quantity must be at least 1")]
        public int Quantity { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

       
        public Cart Cart { get; set; } = null!;
        public Product Product { get; set; } = null!;
    }
}
