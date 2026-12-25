using Microsoft.Extensions.DependencyInjection;
using ThreeDPrint.Application.Managers;

namespace ThreeDPrint.Application;

public static class DependencyInjection
{
    public static IServiceCollection AddApplication(
        this IServiceCollection services)
    {
        // Managers
        services.AddScoped<UserTypeManager>();
        services.AddScoped<UsersManager>();
        services.AddScoped<ProductManager>();

        return services;
    }
}