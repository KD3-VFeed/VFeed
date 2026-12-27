using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using vfeed_backend.Data;
using vfeed_backend.Dtos;
using vfeed_backend.Helpers;
using vfeed_backend.Services;

namespace vfeed_backend.Controllers;

// Admin sign in only. There is no public admin sign up; the first admin comes from AdminSeeder.
[ApiController]
[Route("api/admin/auth")]
public class AdminAuthController : ControllerBase
{
    private readonly VfeedDbContext _db;
    private readonly JwtTokenService _jwt;

    public AdminAuthController(VfeedDbContext db, JwtTokenService jwt)
    {
        _db = db;
        _jwt = jwt;
    }

    // POST /api/admin/auth/login
    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginRequest request)
    {
        var email = request.Email.Trim().ToLowerInvariant();
        var admin = await _db.Admins.FirstOrDefaultAsync(a => a.Email == email);

        if (admin is null || !PasswordHelper.Verify(request.Password, admin.Password))
        {
            return Unauthorized(new { message = "Invalid email or password." });
        }

        if (admin.Status != "ACTIVE")
        {
            return StatusCode(StatusCodes.Status403Forbidden,
                new { message = "This admin account is blocked." });
        }

        var (token, expiresAt) = _jwt.CreateToken(admin.Id, admin.Name, admin.Email, admin.Role);

        return Ok(new AuthResponse
        {
            Message = "Admin login successful.",
            Token = token,
            ExpiresAt = expiresAt,
            Role = admin.Role,
            Profile = new { admin.Id, admin.Name, admin.Email, admin.Role, admin.CreatedAt }
        });
    }
}
