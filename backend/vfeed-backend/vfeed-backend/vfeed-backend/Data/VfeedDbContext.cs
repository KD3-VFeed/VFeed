using Microsoft.EntityFrameworkCore;
using vfeed_backend.Models;

namespace vfeed_backend.Data;

public class VfeedDbContext : DbContext
{
    public VfeedDbContext(DbContextOptions<VfeedDbContext> options) : base(options) { }

    public DbSet<Admin> Admins => Set<Admin>();
    public DbSet<City> Cities => Set<City>();
    public DbSet<User> Users => Set<User>();
    public DbSet<UserAddress> UserAddresses => Set<UserAddress>();
    public DbSet<Restaurant> Restaurants => Set<Restaurant>();
    public DbSet<FoodCategory> FoodCategories => Set<FoodCategory>();
    public DbSet<MenuItem> MenuItems => Set<MenuItem>();
    public DbSet<Cart> Carts => Set<Cart>();
    public DbSet<CartItem> CartItems => Set<CartItem>();
    public DbSet<Order> Orders => Set<Order>();
    public DbSet<OrderItem> OrderItems => Set<OrderItem>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // ---------------- admins ----------------
        modelBuilder.Entity<Admin>(e =>
        {
            e.ToTable("admins", t => t.HasCheckConstraint("CK_admins_status", "[status] IN ('ACTIVE', 'BLOCKED')"));
            e.Property(x => x.Name).HasMaxLength(100);
            e.Property(x => x.Email).HasMaxLength(150);
            e.Property(x => x.Password).HasMaxLength(255);
            e.Property(x => x.Role).HasMaxLength(30).HasDefaultValue("ADMIN");
            e.Property(x => x.Status).HasMaxLength(30).HasDefaultValue("ACTIVE");
            e.Property(x => x.CreatedAt).HasColumnType("datetime2(0)").HasDefaultValueSql("SYSDATETIME()");
            e.HasIndex(x => x.Email).IsUnique().HasDatabaseName("UQ_admins_email");
        });

        // ---------------- cities ----------------
        modelBuilder.Entity<City>(e =>
        {
            e.ToTable("cities");
            e.Property(x => x.Name).HasMaxLength(100);
            e.Property(x => x.State).HasMaxLength(100);
            e.Property(x => x.Country).HasMaxLength(100).HasDefaultValue("India");
            e.HasIndex(x => new { x.Name, x.State }).IsUnique().HasDatabaseName("UQ_cities_name_state");
        });

        // ---------------- users ----------------
        modelBuilder.Entity<User>(e =>
        {
            e.ToTable("users", t => t.HasCheckConstraint("CK_users_status", "[status] IN ('ACTIVE', 'BLOCKED')"));
            e.Property(x => x.Name).HasMaxLength(100);
            e.Property(x => x.Email).HasMaxLength(150);
            e.Property(x => x.Password).HasMaxLength(255);
            e.Property(x => x.Phone).HasMaxLength(15);
            e.Property(x => x.Address).HasMaxLength(250);
            e.Property(x => x.Role).HasMaxLength(30).HasDefaultValue("USER");
            e.Property(x => x.Status).HasMaxLength(30).HasDefaultValue("ACTIVE");
            e.Property(x => x.CreatedAt).HasColumnType("datetime2(0)").HasDefaultValueSql("SYSDATETIME()");
            e.HasIndex(x => x.Email).IsUnique().HasDatabaseName("UQ_users_email");
        });

        // ---------------- user_addresses ----------------
        modelBuilder.Entity<UserAddress>(e =>
        {
            e.ToTable("user_addresses");
            e.Property(x => x.AddressLine).HasMaxLength(250);
            e.Property(x => x.Pincode).HasMaxLength(10);
            e.Property(x => x.Latitude).HasPrecision(10, 7);
            e.Property(x => x.Longitude).HasPrecision(10, 7);
            e.Property(x => x.IsDefault).HasDefaultValue(false);

            e.HasOne(x => x.User).WithMany(u => u.UserAddresses)
                .HasForeignKey(x => x.UserId).IsRequired();
            e.HasOne(x => x.City).WithMany(c => c.UserAddresses)
                .HasForeignKey(x => x.CityId).IsRequired(false);
        });

        // ---------------- restaurants ----------------
        modelBuilder.Entity<Restaurant>(e =>
        {
            e.ToTable("restaurants", t => t.HasCheckConstraint("CK_restaurants_status", "[status] IN ('PENDING', 'ACTIVE', 'BLOCKED')"));
            e.Property(x => x.Name).HasMaxLength(150);
            e.Property(x => x.Email).HasMaxLength(150);
            e.Property(x => x.Password).HasMaxLength(255);
            e.Property(x => x.Phone).HasMaxLength(20);
            e.Property(x => x.Address).HasMaxLength(250);
            e.Property(x => x.Pincode).HasMaxLength(10);
            e.Property(x => x.Latitude).HasPrecision(10, 7);
            e.Property(x => x.Longitude).HasPrecision(10, 7);
            e.Property(x => x.Description).HasMaxLength(500);
            e.Property(x => x.Status).HasMaxLength(30).HasDefaultValue("ACTIVE");
            e.Property(x => x.CreatedAt).HasColumnType("datetime2(0)").HasDefaultValueSql("SYSDATETIME()");
            e.HasIndex(x => x.Email).IsUnique().HasDatabaseName("UQ_restaurants_email");

            e.HasOne(x => x.City).WithMany(c => c.Restaurants)
                .HasForeignKey(x => x.CityId).IsRequired();
        });

        // ---------------- food_categories ----------------
        modelBuilder.Entity<FoodCategory>(e =>
        {
            e.ToTable("food_categories");
            e.Property(x => x.Name).HasMaxLength(100);
            e.Property(x => x.Description).HasMaxLength(255);
            e.HasIndex(x => x.Name).IsUnique().HasDatabaseName("UQ_food_categories_name");
        });

        // ---------------- menu_items ----------------
        modelBuilder.Entity<MenuItem>(e =>
        {
            e.ToTable("menu_items", t => t.HasCheckConstraint("CK_menu_items_price", "[price] >= 0"));
            e.Property(x => x.Name).HasMaxLength(150);
            e.Property(x => x.Description).HasMaxLength(255);
            e.Property(x => x.Price).HasPrecision(10, 2);
            e.Property(x => x.IsAvailable).HasDefaultValue(true);
            e.Property(x => x.ImageUrl).HasMaxLength(500);
            e.Property(x => x.CreatedAt).HasColumnType("datetime2(0)").HasDefaultValueSql("SYSDATETIME()");

            e.HasOne(x => x.Restaurant).WithMany(r => r.MenuItems)
                .HasForeignKey(x => x.RestaurantId).IsRequired();
            e.HasOne(x => x.Category).WithMany(c => c.MenuItems)
                .HasForeignKey(x => x.CategoryId).IsRequired(false);
        });

        // ---------------- carts ----------------
        modelBuilder.Entity<Cart>(e =>
        {
            e.ToTable("carts", t => t.HasCheckConstraint("CK_carts_status", "[status] IN ('ACTIVE', 'CHECKED_OUT')"));
            e.Property(x => x.Status).HasMaxLength(30).HasDefaultValue("ACTIVE");
            e.Property(x => x.CreatedAt).HasColumnType("datetime2(0)").HasDefaultValueSql("SYSDATETIME()");

            // A user may have many carts over time, but only one ACTIVE cart.
            e.HasIndex(x => x.UserId).IsUnique()
                .HasFilter("[status] = 'ACTIVE'")
                .HasDatabaseName("UX_carts_one_active_per_user");

            e.HasOne(x => x.User).WithMany(u => u.Carts)
                .HasForeignKey(x => x.UserId).IsRequired();
        });

        // ---------------- cart_items ----------------
        modelBuilder.Entity<CartItem>(e =>
        {
            e.ToTable("cart_items", t => t.HasCheckConstraint("CK_cart_items_quantity", "[quantity] > 0"));
            e.Property(x => x.Price).HasPrecision(10, 2);
            e.HasIndex(x => new { x.CartId, x.MenuItemId }).IsUnique().HasDatabaseName("UQ_cart_items_cart_item");

            e.HasOne(x => x.Cart).WithMany(c => c.CartItems)
                .HasForeignKey(x => x.CartId).IsRequired();
            e.HasOne(x => x.MenuItem).WithMany(m => m.CartItems)
                .HasForeignKey(x => x.MenuItemId).IsRequired();
        });

        // ---------------- orders ----------------
        modelBuilder.Entity<Order>(e =>
        {
            e.ToTable("orders", t => t.HasCheckConstraint("CK_orders_status",
                "[status] IN ('PLACED', 'ACCEPTED', 'REJECTED', 'PREPARING', 'READY', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED')"));
            e.Property(x => x.OrderDate).HasColumnType("datetime2(0)").HasDefaultValueSql("SYSDATETIME()");
            e.Property(x => x.TotalAmount).HasPrecision(10, 2);
            e.Property(x => x.DiscountAmount).HasPrecision(10, 2).HasDefaultValue(0m);
            e.Property(x => x.FinalAmount).HasPrecision(10, 2);
            e.Property(x => x.Status).HasMaxLength(30).HasDefaultValue("PLACED");

            e.HasOne(x => x.User).WithMany(u => u.Orders)
                .HasForeignKey(x => x.UserId).IsRequired();
            e.HasOne(x => x.Restaurant).WithMany(r => r.Orders)
                .HasForeignKey(x => x.RestaurantId).IsRequired();
            e.HasOne(x => x.DeliveryAddress).WithMany(a => a.Orders)
                .HasForeignKey(x => x.DeliveryAddressId).IsRequired();
        });

        // ---------------- order_items ----------------
        modelBuilder.Entity<OrderItem>(e =>
        {
            e.ToTable("order_items", t => t.HasCheckConstraint("CK_order_items_quantity", "[quantity] > 0"));
            e.Property(x => x.Price).HasPrecision(10, 2);
            e.Property(x => x.Subtotal).HasPrecision(10, 2);

            e.HasOne(x => x.Order).WithMany(o => o.OrderItems)
                .HasForeignKey(x => x.OrderId).IsRequired();
            e.HasOne(x => x.MenuItem).WithMany(m => m.OrderItems)
                .HasForeignKey(x => x.MenuItemId).IsRequired();
        });

        // No cascade deletes anywhere (NO ACTION), same as the SQL script.
        foreach (var fk in modelBuilder.Model.GetEntityTypes().SelectMany(t => t.GetForeignKeys()))
        {
            fk.DeleteBehavior = DeleteBehavior.Restrict;
        }
    }
}
