namespace vfeed_backend.Models;

public class Cart
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public string Status { get; set; } = "ACTIVE";   // ACTIVE / CHECKED_OUT
    public DateTime CreatedAt { get; set; }

    public User User { get; set; } = null!;
    public ICollection<CartItem> CartItems { get; set; } = new List<CartItem>();
}
