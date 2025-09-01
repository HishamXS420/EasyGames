using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ECommerceAPI.Migrations
{
  
    public partial class UpdateProductImages : Migration
    {
       
        protected override void Up(MigrationBuilder migrationBuilder)
        {
           
            migrationBuilder.Sql(@"
                UPDATE Products SET ImageUrl = 'https://m.media-amazon.com/images/I/61lyq%2Bls0rL._UF1000%2C1000_QL80_.jpg' 
                WHERE Name = 'Programming Book: Clean Code';
                
                UPDATE Products SET ImageUrl = 'https://royalchessmall.com/cdn/shop/products/20_7713b388-03b2-47e2-8f0a-2c27d9ce2ccf.jpg?v=1679661569&width=1080' 
                WHERE Name = 'Chess Set - Wooden';
                
                UPDATE Products SET ImageUrl = 'https://assets.lego.com/api/v1/image/resize;width=1600,quality=75/blt7ddc8cc0f6fcb885/44f9c56a50e9bd79b48fa9c5fb1c4b2e?w=1600&q=75' 
                WHERE Name = 'LEGO Building Set';
                
                UPDATE Products SET ImageUrl = 'https://m.media-amazon.com/images/I/51rhiQGOzNL._SX374_BO1,204,203,200_.jpg' 
                WHERE Name = 'JavaScript: The Good Parts';
                
                UPDATE Products SET ImageUrl = 'https://images.hasbrotoyshop.com/58a3b7e8-6b26-44ae-975e-6cadf32cd3c1.jpg' 
                WHERE Name = 'Monopoly Board Game';
                
                UPDATE Products SET ImageUrl = 'https://m.media-amazon.com/images/I/61yGVPxFj3L._AC_UF1000,1000_QL80_.jpg' 
                WHERE Name = 'Coffee Mug Set';
                
                UPDATE Products SET ImageUrl = 'https://m.media-amazon.com/images/I/71IfSGl0xbL._AC_UF1000,1000_QL80_.jpg' 
                WHERE Name = 'Smartphone Stand';
                
                UPDATE Products SET ImageUrl = 'https://m.media-amazon.com/images/I/71o32MPxNrL._AC_UF1000,1000_QL80_.jpg' 
                WHERE Name = 'Desk Lamp LED';
                
                UPDATE Products SET ImageUrl = 'https://cdn.spinmaster.com/dccomics.spinmaster.com/static/product-image/1635458756397_batman_s6_v1_6062527_6055953_2.jpg' 
                WHERE Name = 'Action Figure Superhero';
            ");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {

        }
    }
}
