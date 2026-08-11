An **E-commerce Database** is one of the most practical SQL projects because it reflects how online stores such as Amazon, Daraz, eBay, and Shopify organize their data. It covers customers, products, inventory, orders, payments, shipping, reviews, coupons, and more.

---

# Real-Life E-commerce Database

## Database

```sql
CREATE DATABASE EcommerceDB;
USE EcommerceDB;
```

---

# Entity Relationship Diagram (ERD)

```text
                         +----------------+
                         |   Categories   |
                         +--------+-------+
                                  |
                                  |
                         +--------v-------+
                         |    Products    |
                         +--------+-------+
                                  |
                     +------------+-------------+
                     |                          |
            +--------v-------+          +-------v--------+
            | ProductImages  |          |    Inventory   |
            +----------------+          +----------------+
                                  |
                                  |
+------------+             +-------v-------+           +--------------+
| Customers  +------------->    Orders     +-----------> OrderItems   |
+-----+------+             +-------+-------+           +------+-------+
      |                            |                          |
      |                            |                          |
      |                    +-------v-------+          +-------v------+
      |                    |   Payments    |          |    Products  |
      |                    +---------------+          +--------------+
      |
+-----v------+
| Addresses  |
+------------+

Orders
   |
   +-------> Shipping

Customers
   |
   +-------> Reviews

Customers
   |
   +-------> Wishlist

Customers
   |
   +-------> Cart

Products
   |
   +-------> Reviews

Orders
   |
   +-------> Coupons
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

# 2. Addresses

```sql
CREATE TABLE Addresses (
    address_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT,
    address_line TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    country VARCHAR(100),
    postal_code VARCHAR(20),

    FOREIGN KEY (customer_id)
    REFERENCES Customers(customer_id)
);
```

---

# 3. Categories

```sql
CREATE TABLE Categories (
    category_id INT PRIMARY KEY AUTO_INCREMENT,
    category_name VARCHAR(100),
    parent_category_id INT NULL,

    FOREIGN KEY (parent_category_id)
    REFERENCES Categories(category_id)
);
```

Examples

```
Electronics
    Mobile
    Laptop

Fashion
    Men
    Women

Home
```

---

# 4. Products

```sql
CREATE TABLE Products (
    product_id INT PRIMARY KEY AUTO_INCREMENT,
    category_id INT,
    product_name VARCHAR(150),
    description TEXT,
    price DECIMAL(12,2),
    brand VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(category_id)
    REFERENCES Categories(category_id)
);
```

---

# 5. Product Images

```sql
CREATE TABLE ProductImages (
    image_id INT PRIMARY KEY AUTO_INCREMENT,
    product_id INT,
    image_url VARCHAR(255),

    FOREIGN KEY(product_id)
    REFERENCES Products(product_id)
);
```

---

# 6. Inventory

```sql
CREATE TABLE Inventory (
    inventory_id INT PRIMARY KEY AUTO_INCREMENT,
    product_id INT,
    quantity INT,
    warehouse VARCHAR(100),

    FOREIGN KEY(product_id)
    REFERENCES Products(product_id)
);
```

---

# 7. Orders

```sql
CREATE TABLE Orders (
    order_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT,
    order_date DATETIME,
    total_amount DECIMAL(12,2),
    order_status VARCHAR(30),

    FOREIGN KEY(customer_id)
    REFERENCES Customers(customer_id)
);
```

Order Status

```
Pending
Confirmed
Packed
Shipped
Delivered
Cancelled
Returned
Refunded
```

---

# 8. Order Items

```sql
CREATE TABLE OrderItems (
    order_item_id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT,
    product_id INT,
    quantity INT,
    unit_price DECIMAL(12,2),

    FOREIGN KEY(order_id)
    REFERENCES Orders(order_id),

    FOREIGN KEY(product_id)
    REFERENCES Products(product_id)
);
```

---

# 9. Payments

```sql
CREATE TABLE Payments (
    payment_id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT,
    payment_method VARCHAR(30),
    payment_status VARCHAR(20),
    payment_date DATETIME,

    FOREIGN KEY(order_id)
    REFERENCES Orders(order_id)
);
```

Methods

```
Cash On Delivery
Credit Card
Debit Card
PayPal
Stripe
Bank Transfer
```

---

# 10. Shipping

```sql
CREATE TABLE Shipping (
    shipping_id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT,
    courier VARCHAR(100),
    tracking_number VARCHAR(100),
    shipping_status VARCHAR(30),

    FOREIGN KEY(order_id)
    REFERENCES Orders(order_id)
);
```

---

# 11. Reviews

```sql
CREATE TABLE Reviews (
    review_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT,
    product_id INT,
    rating INT,
    comment TEXT,

    FOREIGN KEY(customer_id)
    REFERENCES Customers(customer_id),

    FOREIGN KEY(product_id)
    REFERENCES Products(product_id)
);
```

---

# 12. Wishlist

```sql
CREATE TABLE Wishlist (
    wishlist_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT,
    product_id INT,

    FOREIGN KEY(customer_id)
    REFERENCES Customers(customer_id),

    FOREIGN KEY(product_id)
    REFERENCES Products(product_id)
);
```

---

# 13. Shopping Cart

```sql
CREATE TABLE Cart (
    cart_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT,
    product_id INT,
    quantity INT,

    FOREIGN KEY(customer_id)
    REFERENCES Customers(customer_id),

    FOREIGN KEY(product_id)
    REFERENCES Products(product_id)
);
```

---

# 14. Coupons

```sql
CREATE TABLE Coupons (
    coupon_id INT PRIMARY KEY AUTO_INCREMENT,
    coupon_code VARCHAR(20),
    discount_percent DECIMAL(5,2),
    expiry_date DATE
);
```

---

# 15. Order Coupons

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

1. Show all customers.
2. Show all products.
3. List all categories.
4. Find products costing more than $100.
5. Find products under $50.
6. Display all pending orders.
7. Show delivered orders.
8. Find all Apple products.
9. Sort products by price.
10. Display newest products.
11. Count customers.
12. Count products.
13. Count categories.
14. Count orders.
15. Count reviews.
16. Find out-of-stock products.
17. Display products with stock greater than 100.
18. Show customers registered this month.
19. Find cancelled orders.
20. List all payment methods.
21. Show all shipping companies.
22. Display coupon codes.
23. Find products with no reviews.
24. Find customers without orders.
25. Show all wishlists.
26. Display shopping carts.
27. Find inactive customers.
28. Show products by category.
29. Display inventory by warehouse.
30. Show all order items.

---

# Intermediate (50)

### JOIN

Examples

```sql
SELECT
c.first_name,
o.order_id,
o.total_amount
FROM Customers c
JOIN Orders o
ON c.customer_id=o.customer_id;
```

Practice:

* Customer + Orders
* Customer + Reviews
* Customer + Wishlist
* Customer + Cart
* Product + Category
* Product + Inventory
* Product + Reviews
* Product + Images
* Order + Payment
* Order + Shipping
* Order + Coupon
* Order + Order Items
* Customer + Address
* Category + Products
* Customer + Complete Order Details

---

# GROUP BY Practice

* Total sales by month
* Total sales by category
* Orders by customer
* Reviews by product
* Products by brand
* Customers by city
* Inventory by warehouse
* Orders by status
* Revenue by payment method
* Revenue by courier

---

# HAVING Practice

Find:

* Customers with more than 10 orders.
* Products with over 100 reviews.
* Categories having more than 50 products.
* Warehouses storing over 1000 items.
* Brands with average product price over $500.

---

# Advanced (50)

### Subqueries

Find:

* Most expensive product.
* Second most expensive product.
* Cheapest product.
* Products above average price.
* Customers spending above average.
* Orders above average value.
* Products never ordered.
* Customers with no reviews.
* Products with highest rating.
* Top-selling product.

---

# Window Functions

```sql
SELECT
product_id,
SUM(quantity) AS total_sold,
RANK() OVER(ORDER BY SUM(quantity) DESC) AS sales_rank
FROM OrderItems
GROUP BY product_id;
```

Practice:

* Rank products by sales.
* Rank customers by spending.
* Monthly revenue trend.
* Running total of sales.
* Moving average of daily sales.
* Top 5 products in each category.
* Top customer per month.

---

# Real-World Business Reports

Write SQL queries to answer:

1. Top 10 customers by total spending.
2. Best-selling products.
3. Revenue by month.
4. Revenue by category.
5. Revenue by brand.
6. Average order value.
7. Customers with abandoned carts.
8. Most wishlisted products.
9. Products with the highest ratings.
10. Fastest courier by delivered orders.
11. Out-of-stock products.
12. Products that have never been sold.
13. Repeat customers.
14. Customer lifetime value (CLV).
15. Orders returned by reason.
16. Coupon usage statistics.
17. Daily order count.
18. Monthly customer registrations.
19. Inventory value by warehouse.
20. Sales dashboard showing total customers, orders, products, revenue, average order value, and top-selling product.

---

# Production-Level Extensions

To make this even closer to a real e-commerce platform, add:

* `Sellers` (Marketplace vendors)
* `Warehouses`
* `Returns`
* `Refunds`
* `Invoices`
* `Taxes`
* `Currencies`
* `ProductVariants` (size, color, storage, etc.)
* `ProductAttributes`
* `FlashSales`
* `GiftCards`
* `Notifications`
* `SupportTickets`
* `OrderStatusHistory`
* `ShipmentTrackingEvents`
* `AuditLogs`

This schema is large enough to practice nearly every SQL feature you'll encounter in interviews or real-world backend development, including multi-table joins, aggregation, transactions, reporting, indexing, and query optimization.
