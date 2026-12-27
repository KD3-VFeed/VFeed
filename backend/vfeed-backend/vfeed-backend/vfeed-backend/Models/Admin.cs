namespace vfeed_backend.Models;

public class Admin
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
    public string Role { get; set; } = "ADMIN";
    public string Status { get; set; } = "ACTIVE";   // ACTIVE / BLOCKED
    public DateTime CreatedAt { get; set; }
}
