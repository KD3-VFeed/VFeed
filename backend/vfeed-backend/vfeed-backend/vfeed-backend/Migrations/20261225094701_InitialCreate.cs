using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace vfeed_backend.Migrations;

/// <inheritdoc />
public partial class _20261225094701_InitialCreate : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "admins",
            columns: table => new
            {
                id = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                name = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                email = table.Column<string>(type: "nvarchar(150)", maxLength: 150, nullable: false),
                password = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: false),
                role = table.Column<string>(type: "nvarchar(30)", maxLength: 30, nullable: false, defaultValue: "ADMIN"),
                status = table.Column<string>(type: "nvarchar(30)", maxLength: 30, nullable: false, defaultValue: "ACTIVE"),
                created_at = table.Column<DateTime>(type: "datetime2(0)", nullable: false, defaultValueSql: "SYSDATETIME()")
            },
            constraints: table =>
            {
                table.PrimaryKey("pk_admins", x => x.id);
                table.CheckConstraint("CK_admins_status", "[status] IN ('ACTIVE', 'BLOCKED')");
            });

        migrationBuilder.CreateTable(
            name: "cities",
            columns: table => new
            {
                id = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                name = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                state = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                country = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false, defaultValue: "India")
            },
            constraints: table =>
            {
                table.PrimaryKey("pk_cities", x => x.id);
            });

        migrationBuilder.CreateTable(
            name: "food_categories",
            columns: table => new
            {
                id = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                name = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                description = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("pk_food_categories", x => x.id);
            });

        migrationBuilder.CreateTable(
            name: "users",
            columns: table => new
            {
                id = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                name = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                email = table.Column<string>(type: "nvarchar(150)", maxLength: 150, nullable: false),
                password = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: false),
                phone = table.Column<string>(type: "nvarchar(15)", maxLength: 15, nullable: true),
                address = table.Column<string>(type: "nvarchar(250)", maxLength: 250, nullable: true),
                role = table.Column<string>(type: "nvarchar(30)", maxLength: 30, nullable: false, defaultValue: "USER"),
                created_at = table.Column<DateTime>(type: "datetime2(0)", nullable: false, defaultValueSql: "SYSDATETIME()")
            },
            constraints: table =>
            {
                table.PrimaryKey("pk_users", x => x.id);
            });

        migrationBuilder.CreateTable(
            name: "restaurants",
            columns: table => new
            {
                id = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                city_id = table.Column<int>(type: "int", nullable: false),
                name = table.Column<string>(type: "nvarchar(150)", maxLength: 150, nullable: false),
                email = table.Column<string>(type: "nvarchar(150)", maxLength: 150, nullable: false),
                password = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: false),
                phone = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: true),
                address = table.Column<string>(type: "nvarchar(250)", maxLength: 250, nullable: true),
                pincode = table.Column<string>(type: "nvarchar(10)", maxLength: 10, nullable: true),
                latitude = table.Column<decimal>(type: "decimal(10,7)", precision: 10, scale: 7, nullable: true),
                longitude = table.Column<decimal>(type: "decimal(10,7)", precision: 10, scale: 7, nullable: true),
                description = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                status = table.Column<string>(type: "nvarchar(30)", maxLength: 30, nullable: false, defaultValue: "ACTIVE"),
                created_at = table.Column<DateTime>(type: "datetime2(0)", nullable: false, defaultValueSql: "SYSDATETIME()")
            },
            constraints: table =>
            {
                table.PrimaryKey("pk_restaurants", x => x.id);
                table.CheckConstraint("CK_restaurants_status", "[status] IN ('ACTIVE', 'BLOCKED')");
                table.ForeignKey(
                    name: "fk_restaurants_cities_city_id",
                    column: x => x.city_id,
                    principalTable: "cities",
                    principalColumn: "id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "carts",
            columns: table => new
            {
                id = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                user_id = table.Column<int>(type: "int", nullable: false),
                status = table.Column<string>(type: "nvarchar(30)", maxLength: 30, nullable: false, defaultValue: "ACTIVE"),
                created_at = table.Column<DateTime>(type: "datetime2(0)", nullable: false, defaultValueSql: "SYSDATETIME()")
            },
            constraints: table =>
            {
                table.PrimaryKey("pk_carts", x => x.id);
                table.CheckConstraint("CK_carts_status", "[status] IN ('ACTIVE', 'CHECKED_OUT')");
                table.ForeignKey(
                    name: "fk_carts_users_user_id",
                    column: x => x.user_id,
                    principalTable: "users",
                    principalColumn: "id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "user_addresses",
            columns: table => new
            {
                id = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                user_id = table.Column<int>(type: "int", nullable: false),
                city_id = table.Column<int>(type: "int", nullable: true),
                address_line = table.Column<string>(type: "nvarchar(250)", maxLength: 250, nullable: false),
                pincode = table.Column<string>(type: "nvarchar(10)", maxLength: 10, nullable: false),
                latitude = table.Column<decimal>(type: "decimal(10,7)", precision: 10, scale: 7, nullable: true),
                longitude = table.Column<decimal>(type: "decimal(10,7)", precision: 10, scale: 7, nullable: true),
                is_default = table.Column<bool>(type: "bit", nullable: false, defaultValue: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("pk_user_addresses", x => x.id);
                table.ForeignKey(
                    name: "fk_user_addresses_cities_city_id",
                    column: x => x.city_id,
                    principalTable: "cities",
                    principalColumn: "id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "fk_user_addresses_users_user_id",
                    column: x => x.user_id,
                    principalTable: "users",
                    principalColumn: "id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "menu_items",
            columns: table => new
            {
                id = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                restaurant_id = table.Column<int>(type: "int", nullable: false),
                category_id = table.Column<int>(type: "int", nullable: true),
                name = table.Column<string>(type: "nvarchar(150)", maxLength: 150, nullable: false),
                description = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: true),
                price = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: false),
                is_available = table.Column<bool>(type: "bit", nullable: false, defaultValue: true),
                image_url = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                created_at = table.Column<DateTime>(type: "datetime2(0)", nullable: false, defaultValueSql: "SYSDATETIME()")
            },
            constraints: table =>
            {
                table.PrimaryKey("pk_menu_items", x => x.id);
                table.CheckConstraint("CK_menu_items_price", "[price] >= 0");
                table.ForeignKey(
                    name: "fk_menu_items_food_categories_category_id",
                    column: x => x.category_id,
                    principalTable: "food_categories",
                    principalColumn: "id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "fk_menu_items_restaurants_restaurant_id",
                    column: x => x.restaurant_id,
                    principalTable: "restaurants",
                    principalColumn: "id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "orders",
            columns: table => new
            {
                id = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                user_id = table.Column<int>(type: "int", nullable: false),
                restaurant_id = table.Column<int>(type: "int", nullable: false),
                delivery_address_id = table.Column<int>(type: "int", nullable: false),
                order_date = table.Column<DateTime>(type: "datetime2(0)", nullable: false, defaultValueSql: "SYSDATETIME()"),
                total_amount = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: false),
                discount_amount = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: false, defaultValue: 0m),
                final_amount = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: false),
                status = table.Column<string>(type: "nvarchar(30)", maxLength: 30, nullable: false, defaultValue: "PLACED")
            },
            constraints: table =>
            {
                table.PrimaryKey("pk_orders", x => x.id);
                table.CheckConstraint("CK_orders_status", "[status] IN ('PLACED', 'ACCEPTED', 'PREPARING', 'READY', 'DELIVERED', 'CANCELLED')");
                table.ForeignKey(
                    name: "fk_orders_restaurants_restaurant_id",
                    column: x => x.restaurant_id,
                    principalTable: "restaurants",
                    principalColumn: "id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "fk_orders_user_addresses_delivery_address_id",
                    column: x => x.delivery_address_id,
                    principalTable: "user_addresses",
                    principalColumn: "id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "fk_orders_users_user_id",
                    column: x => x.user_id,
                    principalTable: "users",
                    principalColumn: "id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "cart_items",
            columns: table => new
            {
                id = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                cart_id = table.Column<int>(type: "int", nullable: false),
                menu_item_id = table.Column<int>(type: "int", nullable: false),
                quantity = table.Column<int>(type: "int", nullable: false),
                price = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("pk_cart_items", x => x.id);
                table.CheckConstraint("CK_cart_items_quantity", "[quantity] > 0");
                table.ForeignKey(
                    name: "fk_cart_items_carts_cart_id",
                    column: x => x.cart_id,
                    principalTable: "carts",
                    principalColumn: "id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "fk_cart_items_menu_items_menu_item_id",
                    column: x => x.menu_item_id,
                    principalTable: "menu_items",
                    principalColumn: "id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "order_items",
            columns: table => new
            {
                id = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                order_id = table.Column<int>(type: "int", nullable: false),
                menu_item_id = table.Column<int>(type: "int", nullable: false),
                quantity = table.Column<int>(type: "int", nullable: false),
                price = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: false),
                subtotal = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("pk_order_items", x => x.id);
                table.CheckConstraint("CK_order_items_quantity", "[quantity] > 0");
                table.ForeignKey(
                    name: "fk_order_items_menu_items_menu_item_id",
                    column: x => x.menu_item_id,
                    principalTable: "menu_items",
                    principalColumn: "id",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "fk_order_items_orders_order_id",
                    column: x => x.order_id,
                    principalTable: "orders",
                    principalColumn: "id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateIndex(
            name: "UQ_admins_email",
            table: "admins",
            column: "email",
            unique: true);

        migrationBuilder.CreateIndex(
            name: "ix_cart_items_menu_item_id",
            table: "cart_items",
            column: "menu_item_id");

        migrationBuilder.CreateIndex(
            name: "UQ_cart_items_cart_item",
            table: "cart_items",
            columns: new[] { "cart_id", "menu_item_id" },
            unique: true);

        migrationBuilder.CreateIndex(
            name: "UX_carts_one_active_per_user",
            table: "carts",
            column: "user_id",
            unique: true,
            filter: "[status] = 'ACTIVE'");

        migrationBuilder.CreateIndex(
            name: "UQ_cities_name_state",
            table: "cities",
            columns: new[] { "name", "state" },
            unique: true);

        migrationBuilder.CreateIndex(
            name: "UQ_food_categories_name",
            table: "food_categories",
            column: "name",
            unique: true);

        migrationBuilder.CreateIndex(
            name: "ix_menu_items_category_id",
            table: "menu_items",
            column: "category_id");

        migrationBuilder.CreateIndex(
            name: "ix_menu_items_restaurant_id",
            table: "menu_items",
            column: "restaurant_id");

        migrationBuilder.CreateIndex(
            name: "ix_order_items_menu_item_id",
            table: "order_items",
            column: "menu_item_id");

        migrationBuilder.CreateIndex(
            name: "ix_order_items_order_id",
            table: "order_items",
            column: "order_id");

        migrationBuilder.CreateIndex(
            name: "ix_orders_delivery_address_id",
            table: "orders",
            column: "delivery_address_id");

        migrationBuilder.CreateIndex(
            name: "ix_orders_restaurant_id",
            table: "orders",
            column: "restaurant_id");

        migrationBuilder.CreateIndex(
            name: "ix_orders_user_id",
            table: "orders",
            column: "user_id");

        migrationBuilder.CreateIndex(
            name: "ix_restaurants_city_id",
            table: "restaurants",
            column: "city_id");

        migrationBuilder.CreateIndex(
            name: "UQ_restaurants_email",
            table: "restaurants",
            column: "email",
            unique: true);

        migrationBuilder.CreateIndex(
            name: "ix_user_addresses_city_id",
            table: "user_addresses",
            column: "city_id");

        migrationBuilder.CreateIndex(
            name: "ix_user_addresses_user_id",
            table: "user_addresses",
            column: "user_id");

        migrationBuilder.CreateIndex(
            name: "UQ_users_email",
            table: "users",
            column: "email",
            unique: true);
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(
            name: "admins");

        migrationBuilder.DropTable(
            name: "cart_items");

        migrationBuilder.DropTable(
            name: "order_items");

        migrationBuilder.DropTable(
            name: "carts");

        migrationBuilder.DropTable(
            name: "menu_items");

        migrationBuilder.DropTable(
            name: "orders");

        migrationBuilder.DropTable(
            name: "food_categories");

        migrationBuilder.DropTable(
            name: "restaurants");

        migrationBuilder.DropTable(
            name: "user_addresses");

        migrationBuilder.DropTable(
            name: "cities");

        migrationBuilder.DropTable(
            name: "users");
    }
}
