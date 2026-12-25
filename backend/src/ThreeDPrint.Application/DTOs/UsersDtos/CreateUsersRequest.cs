using System.ComponentModel.DataAnnotations;

namespace ThreeDPrint.Application.DTOs.UsersDtos;


public class CreateUsersRequest
{
    [Required]
    public string UserName { get; set; } = string.Empty;
    [Required]
    [EmailAddress]
    public string UserEmail { get; set; } = string.Empty;
    [Required]
    [StringLength(100, MinimumLength = 6)]
    public string UserPassword { get; set; } = string.Empty;
    [Required]
    public int UserTypeId { get; set; }
}