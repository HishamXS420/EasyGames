using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ECommerceAPI.Migrations
{
    /// <inheritdoc />
    public partial class FixProductImagesNow : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            // action Figure Superhero Using actual product image
            migrationBuilder.Sql(@"
                UPDATE Products
                SET ImageUrl = 'https://m.media-amazon.com/images/I/71Q1Iu4suSL._AC_UF894,1000_QL80_.jpg'
                WHERE Name = 'Action Figure Superhero'
            ");

            // coffee Mug Set Using actual ceramic mug set image  
            migrationBuilder.Sql(@"
                UPDATE Products
                SET ImageUrl = 'https://m.media-amazon.com/images/I/61sXTBE4bFL.jpg'
                WHERE Name = 'Coffee Mug Set'
            ");

            // desk Lamp LED  Using actual LED desk lamp image
            migrationBuilder.Sql(@"
                UPDATE Products
                SET ImageUrl = 'https://m.media-amazon.com/images/I/513Mqx%2BkK%2BL.jpg'
                WHERE Name = 'Desk Lamp LED'
            ");

            // Gaming Mouse Wireless Wikimedia actual gaming mouse
            migrationBuilder.Sql(@"
                UPDATE Products
                SET ImageUrl = 'https://upload.wikimedia.org/wikipedia/commons/5/58/VGN_Dragonfly_F_1MW_Wireless_Gaming_Mouse_-_2014.jpg'
                WHERE Name = 'Gaming Mouse Wireless'
            ");

            // Monopoly Board Game - Wikimedia actual monopoly board
            migrationBuilder.Sql(@"
                UPDATE Products
                SET ImageUrl = 'https://upload.wikimedia.org/wikipedia/commons/5/5d/Monopoly_board_on_wooden_table.jpg'
                WHERE Name = 'Monopoly Board Game'
            ");

            // Smartphone Stand Using actual phone stand image
            migrationBuilder.Sql(@"
                UPDATE Products
                SET ImageUrl = 'https://m.media-amazon.com/images/I/61srjyM7TFL._UF1000,1000_QL80_.jpg'
                WHERE Name = 'Smartphone Stand'
            ");

            // wireless Bluetooth Headphones Wikimedia actual headphones
            migrationBuilder.Sql(@"
                UPDATE Products
                SET ImageUrl = 'https://upload.wikimedia.org/wikipedia/commons/0/0d/Havit_H600BT.jpg'
                WHERE Name = 'Wireless Bluetooth Headphones'
            ");

            // yoga Mat Premium Wikimedia actual yoga matt
            migrationBuilder.Sql(@"
                UPDATE Products
                SET ImageUrl = 'https://upload.wikimedia.org/wikipedia/commons/4/40/Yoga_mat.jpg'
                WHERE Name = 'Yoga Mat Premium'
            ");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {

        }
    }
}
