namespace vfeed_backend.Models;

public class UserAddress
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public int? CityId { get; set; }                 // optional
    public string AddressLine { get; set; } = string.Empty;
    public string Pincode { get; set; } = string.Empty;
    public decimal? Latitude { get; set; }
    public decimal? Longitude { get; set; }
    public bool IsDefault { get; set; }

    public User User { get; set; } = null!;
    public City? City { get; set; }
    public ICollection<Order> Orders { get; set; } = new List<Order>();
}
