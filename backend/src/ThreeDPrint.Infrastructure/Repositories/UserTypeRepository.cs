using ThreeDPrint.Application.Managers;
using ThreeDPrint.Domain.Entities;

namespace ThreeDPrint.Infrastructure.Repositories;

public class UserTypeRepository : ARepository<UserTypeManager>
{
    public UserType GetUserTypeByAccessLevel(int accessLevel)
    {
        return new UserType();
    }
}