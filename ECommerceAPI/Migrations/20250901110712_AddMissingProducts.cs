using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ECommerceAPI.Migrations
{
 
    public partial class AddMissingProducts : Migration
    {
      
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            
            migrationBuilder.Sql(@"
                IF NOT EXISTS (SELECT 1 FROM Products WHERE Name = 'Wireless Bluetooth Headphones')
                BEGIN
                    INSERT INTO Products (Name, Description, Category, Price, Stock, ImageUrl, CreatedAt, UpdatedAt)
                    VALUES ('Wireless Bluetooth Headphones', 'High-quality wireless headphones with noise cancellation', 'ELECTRONICS', 89.99, 25, 'https://m.media-amazon.com/images/I/61BH8LJsNXL._UF1000%2C1000_QL80_.jpg', GETUTCDATE(), GETUTCDATE())
                END
            ");

            migrationBuilder.Sql(@"
                IF NOT EXISTS (SELECT 1 FROM Products WHERE Name = 'Coffee Mug Set')
                BEGIN
                    INSERT INTO Products (Name, Description, Category, Price, Stock, ImageUrl, CreatedAt, UpdatedAt)
                    VALUES ('Coffee Mug Set', 'Set of 4 ceramic coffee mugs', 'HOME', 24.99, 30, 'https://m.media-amazon.com/images/I/61sXTBE4bFL.jpg', GETUTCDATE(), GETUTCDATE())
                END
            ");

            migrationBuilder.Sql(@"
                IF NOT EXISTS (SELECT 1 FROM Products WHERE Name = 'Smartphone Stand')
                BEGIN
                    INSERT INTO Products (Name, Description, Category, Price, Stock, ImageUrl, CreatedAt, UpdatedAt)
                    VALUES ('Smartphone Stand', 'Adjustable aluminum smartphone and tablet stand', 'ELECTRONICS', 19.99, 35, 'https://m.media-amazon.com/images/I/61srjyM7TFL._UF1000%2C1000_QL80_.jpg', GETUTCDATE(), GETUTCDATE())
                END
            ");

            migrationBuilder.Sql(@"
                IF NOT EXISTS (SELECT 1 FROM Products WHERE Name = 'Yoga Mat Premium')
                BEGIN
                    INSERT INTO Products (Name, Description, Category, Price, Stock, ImageUrl, CreatedAt, UpdatedAt)
                    VALUES ('Yoga Mat Premium', 'Non-slip exercise mat perfect for yoga and fitness', 'FITNESS', 45.99, 22, 'https://m.media-amazon.com/images/I/61hOHIUP12L._UF1000%2C1000_QL80_.jpg', GETUTCDATE(), GETUTCDATE())
                END
            ");

            migrationBuilder.Sql(@"
                IF NOT EXISTS (SELECT 1 FROM Products WHERE Name = 'Desk Lamp LED')
                BEGIN
                    INSERT INTO Products (Name, Description, Category, Price, Stock, ImageUrl, CreatedAt, UpdatedAt)
                    VALUES ('Desk Lamp LED', 'Modern LED desk lamp with adjustable brightness', 'HOME', 39.99, 16, 'https://m.media-amazon.com/images/I/513Mqx%2BkK%2BL.jpg', GETUTCDATE(), GETUTCDATE())
                END
            ");

            migrationBuilder.Sql(@"
                IF NOT EXISTS (SELECT 1 FROM Products WHERE Name = 'Action Figure Superhero')
                BEGIN
                    INSERT INTO Products (Name, Description, Category, Price, Stock, ImageUrl, CreatedAt, UpdatedAt)
                    VALUES ('Action Figure Superhero', 'Collectible superhero action figure with accessories', 'TOYS', 24.99, 28, 'https://www.spinmaster.com/static/053084c05e76b32de5ef56888967dedd/bknr8gc8jagfayeomxep.jpg', GETUTCDATE(), GETUTCDATE())
                END
            ");

            migrationBuilder.Sql(@"
                IF NOT EXISTS (SELECT 1 FROM Products WHERE Name = 'Cookbook: Healthy Recipes')
                BEGIN
                    INSERT INTO Products (Name, Description, Category, Price, Stock, ImageUrl, CreatedAt, UpdatedAt)
                    VALUES ('Cookbook: Healthy Recipes', 'Collection of healthy and delicious recipe ideas', 'BOOKS', 27.99, 14, 'https://m.media-amazon.com/images/I/51Wc0d5vEzL._UF1000%2C1000_QL80_.jpg', GETUTCDATE(), GETUTCDATE())
                END
            ");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            // Remove the added products
            migrationBuilder.Sql("DELETE FROM Products WHERE Name IN ('Wireless Bluetooth Headphones', 'Coffee Mug Set', 'Smartphone Stand', 'Yoga Mat Premium', 'Desk Lamp LED', 'Action Figure Superhero', 'Cookbook: Healthy Recipes');");
        }
    }
}
