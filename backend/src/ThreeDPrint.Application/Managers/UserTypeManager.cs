using ThreeDPrint.Domain.Entities;
using ThreeDPrint.Application.Interfaces;

namespace ThreeDPrint.Application.Managers;

public class UserTypeManager
{

    private readonly IUserTypeRepository repository;

    public UserTypeManager(IUserTypeRepository _repository)
    {
        repository = _repository;
    }

    // Get Methods
    public async Task<UserType?> GetByAccessLevelAsync(int accessLevel)
    {
        return await repository.GetUserTypeByAccessLevel(accessLevel);
    }

    public async Task<UserType?> GetByIdAsync(int id)
    {
        return await repository.GetByIdAsync(id);
    }

    public async Task<IEnumerable<UserType>> GetAllAsync()
    {
        return await repository.GetAllAsync();
    }

    public async Task<bool> CheckIfAlreadyExistsAsync(string name, int accessLevel)
    {
        var existingUserType = await repository.CheckIfAlreadyExistsAsync(name, accessLevel);

        if (existingUserType != null && existingUserType.UtypeName == name)
        {
            string messageError = $"A UserType with the name {name} already exists.";
            throw new InvalidOperationException(messageError);
        }

        return existingUserType != null;
    }

    // Post Methods

    public async Task CreateUserTypeAsync(UserType userType)
    {
        await repository.AddAsync(userType);
    }
}