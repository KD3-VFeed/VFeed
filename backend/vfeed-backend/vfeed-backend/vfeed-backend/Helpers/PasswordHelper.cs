using Microsoft.AspNetCore.Identity;

namespace vfeed_backend.Helpers;

// All password hashing goes through here.
// Uses ASP.NET Core's built-in PasswordHasher (no extra package needed).
public static class PasswordHelper
{
    // The default hasher never reads the user object, so a plain placeholder is enough.
    private static readonly PasswordHasher<object> Hasher = new();
    private static readonly object NoUser = new();

    public static string Hash(string password)
    {
        return Hasher.HashPassword(NoUser, password);
    }

    public static bool Verify(string password, string hash)
    {
        try
        {
            var result = Hasher.VerifyHashedPassword(NoUser, hash, password);
            return result != PasswordVerificationResult.Failed;
        }
        catch (FormatException)
        {
            // The stored value is not a valid hash (for example the seed placeholder).
            return false;
        }
    }
}
