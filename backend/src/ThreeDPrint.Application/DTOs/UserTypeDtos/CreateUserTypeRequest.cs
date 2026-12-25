using System.ComponentModel.DataAnnotations;

namespace ThreeDPrint.Application.DTOs.UserTypeDtos;

public class CreateUserTypeRequest
{
    [Required]
    public string Name { get; set; } = string.Empty;
    [Required]
    [Range(1, int.MaxValue, ErrorMessage = "Access level must be greater than 0.")]
    public int AccessLevel { get; set; }
}