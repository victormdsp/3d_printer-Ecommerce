using ThreeDPrint.Infrastructure;
using Microsoft.EntityFrameworkCore;
// using ThreeDPrint.Infrastructure.Persistence;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddInfrastructure(builder.Configuration);

builder.Services.AddControllers();

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

var app = builder.Build();

// using (var scope = app.Services.CreateScope())
// {
//     var db = scope.ServiceProvider
//         .GetRequiredService<ThreeDPrintDbContext>();

//     var connected = await db.Database.CanConnectAsync();

//     Console.WriteLine(
//         connected
//             ? "Database connection successful!"
//             : "Could not connect to database."
//     );
// }


// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.MapGet("/home", () =>
{
    return "Hello, Victor!";
})
.WithName("GetWeatherForecast");

app.Run();

record WeatherForecast(DateOnly Date, int TemperatureC, string? Summary)
{
    public int TemperatureF => 32 + (int)(TemperatureC / 0.5556);
}
