using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace vfeed_backend.Migrations;

/// <inheritdoc />
public partial class _20261225110828_AddStatusesAndOrderStates : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropCheckConstraint(
            name: "CK_restaurants_status",
            table: "restaurants");

        migrationBuilder.DropCheckConstraint(
            name: "CK_orders_status",
            table: "orders");

        migrationBuilder.AddColumn<string>(
            name: "status",
            table: "users",
            type: "nvarchar(30)",
            maxLength: 30,
            nullable: false,
            defaultValue: "ACTIVE");

        migrationBuilder.AddCheckConstraint(
            name: "CK_users_status",
            table: "users",
            sql: "[status] IN ('ACTIVE', 'BLOCKED')");

        migrationBuilder.AddCheckConstraint(
            name: "CK_restaurants_status",
            table: "restaurants",
            sql: "[status] IN ('PENDING', 'ACTIVE', 'BLOCKED')");

        migrationBuilder.AddCheckConstraint(
            name: "CK_orders_status",
            table: "orders",
            sql: "[status] IN ('PLACED', 'ACCEPTED', 'REJECTED', 'PREPARING', 'READY', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED')");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropCheckConstraint(
            name: "CK_users_status",
            table: "users");

        migrationBuilder.DropCheckConstraint(
            name: "CK_restaurants_status",
            table: "restaurants");

        migrationBuilder.DropCheckConstraint(
            name: "CK_orders_status",
            table: "orders");

        migrationBuilder.DropColumn(
            name: "status",
            table: "users");

        migrationBuilder.AddCheckConstraint(
            name: "CK_restaurants_status",
            table: "restaurants",
            sql: "[status] IN ('ACTIVE', 'BLOCKED')");

        migrationBuilder.AddCheckConstraint(
            name: "CK_orders_status",
            table: "orders",
            sql: "[status] IN ('PLACED', 'ACCEPTED', 'PREPARING', 'READY', 'DELIVERED', 'CANCELLED')");
    }
}
