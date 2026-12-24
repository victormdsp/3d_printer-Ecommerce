using Microsoft.EntityFrameworkCore;
using ThreeDPrint.Application.Interfaces;
using ThreeDPrint.Domain.Entities;
using ThreeDPrint.Infrastructure.Persistence;

namespace ThreeDPrint.Infrastructure.Repositories;

public class UsersRepository : ARepository<User>, IUsersRepository
{
    public UsersRepository(ThreeDPrintDbContext _context) : base(_context)
    {
    }

    public async Task<User?> GetUserByEmailAsync(string email)
    {
        return await context.Set<User>().FirstOrDefaultAsync(u => u.UserEmail == email);
    }
}