using ThreeDPrint.Domain.Entities;

namespace ThreeDPrint.Application.Interfaces;

public interface IUsersRepository : IRepository<User>
{
    Task<User?> GetUserByEmailAsync(string email);
}