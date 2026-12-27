namespace vfeed_backend.Models;

public class Order
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public int RestaurantId { get; set; }
    public int DeliveryAddressId { get; set; }
    public DateTime OrderDate { get; set; }
    public decimal TotalAmount { get; set; }
    public decimal DiscountAmount { get; set; }
    public decimal FinalAmount { get; set; }
    public string Status { get; set; } = "PLACED";   // PLACED / ACCEPTED / PREPARING / READY / DELIVERED / CANCELLED

    public User User { get; set; } = null!;
    public Restaurant Restaurant { get; set; } = null!;
    public UserAddress DeliveryAddress { get; set; } = null!;
    public ICollection<OrderItem> OrderItems { get; set; } = new List<OrderItem>();
}
