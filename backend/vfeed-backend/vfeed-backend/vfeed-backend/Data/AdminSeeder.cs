using Microsoft.EntityFrameworkCore;
using vfeed_backend.Helpers;
using vfeed_backend.Models;

namespace vfeed_backend.Data;

// Creates the first admin account on startup, if it does not exist yet.
// Credentials come from configuration (User Secrets), never from source code.
public static class AdminSeeder
{
    public static async Task SeedAsync(IServiceProvider services, IConfiguration config)
    {
        var email = config["SeedAdmin:Email"]?.Trim().ToLowerInvariant();
        var password = config["SeedAdmin:Password"];
        var name = config["SeedAdmin:Name"];

        // Nothing configured -> do nothing.
        if (string.IsNullOrWhiteSpace(email) || string.IsNullOrWhiteSpace(password))
        {
            return;
        }

        using var scope = services.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<VfeedDbContext>();

        if (await db.Admins.AnyAsync(a => a.Email == email))
        {
            return;
        }

        var admin = new Admin
        {
            Name = string.IsNullOrWhiteSpace(name) ? "Administrator" : name.Trim(),
            Email = email,
            Password = PasswordHelper.Hash(password),
            Role = "ADMIN",
            Status = "ACTIVE"
        };

        db.Admins.Add(admin);
        await db.SaveChangesAsync();
    }
}
