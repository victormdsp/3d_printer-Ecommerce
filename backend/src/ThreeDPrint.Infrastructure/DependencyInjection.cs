using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using ThreeDPrint.Infrastructure.Persistence;

namespace ThreeDPrint.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(
        this IServiceCollection services,
        IConfiguration configuration)
    {
        var connectionString =
            configuration.GetConnectionString("DefaultConnection");

        // services.AddDbContext<ThreeDPrintDbContext>(options =>
        //     options.UseNpgsql(connectionString));

        return services;
    }
}