using Microsoft.AspNetCore.Mvc;
using ThreeDPrint.Application.Managers;
using ThreeDPrint.Domain.Entities;
using ThreeDPrint.Application.DTOs.ProductDtos;

namespace ThreeDPrint.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductController : ControllerBase
{
    private readonly ProductManager productManager;

    public ProductController(ProductManager _productManager)
    {
        productManager = _productManager;
    }

    // Get Methods

    [HttpGet]
    public async Task<IActionResult> GetAllProducts()
    {
        var products = await productManager.GetAllAsync();
        return Ok(products);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetProductById(int id)
    {
        var product = await productManager.GetByIdAsync(id);
        if (product == null)
        {
            return NotFound();
        }
        return Ok(product);
    }

    // Post Methods

    [HttpPost]
    public async Task<IActionResult> CreateProduct([FromBody] CreateProductRequest product)
    {
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }

        Product newProduct = new Product
        {
            ProductName = product.ProductName,
            ProductDescription = product.ProductDescription,
            ProductPrice = product.ProductPrice,
            ProductTotalInStock = product.ProductTotalInStock
        };

        await productManager.CreateAsync(newProduct);
        return CreatedAtAction(nameof(GetProductById), new { id = newProduct.ProductId }, newProduct);
    }

    // Put Methods

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateProduct(int id, [FromBody] Product product)
    {
        if (id != product.ProductId || !ModelState.IsValid)
        {
            return BadRequest();
        }

        var existingProduct = await productManager.GetByIdAsync(id);
        if (existingProduct == null)
        {
            return NotFound();
        }

        await productManager.UpdateAsync(product);
        return NoContent();
    }

    // Delete Methods

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteProduct(int id)
    {
        var existingProduct = await productManager.GetByIdAsync(id);
        if (existingProduct == null)
        {
            return NotFound();
        }

        await productManager.DeleteAsync(id);
        return NoContent();
    }
}