-- =====================================================================
-- VFeed database schema - SQL Server (T-SQL), version 2
-- Built from the project's "Database Tables" list (11 tables):
--   admins, users, user_addresses, cities, restaurants, food_categories,
--   menu_items, carts, cart_items, orders, order_items
-- Tables are ordered so every foreign key points to an existing table.
-- =====================================================================

-- CREATE DATABASE VFeed;
-- GO
-- USE VFeed;
-- GO

-- ---------------------------------------------------------------------
-- 1. admins : administrator login and status (independent account)
-- ---------------------------------------------------------------------
CREATE TABLE dbo.admins (
    id          INT IDENTITY(1,1) NOT NULL,
    name        VARCHAR(100) NOT NULL,
    email       VARCHAR(150) NOT NULL,
    [password]  VARCHAR(255) NOT NULL,
    [role]      VARCHAR(30)  NOT NULL CONSTRAINT DF_admins_role DEFAULT 'ADMIN',
    [status]    VARCHAR(30)  NOT NULL CONSTRAINT DF_admins_status DEFAULT 'ACTIVE',   -- ACTIVE / BLOCKED
    created_at  DATETIME2(0) NOT NULL CONSTRAINT DF_admins_created_at DEFAULT SYSDATETIME(),
    CONSTRAINT PK_admins PRIMARY KEY (id),
    CONSTRAINT UQ_admins_email UNIQUE (email),
    CONSTRAINT CK_admins_status CHECK ([status] IN ('ACTIVE', 'BLOCKED'))
);
GO

-- ---------------------------------------------------------------------
-- 2. cities : location master
-- ---------------------------------------------------------------------
CREATE TABLE dbo.cities (
    id      INT IDENTITY(1,1) NOT NULL,
    name    VARCHAR(100) NOT NULL,
    [state] VARCHAR(100) NOT NULL,
    country VARCHAR(100) NOT NULL CONSTRAINT DF_cities_country DEFAULT 'India',
    CONSTRAINT PK_cities PRIMARY KEY (id),
    CONSTRAINT UQ_cities_name_state UNIQUE (name, [state])
);
GO

-- ---------------------------------------------------------------------
-- 3. users : customer account
-- ---------------------------------------------------------------------
CREATE TABLE dbo.users (
    id          INT IDENTITY(1,1) NOT NULL,
    name        VARCHAR(100) NOT NULL,
    email       VARCHAR(150) NOT NULL,
    [password]  VARCHAR(255) NOT NULL,
    phone       VARCHAR(15)  NULL,
    address     VARCHAR(250) NULL,
    [role]      VARCHAR(30)  NOT NULL CONSTRAINT DF_users_role DEFAULT 'USER',
    created_at  DATETIME2(0) NOT NULL CONSTRAINT DF_users_created_at DEFAULT SYSDATETIME(),
    CONSTRAINT PK_users PRIMARY KEY (id),
    CONSTRAINT UQ_users_email UNIQUE (email)
);
GO

-- ---------------------------------------------------------------------
-- 4. user_addresses : saved delivery addresses (M:1 users, optional city)
-- ---------------------------------------------------------------------
CREATE TABLE dbo.user_addresses (
    id           INT IDENTITY(1,1) NOT NULL,
    user_id      INT NOT NULL,
    city_id      INT NULL,
    address_line VARCHAR(250) NOT NULL,
    pincode      VARCHAR(10)  NOT NULL,
    latitude     DECIMAL(10,7) NULL,
    longitude    DECIMAL(10,7) NULL,
    is_default   BIT NOT NULL CONSTRAINT DF_user_addresses_is_default DEFAULT 0,
    CONSTRAINT PK_user_addresses PRIMARY KEY (id),
    CONSTRAINT FK_user_addresses_user FOREIGN KEY (user_id) REFERENCES dbo.users(id),
    CONSTRAINT FK_user_addresses_city FOREIGN KEY (city_id) REFERENCES dbo.cities(id)
);
GO

-- ---------------------------------------------------------------------
-- 5. restaurants : restaurant profile and location (M:1 cities)
-- ---------------------------------------------------------------------
CREATE TABLE dbo.restaurants (
    id          INT IDENTITY(1,1) NOT NULL,
    city_id     INT NOT NULL,
    name        VARCHAR(150) NOT NULL,
    email       VARCHAR(150) NOT NULL,
    [password]  VARCHAR(255) NOT NULL,
    phone       VARCHAR(20)  NULL,
    address     VARCHAR(250) NULL,
    pincode     VARCHAR(10)  NULL,
    latitude    DECIMAL(10,7) NULL,
    longitude   DECIMAL(10,7) NULL,
    description VARCHAR(500) NULL,
    [status]    VARCHAR(30)  NOT NULL CONSTRAINT DF_restaurants_status DEFAULT 'ACTIVE',   -- ACTIVE / BLOCKED
    created_at  DATETIME2(0) NOT NULL CONSTRAINT DF_restaurants_created_at DEFAULT SYSDATETIME(),
    CONSTRAINT PK_restaurants PRIMARY KEY (id),
    CONSTRAINT UQ_restaurants_email UNIQUE (email),
    CONSTRAINT FK_restaurants_city FOREIGN KEY (city_id) REFERENCES dbo.cities(id),
    CONSTRAINT CK_restaurants_status CHECK ([status] IN ('ACTIVE', 'BLOCKED'))
);
GO

-- ---------------------------------------------------------------------
-- 6. food_categories : food category master
-- ---------------------------------------------------------------------
CREATE TABLE dbo.food_categories (
    id          INT IDENTITY(1,1) NOT NULL,
    name        VARCHAR(100) NOT NULL,
    description VARCHAR(255) NULL,
    CONSTRAINT PK_food_categories PRIMARY KEY (id),
    CONSTRAINT UQ_food_categories_name UNIQUE (name)
);
GO

-- ---------------------------------------------------------------------
-- 7. menu_items : restaurant food/menu (M:1 restaurants, M:1 food_categories)
-- ---------------------------------------------------------------------
CREATE TABLE dbo.menu_items (
    id            INT IDENTITY(1,1) NOT NULL,
    restaurant_id INT NOT NULL,
    category_id   INT NULL,
    name          VARCHAR(150) NOT NULL,
    description   VARCHAR(255) NULL,
    price         DECIMAL(10,2) NOT NULL,
    is_available  BIT NOT NULL CONSTRAINT DF_menu_items_is_available DEFAULT 1,
    image_url     VARCHAR(500) NULL,
    created_at    DATETIME2(0) NOT NULL CONSTRAINT DF_menu_items_created_at DEFAULT SYSDATETIME(),
    CONSTRAINT PK_menu_items PRIMARY KEY (id),
    CONSTRAINT FK_menu_items_restaurant FOREIGN KEY (restaurant_id) REFERENCES dbo.restaurants(id),
    CONSTRAINT FK_menu_items_category   FOREIGN KEY (category_id)   REFERENCES dbo.food_categories(id),
    CONSTRAINT CK_menu_items_price CHECK (price >= 0)
);
GO

-- ---------------------------------------------------------------------
-- 8. carts : current/previous user cart (M:1 users)
--    A user can have many carts over time, but only one ACTIVE cart.
-- ---------------------------------------------------------------------
CREATE TABLE dbo.carts (
    id         INT IDENTITY(1,1) NOT NULL,
    user_id    INT NOT NULL,
    [status]   VARCHAR(30)  NOT NULL CONSTRAINT DF_carts_status DEFAULT 'ACTIVE',   -- ACTIVE / CHECKED_OUT
    created_at DATETIME2(0) NOT NULL CONSTRAINT DF_carts_created_at DEFAULT SYSDATETIME(),
    CONSTRAINT PK_carts PRIMARY KEY (id),
    CONSTRAINT FK_carts_user FOREIGN KEY (user_id) REFERENCES dbo.users(id),
    CONSTRAINT CK_carts_status CHECK ([status] IN ('ACTIVE', 'CHECKED_OUT'))
);
GO

CREATE UNIQUE INDEX UX_carts_one_active_per_user
    ON dbo.carts (user_id)
    WHERE [status] = 'ACTIVE';
GO

-- ---------------------------------------------------------------------
-- 9. cart_items : items inside a cart (M:1 carts, M:1 menu_items)
-- ---------------------------------------------------------------------
CREATE TABLE dbo.cart_items (
    id           INT IDENTITY(1,1) NOT NULL,
    cart_id      INT NOT NULL,
    menu_item_id INT NOT NULL,
    quantity     INT NOT NULL,
    price        DECIMAL(10,2) NULL,   -- Optional cart-time price snapshot; revalidate at checkout
    CONSTRAINT PK_cart_items PRIMARY KEY (id),
    CONSTRAINT UQ_cart_items_cart_item UNIQUE (cart_id, menu_item_id),
    CONSTRAINT FK_cart_items_cart      FOREIGN KEY (cart_id)      REFERENCES dbo.carts(id),
    CONSTRAINT FK_cart_items_menu_item FOREIGN KEY (menu_item_id) REFERENCES dbo.menu_items(id),
    CONSTRAINT CK_cart_items_quantity CHECK (quantity > 0)
);
GO

-- ---------------------------------------------------------------------
-- 10. orders : order header (M:1 users, restaurants, user_addresses)
-- ---------------------------------------------------------------------
CREATE TABLE dbo.orders (
    id                  INT IDENTITY(1,1) NOT NULL,
    user_id             INT NOT NULL,
    restaurant_id       INT NOT NULL,
    delivery_address_id INT NOT NULL,
    order_date          DATETIME2(0) NOT NULL CONSTRAINT DF_orders_order_date DEFAULT SYSDATETIME(),
    total_amount        DECIMAL(10,2) NOT NULL,
    discount_amount     DECIMAL(10,2) NOT NULL CONSTRAINT DF_orders_discount DEFAULT 0,
    final_amount        DECIMAL(10,2) NOT NULL,
    [status]            VARCHAR(30)   NOT NULL CONSTRAINT DF_orders_status DEFAULT 'PLACED',
    CONSTRAINT PK_orders PRIMARY KEY (id),
    CONSTRAINT FK_orders_user       FOREIGN KEY (user_id)             REFERENCES dbo.users(id),
    CONSTRAINT FK_orders_restaurant FOREIGN KEY (restaurant_id)       REFERENCES dbo.restaurants(id),
    CONSTRAINT FK_orders_address    FOREIGN KEY (delivery_address_id) REFERENCES dbo.user_addresses(id),
    CONSTRAINT CK_orders_status CHECK ([status] IN
        ('PLACED', 'ACCEPTED', 'PREPARING', 'READY', 'DELIVERED', 'CANCELLED'))
);
GO

-- ---------------------------------------------------------------------
-- 11. order_items : items purchased (M:1 orders, M:1 menu_items)
-- ---------------------------------------------------------------------
CREATE TABLE dbo.order_items (
    id           INT IDENTITY(1,1) NOT NULL,
    order_id     INT NOT NULL,
    menu_item_id INT NOT NULL,
    quantity     INT NOT NULL,
    price        DECIMAL(10,2) NOT NULL,   -- Unit price captured when the order is placed
    subtotal     DECIMAL(10,2) NOT NULL,
    CONSTRAINT PK_order_items PRIMARY KEY (id),
    CONSTRAINT FK_order_items_order     FOREIGN KEY (order_id)     REFERENCES dbo.orders(id),
    CONSTRAINT FK_order_items_menu_item FOREIGN KEY (menu_item_id) REFERENCES dbo.menu_items(id),
    CONSTRAINT CK_order_items_quantity CHECK (quantity > 0)
);
GO
