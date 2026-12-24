using ThreeDPrint.Domain.Entities;
using ThreeDPrint.Infrastructure.Persistence;
using ThreeDPrint.Application.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace ThreeDPrint.Infrastructure.Repositories;

public class UserTypeRepository : ARepository<UserType>, IUserTypeRepository
{
    public UserTypeRepository(ThreeDPrintDbContext context)
        : base(context)
    {
    }

    public async Task<UserType?> GetUserTypeByAccessLevel(int accessLevel)
    {
        return await Task.FromResult(context.UserTypes.FirstOrDefault(utype => utype.UtypeAccessLevel == accessLevel));
    }

    public async Task<UserType?> CheckIfAlreadyExistsAsync(string name, int accessLevel)
    {
        UserType? userType = await context.UserTypes.FirstOrDefaultAsync(utype => utype.UtypeName == name || utype.UtypeAccessLevel == accessLevel);
        return userType ?? null;
    }
}