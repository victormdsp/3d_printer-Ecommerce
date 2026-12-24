using ThreeDPrint.Application.Interfaces;
using ThreeDPrint.Infrastructure.Persistence;

public abstract class ARepository<T> : IRepository<T> where T : class
{

    public ThreeDPrintDbContext context;

    public ARepository(ThreeDPrintDbContext _context)
    {
        context = _context;
    }

    public async Task<T?> GetByIdAsync(int id)
    {
        return await context.Set<T>().FindAsync(id);
    }
    public async Task<IEnumerable<T>> GetAllAsync()
    {
        return await Task.FromResult(context.Set<T>().ToList());
    }
    public async Task AddAsync(T entity)
    {
        await context.Set<T>().AddAsync(entity);
        await context.SaveChangesAsync();
    }
    public async Task UpdateAsync(T entity)
    {
        context.Set<T>().Update(entity);
        await context.SaveChangesAsync();
    }
    public async Task DeleteAsync(int id)
    {
        var entity = await context.Set<T>().FindAsync(id);
        if (entity != null)
        {
            context.Set<T>().Remove(entity);
        }
        await context.SaveChangesAsync();
    }
}