using System.ComponentModel.DataAnnotations;

namespace ECommerceAPI.Models
{
    public class Payment
    {
        public int PaymentId { get; set; }

        [Required]
        public int OrderId { get; set; }

        [Required]
        [StringLength(50)]
        public string PaymentMethod { get; set; } = string.Empty; 

        [Required]
        [Range(0.01, double.MaxValue, ErrorMessage = "Amount must be greater than 0")]
        public decimal Amount { get; set; }

        [Required]
        [StringLength(50)]
        public string Status { get; set; } = "Pending"; 

        public DateTime PaymentDate { get; set; } = DateTime.UtcNow;

        [StringLength(200)]
        public string? TransactionId { get; set; }

        [StringLength(500)]
        public string? Notes { get; set; }

                public Order Order { get; set; } = null!;
    }
}
