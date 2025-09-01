using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ECommerceAPI.Migrations
{
   
    public partial class CompleteImageUpdate : Migration
    {
       
        protected override void Up(MigrationBuilder migrationBuilder)
        {
           
            
            // programming Book: Clean Code - Open Library
            migrationBuilder.Sql(@"
                UPDATE Products 
                SET ImageUrl = 'https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg'
                WHERE ProductId = 1
            ");

            // Chess Set - Wooden - Wikimedia Commons
            migrationBuilder.Sql(@"
                UPDATE Products 
                SET ImageUrl = 'https://upload.wikimedia.org/wikipedia/commons/6/6f/ChessSet.jpg'
                WHERE ProductId = 2
            ");

            // LEGO Building Set - Wikimedia Commons
            migrationBuilder.Sql(@"
                UPDATE Products 
                SET ImageUrl = 'https://upload.wikimedia.org/wikipedia/commons/3/32/Lego_Color_Bricks.jpg'
                WHERE ProductId = 3
            ");

            // JavaScript: The Good Parts (Already working - Open Library)
            migrationBuilder.Sql(@"
                UPDATE Products 
                SET ImageUrl = 'https://covers.openlibrary.org/b/isbn/9780596517748-L.jpg'
                WHERE ProductId = 4
            ");

            // Monopoly Board Game (Already working - Wikimedia)
            migrationBuilder.Sql(@"
                UPDATE Products 
                SET ImageUrl = 'https://upload.wikimedia.org/wikipedia/commons/5/5d/Monopoly_board_on_wooden_table.jpg'
                WHERE ProductId = 5
            ");

            // Gaming Mouse Wireless (Already working - Wikimedia)
            migrationBuilder.Sql(@"
                UPDATE Products 
                SET ImageUrl = 'https://upload.wikimedia.org/wikipedia/commons/5/58/VGN_Dragonfly_F_1MW_Wireless_Gaming_Mouse_-_2014.jpg'
                WHERE ProductId = 6
            ");

            // Wireless Bluetooth Headphones (Already working - Wikimedia)
            migrationBuilder.Sql(@"
                UPDATE Products 
                SET ImageUrl = 'https://upload.wikimedia.org/wikipedia/commons/0/0d/Havit_H600BT.jpg'
                WHERE ProductId = 7
            ");

            // Coffee Mug Set - Wikimedia Commons
            migrationBuilder.Sql(@"
                UPDATE Products 
                SET ImageUrl = 'https://upload.wikimedia.org/wikipedia/commons/f/f8/Coffee_cup_icon.png'
                WHERE ProductId = 8
            ");

            // Smartphone Stand - Wikimedia Commons
            migrationBuilder.Sql(@"
                UPDATE Products 
                SET ImageUrl = 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Phone_stand.jpg'
                WHERE ProductId = 9
            ");

            // Yoga Mat Premium (Already working - Wikimedia)
            migrationBuilder.Sql(@"
                UPDATE Products 
                SET ImageUrl = 'https://upload.wikimedia.org/wikipedia/commons/4/40/Yoga_mat.jpg'
                WHERE ProductId = 10
            ");

            // Desk Lamp LED - Wikimedia Commons
            migrationBuilder.Sql(@"
                UPDATE Products 
                SET ImageUrl = 'https://upload.wikimedia.org/wikipedia/commons/e/e4/Desk_lamp.jpg'
                WHERE ProductId = 11
            ");

            // Action Figure Superhero - Wikimedia Commons
            migrationBuilder.Sql(@"
                UPDATE Products 
                SET ImageUrl = 'https://upload.wikimedia.org/wikipedia/commons/f/fc/Action_figure_collection.jpg'
                WHERE ProductId = 12
            ");

            // Cookbook: Healthy Recipes (Already working - Wikimedia)
            migrationBuilder.Sql(@"
                UPDATE Products 
                SET ImageUrl = 'https://upload.wikimedia.org/wikipedia/commons/0/02/Cookery_Books_in_the_Kitchen.jpg'
                WHERE ProductId = 13
            ");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {

        }
    }
}
