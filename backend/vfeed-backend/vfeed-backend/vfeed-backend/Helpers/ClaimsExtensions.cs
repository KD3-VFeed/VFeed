using System.Security.Claims;

namespace vfeed_backend.Helpers;

public static class ClaimsExtensions
{
    // Id of the logged-in caller. Which table it belongs to depends on the role.
    public static int GetId(this ClaimsPrincipal principal)
    {
        var value = principal.FindFirst("sub")?.Value;
        return int.TryParse(value, out var id) ? id : 0;
    }

    public static string GetRole(this ClaimsPrincipal principal)
    {
        return principal.FindFirst("role")?.Value ?? string.Empty;
    }
}
