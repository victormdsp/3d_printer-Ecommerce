using System.ComponentModel.DataAnnotations;

namespace ThreeDPrint.Application.DTOs.ProductDtos;

public class CreateProductRequest
{
    [Required]
    public string ProductName { get; set; } = string.Empty;
    [Required]
    public string ProductDescription { get; set; } = string.Empty;
    [Required]
    public decimal ProductPrice { get; set; }
    [Required]
    public int ProductTotalInStock { get; set; } = 0;
}