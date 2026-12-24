using ThreeDPrint.Domain.Entities;

namespace ThreeDPrint.Application.Interfaces;

public interface IUserTypeRepository : IRepository<UserType>
{
    Task<UserType?> GetUserTypeByAccessLevel(int accessLevel);
    Task<UserType?> CheckIfAlreadyExistsAsync(string name, int accessLevel);
}