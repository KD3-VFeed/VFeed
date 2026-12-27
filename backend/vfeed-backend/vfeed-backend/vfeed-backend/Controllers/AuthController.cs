using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using vfeed_backend.Data;
using vfeed_backend.Dtos;
using vfeed_backend.Helpers;
using vfeed_backend.Services;
using AppUser = vfeed_backend.Models.User;

namespace vfeed_backend.Controllers;

// Customer sign up / sign in.
[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private readonly VfeedDbContext _db;
    private readonly JwtTokenService _jwt;

    public AuthController(VfeedDbContext db, JwtTokenService jwt)
    {
        _db = db;
        _jwt = jwt;
    }

    // POST /api/auth/register
    [HttpPost("register")]
    public async Task<IActionResult> Register(RegisterRequest request)
    {
        var email = request.Email.Trim().ToLowerInvariant();

        if (await _db.Users.AnyAsync(u => u.Email == email))
        {
            return Conflict(new { message = "An account with this email already exists." });
        }

        var user = new AppUser
        {
            Name = request.Name.Trim(),
            Email = email,
            Password = PasswordHelper.Hash(request.Password),
            Phone = request.Phone?.Trim(),
            Role = "USER",       // never taken from the client
            Status = "ACTIVE"
        };

        _db.Users.Add(user);
        await _db.SaveChangesAsync();

        return StatusCode(StatusCodes.Status201Created, ToResponse(user));
    }

    // POST /api/auth/login
    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginRequest request)
    {
        var email = request.Email.Trim().ToLowerInvariant();
        var user = await _db.Users.FirstOrDefaultAsync(u => u.Email == email);

        // Same message for "no such email" and "wrong password".
        if (user is null || !PasswordHelper.Verify(request.Password, user.Password))
        {
            return Unauthorized(new { message = "Invalid email or password." });
        }

        // Checked only after the password is correct.
        if (user.Status != "ACTIVE")
        {
            return StatusCode(StatusCodes.Status403Forbidden,
                new { message = "Your account is deactivated. Please contact support." });
        }

        var (token, expiresAt) = _jwt.CreateToken(user.Id, user.Name, user.Email, user.Role);

        return Ok(new AuthResponse
        {
            Message = "Login successful.",
            Token = token,
            ExpiresAt = expiresAt,
            Role = user.Role,
            Profile = ToResponse(user)
        });
    }

    // GET /api/auth/me   (works with a user, restaurant or admin token)
    [Authorize]
    [HttpGet("me")]
    public IActionResult Me()
    {
        return Ok(new
        {
            id = User.GetId(),
            role = User.GetRole(),
            name = User.FindFirst("name")?.Value,
            email = User.FindFirst("email")?.Value
        });
    }

    private static UserResponse ToResponse(AppUser u) => new()
    {
        Id = u.Id,
        Name = u.Name,
        Email = u.Email,
        Phone = u.Phone,
        Role = u.Role,
        Status = u.Status,
        CreatedAt = u.CreatedAt
    };
}
