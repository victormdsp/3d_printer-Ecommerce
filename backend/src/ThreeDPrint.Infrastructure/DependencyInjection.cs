using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

using ThreeDPrint.Infrastructure.Persistence;
using ThreeDPrint.Infrastructure.Repositories;

using ThreeDPrint.Application.Interfaces;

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
        
        services.AddScoped<IUsersRepository, UsersRepository>();
        services.AddScoped<IUserTypeRepository, UserTypeRepository>();
        services.AddScoped<IProductRepository, ProductRepository>();
        return services;
    }
}