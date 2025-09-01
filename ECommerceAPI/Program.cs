using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using System.Text;
using ECommerceAPI.Data;
using ECommerceAPI.Models;
using ECommerceAPI.Services;
using ECommerceAPI.Mappings;

var builder = WebApplication.CreateBuilder(args);


builder.Services.AddDbContext<ECommerceDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));


builder.Services.AddIdentity<User, IdentityRole>(options =>
{
    options.Password.RequiredLength = 6;
    options.Password.RequireNonAlphanumeric = false;
    options.Password.RequireUppercase = false;
    options.Password.RequireLowercase = false;
    options.Password.RequireDigit = false;
    options.User.RequireUniqueEmail = true;
})
.AddEntityFrameworkStores<ECommerceDbContext>()
.AddDefaultTokenProviders();

// Add JWT Authentication
var jwtSettings = builder.Configuration.GetSection("JwtSettings");
builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = jwtSettings["Issuer"],
        ValidAudience = jwtSettings["Audience"],
        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSettings["SecretKey"]))
    };
});


builder.Services.AddAutoMapper(typeof(MappingProfile));


builder.Services.AddScoped<IAuthService, AuthService>();
builder.Services.AddScoped<IProductService, ProductService>();
builder.Services.AddScoped<ICartService, CartService>();
builder.Services.AddScoped<IOrderService, OrderService>();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp", policy =>
    {
        policy.WithOrigins("http://localhost:3000", "http://localhost:5173", "http://localhost:5174", "http://localhost:5175", "http://localhost:5176")
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials();
    });
});

builder.Services.AddControllers();


builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo
    {
        Title = "ECommerce API",
        Version = "v1",
        Description = "A comprehensive e-commerce API with authentication and authorization"
    });

    c.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        Description = "JWT Authorization header using the Bearer scheme. Enter 'Bearer' [space] and then your token.",
        Name = "Authorization",
        In = ParameterLocation.Header,
        Type = SecuritySchemeType.ApiKey,
        Scheme = "Bearer"
    });

    c.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference
                {
                    Type = ReferenceType.SecurityScheme,
                    Id = "Bearer"
                }
            },
            Array.Empty<string>()
        }
    });
});

var app = builder.Build();

// Seed database and create roles
using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;
    try
    {
        var context = services.GetRequiredService<ECommerceDbContext>();
        var userManager = services.GetRequiredService<UserManager<User>>();
        var roleManager = services.GetRequiredService<RoleManager<IdentityRole>>();
        
        await context.Database.MigrateAsync();
        await SeedData.InitializeAsync(services, userManager, roleManager);
    }
    catch (Exception ex)
    {
        var logger = services.GetRequiredService<ILogger<Program>>();
        logger.LogError(ex, "An error occurred while seeding the database.");
    }
}

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(c =>
    {
        c.SwaggerEndpoint("/swagger/v1/swagger.json", "ECommerce API V1");
    });
}

// Only use HTTPS redirection if running on HTTPS
var urls = builder.Configuration["ASPNETCORE_URLS"] ?? "";
if (urls.Contains("https"))
{
    app.UseHttpsRedirection();
}

app.UseCors("AllowReactApp");

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

// Auto-start frontend in development
if (app.Environment.IsDevelopment())
{
    _ = Task.Run(async () =>
    {
        try
        {
            await Task.Delay(3000); // Wait 3 seconds for backend to start
            
            var frontendPath = Path.Combine(Directory.GetCurrentDirectory(), "..", "ecommerce-frontend");
            
            if (Directory.Exists(frontendPath))
            {
                Console.WriteLine($"\n🚀 Auto-starting Easy Games Frontend...");
                Console.WriteLine($"📁 Frontend path: {frontendPath}");
                
                // First, check if npm is available
                var npmCheck = new System.Diagnostics.ProcessStartInfo
                {
                    FileName = "npm",
                    Arguments = "--version",
                    WorkingDirectory = frontendPath,
                    UseShellExecute = false,
                    RedirectStandardOutput = true,
                    CreateNoWindow = true
                };
                
                try
                {
                    using var npmProcess = System.Diagnostics.Process.Start(npmCheck);
                    await npmProcess.WaitForExitAsync();
                    
                    if (npmProcess.ExitCode == 0)
                    {
                        // Start the frontend
                        var startInfo = new System.Diagnostics.ProcessStartInfo
                        {
                            FileName = "powershell",
                            Arguments = "-Command \"cd '" + frontendPath + "'; npm run dev\"",
                            WorkingDirectory = frontendPath,
                            UseShellExecute = true,
                            CreateNoWindow = false
                        };
                        
                        System.Diagnostics.Process.Start(startInfo);
                        Console.WriteLine("🎮 Easy Games Frontend started successfully!");
                        Console.WriteLine("🔗 Full Stack Application Ready:");
                        Console.WriteLine("   📱 Frontend: http://localhost:5173");
                        Console.WriteLine("   � Backend:  http://localhost:5021");
                        Console.WriteLine("   📚 Swagger:  http://localhost:5021/swagger");
                    }
                    else
                    {
                        Console.WriteLine("❌ NPM not found. Please install Node.js");
                    }
                }
                catch
                {
                    Console.WriteLine("❌ Could not check npm. Please ensure Node.js is installed");
                }
            }
            else
            {
                Console.WriteLine($"❌ Frontend directory not found: {frontendPath}");
            }
        }
        catch (Exception ex)
        {
            Console.WriteLine($"⚠️ Could not start frontend automatically: {ex.Message}");
            Console.WriteLine("💡 You can start it manually with: cd ecommerce-frontend && npm run dev");
        }
    });
}

app.Run();
