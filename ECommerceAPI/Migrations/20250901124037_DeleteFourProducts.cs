using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ECommerceAPI.Migrations
{
  
    public partial class DeleteFourProducts : Migration
    {
      
        protected override void Up(MigrationBuilder migrationBuilder)
        {
           
            migrationBuilder.Sql(@"
                DELETE FROM CartItems 
                WHERE ProductId IN (
                    SELECT ProductId FROM Products 
                    WHERE Name IN ('Gaming Mouse Wireless', 'Monopoly Board Game', 'Wireless Bluetooth Headphones', 'Yoga Mat Premium')
                )
            ");

           
            migrationBuilder.Sql(@"
                DELETE FROM Products 
                WHERE Name = 'Gaming Mouse Wireless'
            ");

            migrationBuilder.Sql(@"
                DELETE FROM Products 
                WHERE Name = 'Monopoly Board Game'
            ");

            migrationBuilder.Sql(@"
                DELETE FROM Products 
                WHERE Name = 'Wireless Bluetooth Headphones'
            ");

            migrationBuilder.Sql(@"
                DELETE FROM Products 
                WHERE Name = 'Yoga Mat Premium'
            ");
        }

       
        protected override void Down(MigrationBuilder migrationBuilder)
        {

        }
    }
}
