using ThreeDPrint.Domain.Entities;
using ThreeDPrint.Application.Interfaces;

namespace ThreeDPrint.Application.Managers;

public class UserTypeManager
{

    private readonly IRepository<UserType> repository;

    public UserTypeManager(IRepository<UserType> _repository)
    {
        repository = _repository;
    }

    public async Task<UserType?> GetByAccessLevelAsync(int accessLevel)
    {
        return new UserType();
    }
}