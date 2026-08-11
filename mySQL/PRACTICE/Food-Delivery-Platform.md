A **Food Delivery Platform** is one of the best SQL projects because it combines **customers, restaurants, menus, orders, delivery partners, payments, reviews, coupons, and real-time order tracking**. It models the backend of platforms like Uber Eats, DoorDash, Deliveroo, Foodpanda, and Zomato.

---

# Food Delivery Platform (Production-Level)

## Database

```sql
CREATE DATABASE FoodDeliveryDB;
USE FoodDeliveryDB;
```

---

# Entity Relationship Diagram (ERD)

```text
                               Customers
                                   │
         ┌─────────────────────────┼─────────────────────────┐
         │                         │                         │
    CustomerAddresses         CustomerFavorites         CustomerReviews
         │                         │                         │
         └──────────────┐          │          ┌──────────────┘
                        │          │          │
                    Restaurants────┼──────RestaurantCategories
                        │
        ┌───────────────┼──────────────────────┐
        │               │                      │
      Menus         RestaurantImages      RestaurantHours
        │
    MenuItems
        │
   ItemOptions
        │
    OrderItems────────────Orders────────────Payments
        │                    │                  │
        │                    │                  │
    Coupons              Deliveries────────DeliveryPartners
                             │
                        DeliveryTracking
                             │
                         DriverRatings

Orders
   │
   ├────────OrderStatusHistory
   ├────────Refunds
   └────────Notifications
```

---

# 1. Customers

```sql
CREATE TABLE Customers (
    customer_id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    email VARCHAR(100) UNIQUE,
    phone VARCHAR(20),
    password_hash VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

# 2. Customer Addresses

```sql
CREATE TABLE CustomerAddresses (
    address_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT,
    address_line TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    postal_code VARCHAR(20),
    latitude DECIMAL(10,7),
    longitude DECIMAL(10,7),

    FOREIGN KEY(customer_id)
    REFERENCES Customers(customer_id)
);
```

---

# 3. Restaurant Categories

```sql
CREATE TABLE RestaurantCategories (
    category_id INT PRIMARY KEY AUTO_INCREMENT,
    category_name VARCHAR(100)
);
```

Examples

```text
Fast Food
Pizza
Chinese
Indian
Japanese
Italian
Bakery
Cafe
Healthy
Desserts
```

---

# 4. Restaurants

```sql
CREATE TABLE Restaurants (
    restaurant_id INT PRIMARY KEY AUTO_INCREMENT,
    category_id INT,
    restaurant_name VARCHAR(150),
    phone VARCHAR(20),
    email VARCHAR(100),
    address TEXT,
    average_rating DECIMAL(3,2),

    FOREIGN KEY(category_id)
    REFERENCES RestaurantCategories(category_id)
);
```

---

# 5. Menus

```sql
CREATE TABLE Menus (
    menu_id INT PRIMARY KEY AUTO_INCREMENT,
    restaurant_id INT,
    menu_name VARCHAR(100),

    FOREIGN KEY(restaurant_id)
    REFERENCES Restaurants(restaurant_id)
);
```

---

# 6. Menu Items

```sql
CREATE TABLE MenuItems (
    item_id INT PRIMARY KEY AUTO_INCREMENT,
    menu_id INT,
    item_name VARCHAR(150),
    description TEXT,
    price DECIMAL(10,2),
    is_available BOOLEAN DEFAULT TRUE,

    FOREIGN KEY(menu_id)
    REFERENCES Menus(menu_id)
);
```

---

# 7. Item Options

```sql
CREATE TABLE ItemOptions (
    option_id INT PRIMARY KEY AUTO_INCREMENT,
    item_id INT,
    option_name VARCHAR(100),
    additional_price DECIMAL(10,2),

    FOREIGN KEY(item_id)
    REFERENCES MenuItems(item_id)
);
```

Examples

```text
Extra Cheese
Large Size
No Onion
Spicy
Extra Sauce
```

---

# 8. Orders

```sql
CREATE TABLE Orders (
    order_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT,
    restaurant_id INT,
    order_date DATETIME,
    total_amount DECIMAL(12,2),
    order_status ENUM(
        'Pending',
        'Accepted',
        'Preparing',
        'Ready',
        'Picked Up',
        'Delivered',
        'Cancelled'
    ),

    FOREIGN KEY(customer_id)
    REFERENCES Customers(customer_id),

    FOREIGN KEY(restaurant_id)
    REFERENCES Restaurants(restaurant_id)
);
```

---

# 9. Order Items

```sql
CREATE TABLE OrderItems (
    order_item_id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT,
    item_id INT,
    quantity INT,
    item_price DECIMAL(10,2),

    FOREIGN KEY(order_id)
    REFERENCES Orders(order_id),

    FOREIGN KEY(item_id)
    REFERENCES MenuItems(item_id)
);
```

---

# 10. Payments

```sql
CREATE TABLE Payments (
    payment_id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT,
    payment_method VARCHAR(30),
    payment_status ENUM(
        'Pending',
        'Paid',
        'Refunded'
    ),
    amount DECIMAL(12,2),
    payment_date DATETIME,

    FOREIGN KEY(order_id)
    REFERENCES Orders(order_id)
);
```

---

# 11. Delivery Partners

```sql
CREATE TABLE DeliveryPartners (
    partner_id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    phone VARCHAR(20),
    vehicle_type VARCHAR(30),
    status ENUM(
        'Available',
        'Busy',
        'Offline'
    )
);
```

---

# 12. Deliveries

```sql
CREATE TABLE Deliveries (
    delivery_id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT,
    partner_id INT,
    pickup_time DATETIME,
    delivered_time DATETIME,

    FOREIGN KEY(order_id)
    REFERENCES Orders(order_id),

    FOREIGN KEY(partner_id)
    REFERENCES DeliveryPartners(partner_id)
);
```

---

# 13. Delivery Tracking

```sql
CREATE TABLE DeliveryTracking (
    tracking_id INT PRIMARY KEY AUTO_INCREMENT,
    delivery_id INT,
    latitude DECIMAL(10,7),
    longitude DECIMAL(10,7),
    tracking_time DATETIME,

    FOREIGN KEY(delivery_id)
    REFERENCES Deliveries(delivery_id)
);
```

---

# 14. Reviews

```sql
CREATE TABLE Reviews (
    review_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT,
    restaurant_id INT,
    order_id INT,
    rating INT,
    comment TEXT,

    FOREIGN KEY(customer_id)
    REFERENCES Customers(customer_id),

    FOREIGN KEY(restaurant_id)
    REFERENCES Restaurants(restaurant_id),

    FOREIGN KEY(order_id)
    REFERENCES Orders(order_id)
);
```

---

# 15. Coupons

```sql
CREATE TABLE Coupons (
    coupon_id INT PRIMARY KEY AUTO_INCREMENT,
    coupon_code VARCHAR(30),
    discount_percent DECIMAL(5,2),
    expiry_date DATE
);
```

---

# 16. Order Coupons

```sql
CREATE TABLE OrderCoupons (
    order_id INT,
    coupon_id INT,

    PRIMARY KEY(order_id,coupon_id),

    FOREIGN KEY(order_id)
    REFERENCES Orders(order_id),

    FOREIGN KEY(coupon_id)
    REFERENCES Coupons(coupon_id)
);
```

---

# SQL Practice Questions

## Beginner (30)

1. Show all restaurants.
2. Display all menu items.
3. List all customers.
4. Find available menu items.
5. Show all delivery partners.
6. Display all orders.
7. Find delivered orders.
8. Show cancelled orders.
9. Count restaurants.
10. Count menu items.
11. Count customers.
12. Count delivery partners.
13. Display restaurant categories.
14. Show all reviews.
15. Show all payments.
16. Find restaurants with ratings above 4.5.
17. Display menu items costing more than $20.
18. Show all coupons.
19. Display customer addresses.
20. Show all deliveries.
21. Display tracking records.
22. Find restaurants in a city (if city is added).
23. Show pending payments.
24. Display available delivery partners.
25. Find restaurants without reviews.
26. Show customers without orders.
27. Display all item options.
28. Find expired coupons.
29. Show orders placed today.
30. Display all menus.

---

# Intermediate (50)

## JOIN Practice

Example:

```sql
SELECT
c.first_name,
r.restaurant_name,
o.total_amount
FROM Customers c
JOIN Orders o
ON c.customer_id = o.customer_id
JOIN Restaurants r
ON o.restaurant_id = r.restaurant_id;
```

Practice:

* Customer + Orders
* Restaurant + Menu
* Restaurant + Reviews
* Menu + Menu Items
* Order + Items
* Order + Payment
* Order + Delivery
* Delivery + Partner
* Customer + Reviews
* Complete order details with customer, restaurant, items, payment, and delivery

---

# GROUP BY Practice

* Orders by restaurant
* Revenue by restaurant
* Orders by day
* Orders by customer
* Reviews by restaurant
* Deliveries by partner
* Payments by method
* Menu items by category
* Average order value by restaurant
* Average rating by category

---

# HAVING Practice

Find:

* Restaurants with more than 500 orders.
* Customers with more than 20 orders.
* Delivery partners with more than 100 deliveries.
* Restaurants with an average rating above 4.7.
* Categories containing more than 100 restaurants.

---

# Advanced (50)

## Subqueries

Find:

* Most ordered menu item.
* Highest revenue restaurant.
* Customer with the highest spending.
* Restaurant with the highest average rating.
* Customers with no orders.
* Restaurants with no menu items.
* Delivery partner with the most deliveries.
* Most frequently used coupon.
* Menu items never ordered.
* Customers spending above the average.

---

# Window Functions

```sql
SELECT
restaurant_id,
SUM(total_amount) AS revenue,
RANK() OVER (
ORDER BY SUM(total_amount) DESC
) AS revenue_rank
FROM Orders
GROUP BY restaurant_id;
```

Practice:

* Rank restaurants by revenue.
* Rank customers by spending.
* Rank delivery partners by completed deliveries.
* Running total of daily sales.
* Monthly revenue trend.
* Top-selling restaurants by city.
* Top menu items by category.

---

# Transaction Practice

### Place an Order

```sql
START TRANSACTION;

INSERT INTO Orders (
customer_id,
restaurant_id,
order_date,
total_amount,
order_status
)
VALUES (
5,
10,
NOW(),
45.99,
'Pending'
);

COMMIT;
```

### Assign Delivery Partner

```sql
START TRANSACTION;

INSERT INTO Deliveries (
order_id,
partner_id
)
VALUES (
120,
8
);

UPDATE DeliveryPartners
SET status='Busy'
WHERE partner_id=8;

COMMIT;
```

---

# Stored Procedure Challenges

Create procedures to:

* Register a customer
* Add a restaurant
* Add menu items
* Place an order
* Apply a coupon
* Assign a delivery partner
* Update order status
* Process payment
* Submit a review
* Generate restaurant sales reports

---

# Trigger Challenges

Create triggers to:

* Prevent ordering unavailable menu items.
* Automatically update restaurant ratings after reviews.
* Mark delivery partners as busy when assigned.
* Mark delivery partners as available after delivery.
* Log order status changes.
* Automatically create payment records after an order.
* Audit menu price changes.

---

# Real-World Business Reports

Write SQL queries to generate:

1. Top 10 restaurants by revenue.
2. Top 10 customers by spending.
3. Top-selling menu items.
4. Daily order volume.
5. Monthly revenue.
6. Average delivery time.
7. Restaurant performance report.
8. Delivery partner performance.
9. Most popular cuisines.
10. Coupon usage statistics.
11. Customer retention report.
12. Repeat customer report.
13. Cancelled order analysis.
14. Average restaurant rating.
15. Peak ordering hours.
16. Average order value.
17. Food delivery KPI dashboard.
18. Customer satisfaction dashboard.
19. Executive sales dashboard.
20. Business dashboard showing restaurants, orders, deliveries, customers, revenue, and ratings.

---

# Production-Level Extensions

For a platform comparable to Uber Eats, DoorDash, or Foodpanda, consider adding:

* `RestaurantOwners`
* `Branches`
* `KitchenStaff`
* `DriverLocations`
* `DeliveryZones`
* `EstimatedDeliveryTimes`
* `Taxes`
* `ServiceFees`
* `Tips`
* `Wallets`
* `Refunds`
* `Subscriptions` (e.g., premium delivery plans)
* `Promotions`
* `LoyaltyPoints`
* `FavoriteRestaurants`
* `Notifications`
* `ChatSupport`
* `OrderStatusHistory`
* `FraudDetectionLogs`
* `AuditLogs`

This schema provides comprehensive SQL practice across normalization, joins, aggregate queries, subqueries, window functions, transactions, stored procedures, triggers, and business analytics while closely resembling a real-world food delivery platform.
