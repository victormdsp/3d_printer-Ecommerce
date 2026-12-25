using Microsoft.AspNetCore.Mvc;
using ThreeDPrint.Application.Managers;
using ThreeDPrint.Domain.Entities;
using ThreeDPrint.Application.DTOs.UsersDtos;

namespace ThreeDPrint.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UsersController : ControllerBase
{
    private readonly UsersManager usersManager;

    public UsersController(UsersManager _usersManager)
    {
        usersManager = _usersManager;
    }

    // Get Methods

    [HttpGet("{id}")]
    public async Task<IActionResult> GetUserByIdAsync(int id)
    {
        User? user = await usersManager.GetUserByIdAsync(id);
        if (user == null)
        {
            return NotFound();
        }
        return Ok(user);
    }

    [HttpGet]
    public async Task<IActionResult> GetAllUsersAsync()
    {
        var users = await usersManager.GetAllUsersAsync();
        if (users == null)
        {
            return NotFound();
        }
        return Ok(users);
    }

    // Post Methods

    [HttpPost]
    public async Task<IActionResult> CreateUser([FromBody] CreateUsersRequest request)
    {
        var user = new User
        {
            UserName = request.UserName,
            UserEmail = request.UserEmail,
            UserPassword = request.UserPassword,
            UtypeId = request.UserTypeId
        };

        await usersManager.CreateUserAsync(user);
        return Ok();
    }

    [HttpPost("email")]
    public async Task<IActionResult> GetUserByEmailAsync([FromBody] string email)
    {
        var user = await usersManager.GetUserByEmailAsync(email);
        if (user == null)
        {
            return NotFound();
        }
        return Ok(user);
    }
}