using Microsoft.AspNetCore.Identity;
using ECommerceAPI.Models;

namespace ECommerceAPI.Data
{
    public static class SeedData
    {
        public static async Task InitializeAsync(IServiceProvider serviceProvider, UserManager<User> userManager, RoleManager<IdentityRole> roleManager)
        {
            
            var roles = new[] { "Admin", "User" };
            foreach (var role in roles)
            {
                if (!await roleManager.RoleExistsAsync(role))
                {
                    await roleManager.CreateAsync(new IdentityRole(role));
                }
            }

          
            var adminEmail = "admin@ecommerce.com";
            var adminUser = await userManager.FindByEmailAsync(adminEmail);

            if (adminUser == null)
            {
                adminUser = new User
                {
                    UserName = adminEmail,
                    Email = adminEmail,
                    FirstName = "Admin",
                    LastName = "User",
                    EmailConfirmed = true
                };

                var result = await userManager.CreateAsync(adminUser, "Admin123!");
                if (result.Succeeded)
                {
                    await userManager.AddToRoleAsync(adminUser, "Admin");
                }
            }

 
            var userEmail = "user@demo.com";
            var demoUser = await userManager.FindByEmailAsync(userEmail);

            if (demoUser == null)
            {
                demoUser = new User
                {
                    UserName = userEmail,
                    Email = userEmail,
                    FirstName = "Demo",
                    LastName = "User",
                    EmailConfirmed = true
                };

                var result = await userManager.CreateAsync(demoUser, "User123!");
                if (result.Succeeded)
                {
                    await userManager.AddToRoleAsync(demoUser, "User");
                }
            }

            
            using var scope = serviceProvider.CreateScope();
            var dbContext = scope.ServiceProvider.GetRequiredService<ECommerceDbContext>();
            
            if (!dbContext.Products.Any())
            {
                var sampleProducts = new[]
                {
                    new Product
                    {
                        Name = "Programming Book: Clean Code",
                        Description = "A handbook of agile software craftsmanship",
                        Category = "BOOKS",
                        Price = 29.99m,
                        Stock = 15,
                        ImageUrl = "https://m.media-amazon.com/images/I/61lyq%2Bls0rL._UF1000%2C1000_QL80_.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Product
                    {
                        Name = "Chess Set - Wooden",
                        Description = "Premium wooden chess set with hand-carved pieces",
                        Category = "GAMES",
                        Price = 49.99m,
                        Stock = 8,
                        ImageUrl = "https://royalchessmall.com/cdn/shop/products/20_7713b388-03b2-47e2-8f0a-2c27d9ce2ccf.jpg?v=1679661569&width=1080",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Product
                    {
                        Name = "LEGO Building Set",
                        Description = "Creative building blocks for kids and adults",
                        Category = "TOYS",
                        Price = 79.99m,
                        Stock = 12,
                        ImageUrl = "https://www.lego.com/cdn/cs/set/assets/bltf7601db33f12c491/10698_box1_na.png",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Product
                    {
                        Name = "JavaScript: The Good Parts",
                        Description = "Essential JavaScript programming guide",
                        Category = "BOOKS",
                        Price = 34.99m,
                        Stock = 20,
                        ImageUrl = "https://m.media-amazon.com/images/I/7185IMvz88L._UF1000%2C1000_QL80_.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Product
                    {
                        Name = "Wireless Bluetooth Headphones",
                        Description = "High-quality wireless headphones with noise cancellation",
                        Category = "ELECTRONICS",
                        Price = 89.99m,
                        Stock = 25,
                        ImageUrl = "https://m.media-amazon.com/images/I/61BH8LJsNXL._UF1000%2C1000_QL80_.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Product
                    {
                        Name = "Coffee Mug Set",
                        Description = "Set of 4 ceramic coffee mugs",
                        Category = "HOME",
                        Price = 24.99m,
                        Stock = 30,
                        ImageUrl = "https://m.media-amazon.com/images/I/61sXTBE4bFL.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Product
                    {
                        Name = "Monopoly Board Game",
                        Description = "Classic property trading board game for family fun",
                        Category = "GAMES",
                        Price = 34.99m,
                        Stock = 18,
                        ImageUrl = "https://www.hasbro.com/common/productimages/en_US/7EABAF9750569047F5778F4663C79E75/ee616120d6a46a0dc71d39ce6857290414129b14.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Product
                    {
                        Name = "Smartphone Stand",
                        Description = "Adjustable aluminum smartphone and tablet stand",
                        Category = "ELECTRONICS",
                        Price = 19.99m,
                        Stock = 35,
                        ImageUrl = "https://m.media-amazon.com/images/I/61srjyM7TFL._UF1000%2C1000_QL80_.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Product
                    {
                        Name = "Yoga Mat Premium",
                        Description = "Non-slip exercise mat perfect for yoga and fitness",
                        Category = "FITNESS",
                        Price = 45.99m,
                        Stock = 22,
                        ImageUrl = "https://m.media-amazon.com/images/I/61hOHIUP12L._UF1000%2C1000_QL80_.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Product
                    {
                        Name = "Desk Lamp LED",
                        Description = "Modern LED desk lamp with adjustable brightness",
                        Category = "HOME",
                        Price = 39.99m,
                        Stock = 16,
                        ImageUrl = "https://m.media-amazon.com/images/I/513Mqx%2BkK%2BL.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Product
                    {
                        Name = "Action Figure Superhero",
                        Description = "Collectible superhero action figure with accessories",
                        Category = "TOYS",
                        Price = 24.99m,
                        Stock = 28,
                        ImageUrl = "https://www.spinmaster.com/static/053084c05e76b32de5ef56888967dedd/bknr8gc8jagfayeomxep.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Product
                    {
                        Name = "Cookbook: Healthy Recipes",
                        Description = "Collection of healthy and delicious recipe ideas",
                        Category = "BOOKS",
                        Price = 27.99m,
                        Stock = 14,
                        ImageUrl = "https://m.media-amazon.com/images/I/51Wc0d5vEzL._UF1000%2C1000_QL80_.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Product
                    {
                        Name = "Gaming Mouse Wireless",
                        Description = "High-precision wireless gaming mouse with RGB lighting",
                        Category = "ELECTRONICS",
                        Price = 59.99m,
                        Stock = 20,
                        ImageUrl = "https://m.media-amazon.com/images/I/61oJ7KZvgdL._UF1000%2C1000_QL80_.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    }
                };

                dbContext.Products.AddRange(sampleProducts);
                await dbContext.SaveChangesAsync();
            }
        }
    }
}
