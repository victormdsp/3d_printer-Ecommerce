using ThreeDPrint.Application.Interfaces;
using ThreeDPrint.Domain.Entities;

namespace ThreeDPrint.Application.Managers;

public class UsersManager
{
    private readonly IUsersRepository usersRepository;

    public UsersManager(IUsersRepository _usersRepository)
    {
        usersRepository = _usersRepository;
    }

    // Get Methods

    public async Task<User?> GetUserByIdAsync(int id)
    {
        return await usersRepository.GetByIdAsync(id);
    }

    public async Task<IEnumerable<User>> GetAllUsersAsync()
    {
        return await usersRepository.GetAllAsync();
    }

    // Post Methods

    public async Task CreateUserAsync(User userEntity)
    {
        await usersRepository.AddAsync(userEntity);
    }

    public async Task<User?> GetUserByEmailAsync(string email)
    {
        return await usersRepository.GetUserByEmailAsync(email);
    }
}