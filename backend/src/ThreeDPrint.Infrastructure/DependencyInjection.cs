using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

using ThreeDPrint.Infrastructure.Persistence;
using ThreeDPrint.Infrastructure.Repositories;

using ThreeDPrint.Application.Interfaces;
using ThreeDPrint.Application.Managers;

namespace ThreeDPrint.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(
        this IServiceCollection services,
        IConfiguration configuration)
    {
        var connectionString =
            configuration.GetConnectionString("DefaultConnection");

        services.AddDbContext<ThreeDPrintDbContext>(options =>
            options.UseNpgsql(connectionString));
        
        // services.AddScoped<IRepository<Product>, ProductRepository>();
        // services.AddScoped<IRepository<User>, UserRepository>();
        services.AddScoped<IRepository<UserTypeManager>, UserTypeRepository>();
        return services;
    }
}