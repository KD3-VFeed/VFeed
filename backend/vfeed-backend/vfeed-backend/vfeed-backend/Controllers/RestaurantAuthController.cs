using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using vfeed_backend.Data;
using vfeed_backend.Dtos;
using vfeed_backend.Helpers;
using vfeed_backend.Models;
using vfeed_backend.Services;

namespace vfeed_backend.Controllers;

// Restaurant sign up / sign in. A new restaurant stays PENDING until an admin approves it.
[ApiController]
[Route("api/restaurant/auth")]
public class RestaurantAuthController : ControllerBase
{
    private readonly VfeedDbContext _db;
    private readonly JwtTokenService _jwt;

    public RestaurantAuthController(VfeedDbContext db, JwtTokenService jwt)
    {
        _db = db;
        _jwt = jwt;
    }

    // POST /api/restaurant/auth/register
    [HttpPost("register")]
    public async Task<IActionResult> Register(RestaurantRegisterRequest request)
    {
        var email = request.Email.Trim().ToLowerInvariant();

        if (await _db.Restaurants.AnyAsync(r => r.Email == email))
        {
            return Conflict(new { message = "A restaurant with this email already exists." });
        }

        if (!await _db.Cities.AnyAsync(c => c.Id == request.CityId))
        {
            return BadRequest(new { message = "Selected city does not exist." });
        }

        var restaurant = new Restaurant
        {
            CityId = request.CityId,
            Name = request.Name.Trim(),
            Email = email,
            Password = PasswordHelper.Hash(request.Password),
            Phone = request.Phone?.Trim(),
            Address = request.Address?.Trim(),
            Pincode = request.Pincode?.Trim(),
            Latitude = request.Latitude,
            Longitude = request.Longitude,
            Description = request.Description?.Trim(),
            Status = "PENDING"      // admin must approve before login works
        };

        _db.Restaurants.Add(restaurant);
        await _db.SaveChangesAsync();

        return StatusCode(StatusCodes.Status201Created, new
        {
            message = "Registered. Your restaurant is awaiting admin approval.",
            restaurant = new { restaurant.Id, restaurant.Name, restaurant.Email, restaurant.Status }
        });
    }

    // POST /api/restaurant/auth/login
    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginRequest request)
    {
        var email = request.Email.Trim().ToLowerInvariant();
        var restaurant = await _db.Restaurants.FirstOrDefaultAsync(r => r.Email == email);

        if (restaurant is null || !PasswordHelper.Verify(request.Password, restaurant.Password))
        {
            return Unauthorized(new { message = "Invalid email or password." });
        }

        if (restaurant.Status == "PENDING")
        {
            return StatusCode(StatusCodes.Status403Forbidden,
                new { message = "Your restaurant is awaiting admin approval." });
        }
        if (restaurant.Status != "ACTIVE")
        {
            return StatusCode(StatusCodes.Status403Forbidden,
                new { message = "Your restaurant account is blocked." });
        }

        var (token, expiresAt) = _jwt.CreateToken(restaurant.Id, restaurant.Name, restaurant.Email, "RESTAURANT");

        return Ok(new AuthResponse
        {
            Message = "Restaurant login successful.",
            Token = token,
            ExpiresAt = expiresAt,
            Role = "RESTAURANT",
            Profile = new { restaurant.Id, restaurant.Name, restaurant.Email, restaurant.Status, restaurant.CityId }
        });
    }
}
