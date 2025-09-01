using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ECommerceAPI.Migrations
{
  
    public partial class UpdateAllProductImages : Migration
    {
    
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            
            migrationBuilder.Sql("UPDATE Products SET ImageUrl = 'https://m.media-amazon.com/images/I/61BH8LJsNXL._UF1000%2C1000_QL80_.jpg' WHERE Name = 'Wireless Bluetooth Headphones';");
            migrationBuilder.Sql("UPDATE Products SET ImageUrl = 'https://m.media-amazon.com/images/I/61hOHIUP12L._UF1000%2C1000_QL80_.jpg' WHERE Name = 'Yoga Mat Premium';");
            migrationBuilder.Sql("UPDATE Products SET ImageUrl = 'https://m.media-amazon.com/images/I/51Wc0d5vEzL._UF1000%2C1000_QL80_.jpg' WHERE Name = 'Cookbook: Healthy Recipes';");
            
           
            migrationBuilder.Sql(@"
                IF NOT EXISTS (SELECT 1 FROM Products WHERE Name = 'Gaming Mouse Wireless')
                BEGIN
                    INSERT INTO Products (Name, Description, Category, Price, Stock, ImageUrl, CreatedAt, UpdatedAt)
                    VALUES ('Gaming Mouse Wireless', 'High-precision wireless gaming mouse with RGB lighting', 'ELECTRONICS', 59.99, 20, 'https://m.media-amazon.com/images/I/61oJ7KZvgdL._UF1000%2C1000_QL80_.jpg', GETUTCDATE(), GETUTCDATE())
                END
            ");
        }

      
        protected override void Down(MigrationBuilder migrationBuilder)
        {
           
            migrationBuilder.Sql("UPDATE Products SET ImageUrl = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop&crop=center' WHERE Name = 'Wireless Bluetooth Headphones';");
            migrationBuilder.Sql("UPDATE Products SET ImageUrl = 'https://images.unsplash.com/photo-1601925228052-3e37d8ffd8e3?w=400&h=300&fit=crop&crop=center' WHERE Name = 'Yoga Mat Premium';");
            migrationBuilder.Sql("UPDATE Products SET ImageUrl = 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=300&fit=crop&crop=center' WHERE Name = 'Cookbook: Healthy Recipes';");
            
            
            migrationBuilder.Sql("DELETE FROM Products WHERE Name = 'Gaming Mouse Wireless';");
        }
    }
}
