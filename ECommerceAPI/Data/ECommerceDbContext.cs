using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using ECommerceAPI.Models;

namespace ECommerceAPI.Data
{
    public class ECommerceDbContext : IdentityDbContext<User>
    {
        public ECommerceDbContext(DbContextOptions<ECommerceDbContext> options) : base(options)
        {
        }

        public DbSet<Product> Products { get; set; }
        public DbSet<Order> Orders { get; set; }
        public DbSet<OrderItem> OrderItems { get; set; }
        public DbSet<Payment> Payments { get; set; }
        public DbSet<Cart> Carts { get; set; }
        public DbSet<CartItem> CartItems { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Product entity configuration
            modelBuilder.Entity<Product>(entity =>
            {
                entity.HasKey(p => p.ProductId);
                entity.Property(p => p.Price).HasColumnType("decimal(18,2)");
                entity.HasIndex(p => p.Category);
                entity.HasIndex(p => p.Name);
            });

            // Order entity configuration
            modelBuilder.Entity<Order>(entity =>
            {
                entity.HasKey(o => o.OrderId);
                entity.Property(o => o.TotalAmount).HasColumnType("decimal(18,2)");
                entity.HasOne(o => o.User)
                      .WithMany(u => u.Orders)
                      .HasForeignKey(o => o.UserId)
                      .OnDelete(DeleteBehavior.Restrict);
            });

            // OrderItem entity configuration
            modelBuilder.Entity<OrderItem>(entity =>
            {
                entity.HasKey(oi => oi.OrderItemId);
                entity.Property(oi => oi.UnitPrice).HasColumnType("decimal(18,2)");
                entity.Property(oi => oi.Subtotal).HasColumnType("decimal(18,2)");
                entity.HasOne(oi => oi.Order)
                      .WithMany(o => o.OrderItems)
                      .HasForeignKey(oi => oi.OrderId)
                      .OnDelete(DeleteBehavior.Cascade);
                entity.HasOne(oi => oi.Product)
                      .WithMany(p => p.OrderItems)
                      .HasForeignKey(oi => oi.ProductId)
                      .OnDelete(DeleteBehavior.Restrict);
            });

            // Payment entity configuration
            modelBuilder.Entity<Payment>(entity =>
            {
                entity.HasKey(p => p.PaymentId);
                entity.Property(p => p.Amount).HasColumnType("decimal(18,2)");
                entity.HasOne(p => p.Order)
                      .WithOne(o => o.Payment)
                      .HasForeignKey<Payment>(p => p.OrderId)
                      .OnDelete(DeleteBehavior.Cascade);
            });

            // Cart entity configuration
            modelBuilder.Entity<Cart>(entity =>
            {
                entity.HasKey(c => c.CartId);
                entity.HasOne(c => c.User)
                      .WithOne(u => u.Cart)
                      .HasForeignKey<Cart>(c => c.UserId)
                      .OnDelete(DeleteBehavior.Cascade);
            });

            // CartItem entity configuration
            modelBuilder.Entity<CartItem>(entity =>
            {
                entity.HasKey(ci => ci.CartItemId);
                entity.HasOne(ci => ci.Cart)
                      .WithMany(c => c.CartItems)
                      .HasForeignKey(ci => ci.CartId)
                      .OnDelete(DeleteBehavior.Cascade);
                entity.HasOne(ci => ci.Product)
                      .WithMany(p => p.CartItems)
                      .HasForeignKey(ci => ci.ProductId)
                      .OnDelete(DeleteBehavior.Restrict);
            });

            // Seed data
            SeedData(modelBuilder);
        }

        private void SeedData(ModelBuilder modelBuilder)
        {
            // Seed Products
            var seedDate = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc);
            
            modelBuilder.Entity<Product>().HasData(
                new Product
                {
                    ProductId = 1,
                    Name = "Programming Book: Clean Code",
                    Description = "A handbook of agile software craftsmanship",
                    Category = "Books",
                    Price = 29.99m,
                    Stock = 50,
                    ImageUrl = "https://via.placeholder.com/300x400?text=Clean+Code",
                    CreatedAt = seedDate,
                    UpdatedAt = seedDate
                },
                new Product
                {
                    ProductId = 2,
                    Name = "Chess Set - Wooden",
                    Description = "Premium wooden chess set with hand-carved pieces",
                    Category = "Games",
                    Price = 49.99m,
                    Stock = 25,
                    ImageUrl = "https://via.placeholder.com/300x400?text=Chess+Set",
                    CreatedAt = seedDate,
                    UpdatedAt = seedDate
                },
                new Product
                {
                    ProductId = 3,
                    Name = "LEGO Building Set",
                    Description = "Creative building blocks for kids and adults",
                    Category = "Toys",
                    Price = 79.99m,
                    Stock = 30,
                    ImageUrl = "https://via.placeholder.com/300x400?text=LEGO+Set",
                    CreatedAt = seedDate,
                    UpdatedAt = seedDate
                },
                new Product
                {
                    ProductId = 4,
                    Name = "JavaScript: The Good Parts",
                    Description = "Essential guide to JavaScript programming",
                    Category = "Books",
                    Price = 24.99m,
                    Stock = 40,
                    ImageUrl = "https://via.placeholder.com/300x400?text=JS+Book",
                    CreatedAt = seedDate,
                    UpdatedAt = seedDate
                },
                new Product
                {
                    ProductId = 5,
                    Name = "Monopoly Board Game",
                    Description = "Classic family board game",
                    Category = "Games",
                    Price = 34.99m,
                    Stock = 20,
                    ImageUrl = "https://via.placeholder.com/300x400?text=Monopoly",
                    CreatedAt = seedDate,
                    UpdatedAt = seedDate
                }
            );
        }
    }
}
