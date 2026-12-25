using Microsoft.EntityFrameworkCore;
using ThreeDPrint.Application.Interfaces;
using ThreeDPrint.Domain.Entities;
using ThreeDPrint.Infrastructure.Persistence;

namespace ThreeDPrint.Infrastructure.Repositories;

public class ProductRepository : ARepository<Product>, IProductRepository
{
    public ProductRepository(ThreeDPrintDbContext context) : base(context)
    {
    }

    public async Task<Product?> GetProductByNameAsync(string name)
    {
        return await context.Products.FirstOrDefaultAsync(p => p.ProductName == name);
    }
}