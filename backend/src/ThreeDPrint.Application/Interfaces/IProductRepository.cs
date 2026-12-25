using ThreeDPrint.Domain.Entities;

namespace ThreeDPrint.Application.Interfaces;

public interface IProductRepository : IRepository<Product>
{
    Task<Product?> GetProductByNameAsync(string name);
}