# VFeed — Project Documentation

## 1. Project Title

**VFeed** — Online Food Ordering Platform

## 2. Description

VFeed is a web-based project where a user can order food from restaurants of their choice. Users can browse restaurants and menus without logging in, and after login they can add items to a cart, apply discount codes, and place orders online. The platform has three types of users: **Admin**, **Restaurant Owner**, and **Customer**. VFeed offers restaurant discovery, live order tracking, ratings & reviews, discount codes, and group ordering.

The project is built with a React frontend and two interchangeable backend implementations (Java Spring Boot and .NET Core) sharing one MySQL database, structured using standard MVC/REST principles. It is user-friendly and independent of client browser or OS.

---

## 3. Modules & User Roles

| Role | Description |
|---|---|
| Admin | Manages platform-wide master data, restaurant approvals, and discount codes |
| Restaurant Owner | Manages their restaurant's profile, menu, and incoming orders |
| Customer | Browses restaurants, orders food, tracks orders, posts reviews |

---

## 4. Functional Requirements (Use Cases)

### 4.1 Membership Module (all roles)
- Register
- Sign In
- Update Profile
- Reset Password → Send OTP → Verify OTP → Set New Password
- Sign Out

### 4.2 Admin Functionalities
- Activate / Deactivate Restaurant Login
- **Masterdata Entry**
  - Add / Edit / Delete / Get City
  - Add / Edit / Delete / Get Cuisine Category
  - Add / Edit / Delete / Get Dietary Tag (Veg, Vegan, Jain, Gluten-Free, etc.)
- Add / Edit / Delete / Get Discount Codes
- View Online Users
- View Summary: Total Orders, Total Restaurants, Total Cities, Total Revenue

### 4.3 Restaurant Owner Functionalities
- Update Restaurant Details (name, address, cuisine type, banner image)
- Add / Edit / Delete / Get Menu Categories
- Add / Edit / Delete / Get Menu Items (price, availability, dietary tags)
- View Incoming Orders
- Accept / Reject Order
- Update Order Status: Preparing → Ready → Out for Delivery → Delivered
- View Reports: Total Orders, Total Revenue, Ratings & Comments

### 4.4 Customer Functionality
- Search Restaurants — by City, by Cuisine, by Dietary Tag *(extends Search)*
- View Restaurant Menu, Details, Ratings
- Add Items to Cart *(includes Checkout, includes Browse Menu)*
- Apply Discount Code at Checkout
- Checkout *(extends Add New Payment Method)*
- Track Live Order Status
- View My Orders (order history)
- Post Rating & Review for a Restaurant/Order
- Manage Delivery Addresses
- Create/Join Group Order Session *(optional standout feature)*

---

## 5. Database Design (Table Structures)

### Location
```
states
  state_id        INT (PK)
  state_name      VARCHAR(45)

cities
  city_id         INT (PK)
  city_name       VARCHAR(45)
  state_id        INT (FK -> states)
  pincode         INT
  latitude        FLOAT
  longitude       FLOAT
```

### Users
```
users
  user_id             INT (PK)
  full_name           VARCHAR(45)
  mobile_no           VARCHAR(15)
  email_id            VARCHAR(150)
  password            VARCHAR(255)
  role                ENUM('USER','RESTAURANT_OWNER','ADMIN')
  profile_image_path  VARCHAR(255)
  is_active           BIT(1)
  is_online           BIT(1)
  loyalty_points      INT
  created_at          TIMESTAMP

user_addresses
  address_id      INT (PK)
  user_id         INT (FK -> users)
  address_line    VARCHAR(250)
  city_id         INT (FK -> cities)
  latitude        FLOAT
  longitude       FLOAT
  is_default      BIT(1)
```

### Restaurant & Menu
```
cuisine_categories
  cuisine_category_id    INT (PK)
  cuisine_category_name  VARCHAR(45)
  description            VARCHAR(255)

dietary_tags
  tag_id      INT (PK)
  tag_name    VARCHAR(45)     -- Veg, Vegan, Jain, Gluten-Free, etc.

restaurants
  restaurant_id       INT (PK)
  restaurant_name     VARCHAR(100)
  owner_user_id       INT (FK -> users)
  email               VARCHAR(150)
  phone               VARCHAR(15)
  address             VARCHAR(250)
  city_id             INT (FK -> cities)
  latitude            FLOAT
  longitude           FLOAT
  cuisine_category_id INT (FK -> cuisine_categories)
  description         VARCHAR(500)
  banner_image_path   VARCHAR(255)
  status              ENUM('ACTIVE','INACTIVE','PENDING')
  avg_rating          FLOAT
  created_at          TIMESTAMP

menu_categories
  menu_category_id    INT (PK)
  restaurant_id       INT (FK -> restaurants)
  category_name       VARCHAR(45)     -- Starters, Mains, Desserts

menu_items
  menu_item_id        INT (PK)
  restaurant_id       INT (FK -> restaurants)
  menu_category_id    INT (FK -> menu_categories)
  item_name           VARCHAR(100)
  description         VARCHAR(255)
  price               FLOAT
  image_path          VARCHAR(255)
  is_veg              BIT(1)
  is_available        BIT(1)
  created_at          TIMESTAMP

menu_item_tags                        -- many-to-many junction
  menu_item_id    INT (FK -> menu_items)
  tag_id          INT (FK -> dietary_tags)
```

### Cart
```
cart
  cart_id     INT (PK)
  user_id     INT (FK -> users)
  created_at  TIMESTAMP

cart_items
  cart_item_id    INT (PK)
  cart_id         INT (FK -> cart)
  menu_item_id    INT (FK -> menu_items)
  quantity        INT
  price           FLOAT
```

### Discounts
```
discount_codes
  discount_code_id    INT (PK)
  code                VARCHAR(20)
  discount_type       ENUM('PERCENT','FIXED')
  discount_value      FLOAT
  min_order_amount    FLOAT
  valid_from          DATE
  valid_to            DATE
  usage_limit         INT
  status              ENUM('ACTIVE','INACTIVE')
  created_by_admin_id INT (FK -> users)
```

### Orders
```
orders
  order_id            INT (PK)
  user_id             INT (FK -> users)
  restaurant_id       INT (FK -> restaurants)
  address_id          INT (FK -> user_addresses)
  discount_code_id    INT (FK -> discount_codes, nullable)
  subtotal            FLOAT
  discount_amount     FLOAT
  total_amount        FLOAT
  payment_status      ENUM('PENDING','PAID','FAILED')
  order_status        ENUM('PLACED','ACCEPTED','REJECTED','PREPARING',
                            'OUT_FOR_DELIVERY','DELIVERED','CANCELLED')
  scheduled_for       DATETIME (nullable)
  created_at          TIMESTAMP

order_items
  order_item_id       INT (PK)
  order_id            INT (FK -> orders)
  menu_item_id        INT (FK -> menu_items)
  quantity            INT
  price_at_order      FLOAT

order_status_history
  history_id      INT (PK)
  order_id        INT (FK -> orders)
  status          VARCHAR(30)
  changed_at      TIMESTAMP
```

### Reviews & Group Ordering
```
reviews
  review_id       INT (PK)
  user_id         INT (FK -> users)
  restaurant_id   INT (FK -> restaurants)
  order_id        INT (FK -> orders, nullable)
  rating          FLOAT
  comment         VARCHAR(500)
  created_at      TIMESTAMP

group_sessions
  session_id      INT (PK)
  host_user_id    INT (FK -> users)
  restaurant_id   INT (FK -> restaurants)
  join_code       VARCHAR(10)
  status          ENUM('OPEN','LOCKED','PLACED')
  created_at      TIMESTAMP

group_session_items
  item_id         INT (PK)
  session_id      INT (FK -> group_sessions)
  user_id         INT (FK -> users)
  menu_item_id    INT (FK -> menu_items)
  quantity        INT
```

**Key relationships**
1. A user can place many orders (1:N)
2. A restaurant can have many menu items (1:N)
3. A menu category can have many menu items (1:N)
4. An order contains many order items (1:N)
5. A menu item can be part of many order items (1:N)
6. A user has one cart, a cart has many cart items (1:1, 1:N)
7. A menu item can carry many dietary tags, and a tag applies to many items (N:N via `menu_item_tags`)
8. A user can have many delivery addresses (1:N)
9. A user can write many reviews; a restaurant can receive many reviews (1:N)
10. A discount code can be used across many orders, subject to `usage_limit` (1:N)
11. An order's status changes are logged in `order_status_history` (1:N)

---

## 6. Sample UI Pages / Screens

### Public Pages
- **Home Page** — city/cuisine search bar, banner, list of nearby/popular restaurants with cards (name, cuisine, rating, delivery time), pagination
- **About Us Page**
- **Login / Register Page** — mobile/email + password login; register with mobile no, name, email, password; inline validation ("mobile already registered")
- **Reset Password Page** — Enter Mobile → Send OTP → Enter OTP → Verify → Set New Password

### Customer Pages
- **Customer Dashboard** — sidebar: Browse Restaurants, My Cart, My Orders, My Addresses, Post Review, Update Profile, Logout
- **Update Profile Page** — upload image, edit name, email, mobile, password
- **Browse Restaurants Page** — filters (city, cuisine, dietary tag, rating), restaurant grid
- **Restaurant Menu Page** — banner, categories tabs, menu item cards with price and "Add to Cart", user reviews section with star ratings
- **My Cart Page** — item list with quantity steppers, discount code field, subtotal/discount/total, "Proceed to Checkout"
- **Checkout Page** — select delivery address (or add new), payment method, order summary, "Place Order"
- **Order Tracking Page** — live status timeline (Placed → Accepted → Preparing → Out for Delivery → Delivered)
- **My Orders Page** — order history table (restaurant, date, total, status), "Reorder" and "Rate" actions
- **Post Review Page** — star rating input, comment box, Save

### Restaurant Owner Pages
- **Restaurant Owner Dashboard** — summary cards (Total Menu Items, Total Orders, Total Revenue), sidebar: Update Restaurant Details, Manage Menu Categories, Manage Menu Items, Manage Orders, Reports
- **Update Restaurant Details Page** — name, address, city dropdown, cuisine category, contact, banner upload
- **Manage Menu Categories Page** — table with Add/Edit/Delete
- **Manage Menu Items Page** — table (name, category, price, availability toggle), Add/Edit/Delete, image upload
- **Manage Orders Page** — incoming orders table with Accept/Reject buttons; active orders with a status-update dropdown
- **Reports Page** — Total Orders, Total Revenue, Ratings & Comments list

### Admin Pages
- **Admin Dashboard** — summary cards (Total Orders, Total Restaurants, Total Cities, Online Users), sidebar: Activate/Deactivate Restaurant, Manage City, Manage Cuisine Category, Manage Dietary Tags, Manage Discount Codes
- **Manage City Page** — table (id, city, latitude, longitude), Add/Edit/Delete
- **Manage Cuisine Category Page** — table (id, category, description), Add/Edit/Delete
- **Manage Dietary Tags Page** — table (id, tag name), Add/Edit/Delete
- **Manage Discount Codes Page** — table (code, type, value, valid from/to, status), Add/Edit/Delete
- **Activate/Deactivate Restaurant Page** — table of restaurants with Activate/Deactivate action
