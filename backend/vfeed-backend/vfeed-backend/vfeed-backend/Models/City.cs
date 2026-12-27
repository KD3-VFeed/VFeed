namespace vfeed_backend.Models;

public class City
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string State { get; set; } = string.Empty;
    public string Country { get; set; } = "India";

    public ICollection<Restaurant> Restaurants { get; set; } = new List<Restaurant>();
    public ICollection<UserAddress> UserAddresses { get; set; } = new List<UserAddress>();
}
