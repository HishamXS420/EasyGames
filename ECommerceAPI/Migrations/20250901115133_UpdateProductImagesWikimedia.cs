using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ECommerceAPI.Migrations
{

    public partial class UpdateProductImagesWikimedia : Migration
    {
       
        protected override void Up(MigrationBuilder migrationBuilder)
        {
           
            migrationBuilder.Sql("UPDATE Products SET ImageUrl = 'https://upload.wikimedia.org/wikipedia/commons/0/02/Cookery_Books_in_the_Kitchen.jpg' WHERE Name = 'Cookbook: Healthy Recipes';");
            migrationBuilder.Sql("UPDATE Products SET ImageUrl = 'https://upload.wikimedia.org/wikipedia/commons/5/58/VGN_Dragonfly_F_1MW_Wireless_Gaming_Mouse_-_2014.jpg' WHERE Name = 'Gaming Mouse Wireless';");
            migrationBuilder.Sql("UPDATE Products SET ImageUrl = 'https://covers.openlibrary.org/b/isbn/9780596517748-L.jpg' WHERE Name = 'JavaScript: The Good Parts';");
            migrationBuilder.Sql("UPDATE Products SET ImageUrl = 'https://upload.wikimedia.org/wikipedia/commons/0/0d/Havit_H600BT.jpg' WHERE Name = 'Wireless Bluetooth Headphones';");
            migrationBuilder.Sql("UPDATE Products SET ImageUrl = 'https://upload.wikimedia.org/wikipedia/commons/4/40/Yoga_mat.jpg' WHERE Name = 'Yoga Mat Premium';");
            migrationBuilder.Sql("UPDATE Products SET ImageUrl = 'https://upload.wikimedia.org/wikipedia/commons/5/5d/Monopoly_board_on_wooden_table.jpg' WHERE Name = 'Monopoly Board Game';");
        }

      
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            // Revert to previous URLs if needed
            migrationBuilder.Sql("UPDATE Products SET ImageUrl = 'https://m.media-amazon.com/images/I/51Wc0d5vEzL._UF1000%2C1000_QL80_.jpg' WHERE Name = 'Cookbook: Healthy Recipes';");
            migrationBuilder.Sql("UPDATE Products SET ImageUrl = 'https://m.media-amazon.com/images/I/61oJ7KZvgdL._UF1000%2C1000_QL80_.jpg' WHERE Name = 'Gaming Mouse Wireless';");
            migrationBuilder.Sql("UPDATE Products SET ImageUrl = 'https://m.media-amazon.com/images/I/7185IMvz88L._UF1000%2C1000_QL80_.jpg' WHERE Name = 'JavaScript: The Good Parts';");
            migrationBuilder.Sql("UPDATE Products SET ImageUrl = 'https://m.media-amazon.com/images/I/61BH8LJsNXL._UF1000%2C1000_QL80_.jpg' WHERE Name = 'Wireless Bluetooth Headphones';");
            migrationBuilder.Sql("UPDATE Products SET ImageUrl = 'https://m.media-amazon.com/images/I/61hOHIUP12L._UF1000%2C1000_QL80_.jpg' WHERE Name = 'Yoga Mat Premium';");
            migrationBuilder.Sql("UPDATE Products SET ImageUrl = 'https://www.hasbro.com/common/productimages/en_US/7EABAF9750569047F5778F4663C79E75/ee616120d6a46a0dc71d39ce6857290414129b14.jpg' WHERE Name = 'Monopoly Board Game';");
        }
    }
}
