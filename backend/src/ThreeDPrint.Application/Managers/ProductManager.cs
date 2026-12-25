using ThreeDPrint.Application.Interfaces;
using ThreeDPrint.Domain.Entities;

namespace ThreeDPrint.Application.Managers;

public class ProductManager
{
    private readonly IProductRepository productRepository;

    public ProductManager(IProductRepository _productRepository)
    {
        productRepository = _productRepository;
    }

    // Get Methods

    public async Task<Product?> GetByIdAsync(int id)
    {
        return await productRepository.GetByIdAsync(id);
    }

    public async Task<IEnumerable<Product>> GetAllAsync()
    {
        return await productRepository.GetAllAsync();
    }

    // Post Methods

    public async Task<Product> CreateAsync(Product product)
    {
        await productRepository.AddAsync(product);
        return product;
    }

    // Put Methods

    public async Task UpdateAsync(Product product)
    {
        await productRepository.UpdateAsync(product);
    }

    // Delete Methods

    public async Task DeleteAsync(int id)
    {
        await productRepository.DeleteAsync(id);
    }
}