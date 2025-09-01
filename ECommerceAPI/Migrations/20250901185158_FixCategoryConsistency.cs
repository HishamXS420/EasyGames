using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ECommerceAPI.Migrations
{
    /// <inheritdoc />
    public partial class FixCategoryConsistency : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            // Normalize category naming to proper case
            migrationBuilder.Sql("UPDATE Products SET Category = 'Books' WHERE Category = 'BOOKS' OR Category = 'books'");
            migrationBuilder.Sql("UPDATE Products SET Category = 'Games' WHERE Category = 'GAMES' OR Category = 'games'");
            migrationBuilder.Sql("UPDATE Products SET Category = 'Toys' WHERE Category = 'TOYS' OR Category = 'toys'");
            migrationBuilder.Sql("UPDATE Products SET Category = 'Electronics' WHERE Category = 'ELECTRONICS' OR Category = 'electronics'");
            migrationBuilder.Sql("UPDATE Products SET Category = 'Home' WHERE Category = 'HOME' OR Category = 'home'");
            migrationBuilder.Sql("UPDATE Products SET Category = 'Fitness' WHERE Category = 'FITNESS' OR Category = 'fitness'");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            // Revert changes if needed
            migrationBuilder.Sql("UPDATE Products SET Category = 'BOOKS' WHERE Category = 'Books'");
            migrationBuilder.Sql("UPDATE Products SET Category = 'GAMES' WHERE Category = 'Games'");
            migrationBuilder.Sql("UPDATE Products SET Category = 'TOYS' WHERE Category = 'Toys'");
            migrationBuilder.Sql("UPDATE Products SET Category = 'ELECTRONICS' WHERE Category = 'Electronics'");
            migrationBuilder.Sql("UPDATE Products SET Category = 'HOME' WHERE Category = 'Home'");
            migrationBuilder.Sql("UPDATE Products SET Category = 'FITNESS' WHERE Category = 'Fitness'");
        }
    }
}
