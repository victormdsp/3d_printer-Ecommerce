using ThreeDPrint.Application.Interfaces;
using ThreeDPrint.Infrastructure.Persistence;

public abstract class ARepository<T> : IRepository<T> where T : class
{

    public ThreeDPrintDbContext context;

    public async Task<T?> GetById(int id)
    {
        return await context.Set<T>().FindAsync(id);
    }
    public async Task<IEnumerable<T>> GetAll()
    {
        return await Task.FromResult(context.Set<T>().ToList());
    }
    public async Task Add(T entity)
    {
        context.Set<T>().Add(entity);
        await Task.CompletedTask;
    }
    public async Task Update(T entity)
    {
        context.Set<T>().Update(entity);
        await Task.CompletedTask;
    }
    public async Task Delete(int id)
    {
        var entity = context.Set<T>().Find(id);
        if (entity != null)
        {
            context.Set<T>().Remove(entity);
        }
        await Task.CompletedTask;
    }
}