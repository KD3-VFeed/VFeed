namespace vfeed_backend.Models;

public class CartItem
{
    public int Id { get; set; }
    public int CartId { get; set; }
    public int MenuItemId { get; set; }
    public int Quantity { get; set; }
    public decimal? Price { get; set; }   // optional cart-time price snapshot; revalidate at checkout

    public Cart Cart { get; set; } = null!;
    public MenuItem MenuItem { get; set; } = null!;
}
