using Microsoft.AspNetCore.Mvc;
using ThreeDPrint.Application.Managers;
using ThreeDPrint.Application.DTOs.UserTypeDtos;
using ThreeDPrint.Domain.Entities;

namespace ThreeDPrint.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UserTypeController : ControllerBase
{
    private readonly UserTypeManager userTypeManager;

    public UserTypeController(UserTypeManager _userTypeManager)
    {
        userTypeManager = _userTypeManager;
    }

    // Get Methods

    [HttpGet]
    public async Task<IActionResult> GetAllUserTypes()
    {
        var userTypes = await userTypeManager.GetAllAsync();
        if (userTypes == null || !userTypes.Any())
        {
            return Ok("Empty");
        }
        return Ok(userTypes);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetUserTypeById(int id)
    {
        var userType = await userTypeManager.GetByIdAsync(id);
        if (userType == null)
        {
            return NotFound();
        }
        return Ok(userType);
    }

    [HttpGet("access-level/{accessLevel}")]
    public async Task<IActionResult> GetUserTypeByAccessLevel(int accessLevel)
    {
        var userType = await userTypeManager.GetByAccessLevelAsync(accessLevel);
        if (userType == null)
        {
            return NotFound();
        }
        return Ok(userType);
    }

    // Post Methods

    [HttpPost]
    public async Task<IActionResult> CreateUserType([FromBody] CreateUserTypeRequest request)
    {
        if (await userTypeManager.CheckIfAlreadyExistsAsync(request.Name, request.AccessLevel))
        {
            return Conflict("User type with the same access level already exists.");
        }

        var userType = new UserType
        {
            UtypeName = request.Name,
            UtypeAccessLevel = request.AccessLevel
        };

        await userTypeManager.CreateUserTypeAsync(userType);
        return CreatedAtAction(
            nameof(GetUserTypeById), 
            new { id = userType.UtypeId }, 
            userType);
    }
}