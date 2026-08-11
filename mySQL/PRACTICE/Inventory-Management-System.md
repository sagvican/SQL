An **Inventory Management System (IMS)** is one of the best SQL projects because it models **products, suppliers, warehouses, stock levels, purchases, sales, transfers, returns, inventory adjustments, and reporting**. It is similar to systems used by retail stores, supermarkets, pharmacies, manufacturers, and distributors.

---

# Inventory Management System (Production-Level)

## Database

```sql
CREATE DATABASE InventoryManagementDB;
USE InventoryManagementDB;
```

---

# Entity Relationship Diagram (ERD)

```text
                              Categories
                                   │
                                   │
                               Products
                                   │
          ┌────────────────────────┼─────────────────────────┐
          │                        │                         │
      Suppliers                Inventory              ProductImages
          │                        │
          │                        │
     PurchaseOrders────────PurchaseOrderItems
          │
          │
      Warehouses──────────────StockTransfers
          │                        │
          │                        │
       Customers──────────────SalesOrders────────SalesOrderItems
          │                        │
          │                        │
       Payments               Shipments
          │
          │
      SalesReturns

Products
     │
     ├────────StockMovements
     ├────────InventoryAdjustments
     ├────────ProductBatches
     └────────ProductReviews
```

---

# 1. Categories

```sql
CREATE TABLE Categories (
    category_id INT PRIMARY KEY AUTO_INCREMENT,
    category_name VARCHAR(100) NOT NULL,
    description TEXT
);
```

---

# 2. Suppliers

```sql
CREATE TABLE Suppliers (
    supplier_id INT PRIMARY KEY AUTO_INCREMENT,
    supplier_name VARCHAR(150) NOT NULL,
    contact_person VARCHAR(100),
    phone VARCHAR(20),
    email VARCHAR(100),
    address TEXT
);
```

---

# 3. Warehouses

```sql
CREATE TABLE Warehouses (
    warehouse_id INT PRIMARY KEY AUTO_INCREMENT,
    warehouse_name VARCHAR(100),
    city VARCHAR(100),
    address TEXT,
    manager_name VARCHAR(100)
);
```

---

# 4. Products

```sql
CREATE TABLE Products (
    product_id INT PRIMARY KEY AUTO_INCREMENT,
    category_id INT,
    supplier_id INT,
    sku VARCHAR(50) UNIQUE,
    barcode VARCHAR(100) UNIQUE,
    product_name VARCHAR(150),
    description TEXT,
    purchase_price DECIMAL(12,2),
    selling_price DECIMAL(12,2),
    unit VARCHAR(20),

    FOREIGN KEY(category_id)
        REFERENCES Categories(category_id),

    FOREIGN KEY(supplier_id)
        REFERENCES Suppliers(supplier_id)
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
    warehouse_id INT,
    product_id INT,
    quantity INT,
    reorder_level INT,
    max_stock INT,

    FOREIGN KEY(warehouse_id)
        REFERENCES Warehouses(warehouse_id),

    FOREIGN KEY(product_id)
        REFERENCES Products(product_id)
);
```

---

# 7. Purchase Orders

```sql
CREATE TABLE PurchaseOrders (
    purchase_order_id INT PRIMARY KEY AUTO_INCREMENT,
    supplier_id INT,
    warehouse_id INT,
    order_date DATE,
    expected_date DATE,
    status ENUM(
        'Pending',
        'Approved',
        'Received',
        'Cancelled'
    ),

    FOREIGN KEY(supplier_id)
        REFERENCES Suppliers(supplier_id),

    FOREIGN KEY(warehouse_id)
        REFERENCES Warehouses(warehouse_id)
);
```

---

# 8. Purchase Order Items

```sql
CREATE TABLE PurchaseOrderItems (
    item_id INT PRIMARY KEY AUTO_INCREMENT,
    purchase_order_id INT,
    product_id INT,
    quantity INT,
    unit_cost DECIMAL(12,2),

    FOREIGN KEY(purchase_order_id)
        REFERENCES PurchaseOrders(purchase_order_id),

    FOREIGN KEY(product_id)
        REFERENCES Products(product_id)
);
```

---

# 9. Customers

```sql
CREATE TABLE Customers (
    customer_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_name VARCHAR(150),
    phone VARCHAR(20),
    email VARCHAR(100),
    address TEXT
);
```

---

# 10. Sales Orders

```sql
CREATE TABLE SalesOrders (
    sales_order_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT,
    warehouse_id INT,
    order_date DATE,
    total_amount DECIMAL(12,2),
    status ENUM(
        'Pending',
        'Confirmed',
        'Packed',
        'Shipped',
        'Delivered',
        'Cancelled'
    ),

    FOREIGN KEY(customer_id)
        REFERENCES Customers(customer_id),

    FOREIGN KEY(warehouse_id)
        REFERENCES Warehouses(warehouse_id)
);
```

---

# 11. Sales Order Items

```sql
CREATE TABLE SalesOrderItems (
    sales_item_id INT PRIMARY KEY AUTO_INCREMENT,
    sales_order_id INT,
    product_id INT,
    quantity INT,
    selling_price DECIMAL(12,2),

    FOREIGN KEY(sales_order_id)
        REFERENCES SalesOrders(sales_order_id),

    FOREIGN KEY(product_id)
        REFERENCES Products(product_id)
);
```

---

# 12. Payments

```sql
CREATE TABLE Payments (
    payment_id INT PRIMARY KEY AUTO_INCREMENT,
    sales_order_id INT,
    payment_method VARCHAR(30),
    amount DECIMAL(12,2),
    payment_date DATETIME,

    FOREIGN KEY(sales_order_id)
        REFERENCES SalesOrders(sales_order_id)
);
```

---

# 13. Shipments

```sql
CREATE TABLE Shipments (
    shipment_id INT PRIMARY KEY AUTO_INCREMENT,
    sales_order_id INT,
    courier VARCHAR(100),
    tracking_number VARCHAR(100),
    shipped_date DATE,
    delivered_date DATE,

    FOREIGN KEY(sales_order_id)
        REFERENCES SalesOrders(sales_order_id)
);
```

---

# 14. Stock Movements

```sql
CREATE TABLE StockMovements (
    movement_id INT PRIMARY KEY AUTO_INCREMENT,
    warehouse_id INT,
    product_id INT,
    movement_type ENUM(
        'PURCHASE',
        'SALE',
        'RETURN',
        'TRANSFER_IN',
        'TRANSFER_OUT',
        'ADJUSTMENT'
    ),
    quantity INT,
    movement_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    reference_no VARCHAR(100),

    FOREIGN KEY(warehouse_id)
        REFERENCES Warehouses(warehouse_id),

    FOREIGN KEY(product_id)
        REFERENCES Products(product_id)
);
```

---

# 15. Inventory Adjustments

```sql
CREATE TABLE InventoryAdjustments (
    adjustment_id INT PRIMARY KEY AUTO_INCREMENT,
    warehouse_id INT,
    product_id INT,
    adjustment_type ENUM(
        'Damage',
        'Expired',
        'Lost',
        'Manual'
    ),
    quantity INT,
    reason TEXT,
    adjustment_date DATETIME,

    FOREIGN KEY(warehouse_id)
        REFERENCES Warehouses(warehouse_id),

    FOREIGN KEY(product_id)
        REFERENCES Products(product_id)
);
```

---

# 16. Stock Transfers

```sql
CREATE TABLE StockTransfers (
    transfer_id INT PRIMARY KEY AUTO_INCREMENT,
    from_warehouse INT,
    to_warehouse INT,
    product_id INT,
    quantity INT,
    transfer_date DATETIME,

    FOREIGN KEY(from_warehouse)
        REFERENCES Warehouses(warehouse_id),

    FOREIGN KEY(to_warehouse)
        REFERENCES Warehouses(warehouse_id),

    FOREIGN KEY(product_id)
        REFERENCES Products(product_id)
);
```

---

# 17. Product Batches

```sql
CREATE TABLE ProductBatches (
    batch_id INT PRIMARY KEY AUTO_INCREMENT,
    product_id INT,
    batch_number VARCHAR(50),
    manufacture_date DATE,
    expiry_date DATE,
    quantity INT,

    FOREIGN KEY(product_id)
        REFERENCES Products(product_id)
);
```

---

# 18. Sales Returns

```sql
CREATE TABLE SalesReturns (
    return_id INT PRIMARY KEY AUTO_INCREMENT,
    sales_order_id INT,
    product_id INT,
    quantity INT,
    return_reason VARCHAR(255),
    return_date DATE,

    FOREIGN KEY(sales_order_id)
        REFERENCES SalesOrders(sales_order_id),

    FOREIGN KEY(product_id)
        REFERENCES Products(product_id)
);
```

---

# SQL Practice Questions

## Beginner (30)

1. Show all products.
2. List all categories.
3. Show all suppliers.
4. Display all warehouses.
5. Find products below the reorder level.
6. Show inventory by warehouse.
7. Display all purchase orders.
8. Show all sales orders.
9. List all customers.
10. Show stock movements.
11. Count products.
12. Count suppliers.
13. Count warehouses.
14. Count purchase orders.
15. Count sales orders.
16. Find products costing more than $100.
17. Display products sorted by selling price.
18. Find out-of-stock products.
19. Show all shipments.
20. Display inventory adjustments.
21. Show all stock transfers.
22. Display all product batches.
23. Show expired products.
24. Show products expiring this month.
25. Display all returns.
26. Show all payments.
27. Find products with no sales.
28. Display purchase orders awaiting receipt.
29. Show cancelled sales orders.
30. Display all product images.

---

# Intermediate (50)

## JOIN Practice

```sql
SELECT
p.product_name,
c.category_name,
s.supplier_name
FROM Products p
JOIN Categories c
ON p.category_id = c.category_id
JOIN Suppliers s
ON p.supplier_id = s.supplier_id;
```

Practice:

* Product + Category
* Product + Supplier
* Product + Inventory
* Product + Warehouse
* Purchase Order + Supplier
* Purchase Order + Items
* Sales Order + Customer
* Sales Order + Payments
* Sales Order + Shipments
* Stock Transfer + Warehouses
* Product + Batch
* Complete inventory report

---

# GROUP BY Practice

* Products by category
* Inventory by warehouse
* Inventory value by warehouse
* Purchases by supplier
* Sales by month
* Sales by customer
* Payments by method
* Stock movements by type
* Returns by reason
* Expired products by category

---

# HAVING Practice

Find:

* Warehouses with inventory worth more than $500,000.
* Suppliers supplying more than 100 products.
* Customers with more than 20 orders.
* Categories containing more than 500 products.
* Products sold more than 1,000 times.

---

# Advanced (50)

## Subqueries

Find:

* Most expensive product.
* Cheapest product.
* Products above average selling price.
* Best-selling product.
* Most profitable product.
* Warehouse with the highest inventory value.
* Products never sold.
* Products never purchased.
* Customer with the highest purchases.
* Supplier with the highest purchase value.

---

# Window Functions

```sql
SELECT
product_id,
SUM(quantity) AS total_sold,
RANK() OVER (
    ORDER BY SUM(quantity) DESC
) AS sales_rank
FROM SalesOrderItems
GROUP BY product_id;
```

Practice:

* Rank products by sales.
* Rank suppliers by purchase value.
* Rank warehouses by inventory value.
* Running total of daily sales.
* Monthly inventory trend.
* Top 10 customers.
* Top-selling products by category.

---

# Transaction Practice

### Receive Stock

```sql
START TRANSACTION;

UPDATE Inventory
SET quantity = quantity + 100
WHERE warehouse_id = 1
AND product_id = 5;

INSERT INTO StockMovements(
warehouse_id,
product_id,
movement_type,
quantity,
reference_no
)
VALUES(
1,
5,
'PURCHASE',
100,
'PO-1001'
);

COMMIT;
```

### Sell Product

```sql
START TRANSACTION;

UPDATE Inventory
SET quantity = quantity - 2
WHERE warehouse_id = 1
AND product_id = 5;

INSERT INTO StockMovements(
warehouse_id,
product_id,
movement_type,
quantity,
reference_no
)
VALUES(
1,
5,
'SALE',
2,
'SO-3001'
);

COMMIT;
```

---

# Stored Procedure Challenges

Create procedures to:

* Add a product
* Register a supplier
* Create a purchase order
* Receive purchased stock
* Create a sales order
* Transfer stock between warehouses
* Process product returns
* Adjust inventory
* Generate inventory valuation
* Generate reorder reports

---

# Trigger Challenges

Create triggers to:

* Prevent negative inventory.
* Automatically log stock movements.
* Update inventory after purchases.
* Deduct inventory after sales.
* Increase inventory after returns.
* Warn when stock falls below reorder level.
* Audit all inventory adjustments.

---

# Real-World Business Reports

Write SQL queries to generate:

1. Current inventory by warehouse.
2. Total inventory value.
3. Top 10 best-selling products.
4. Top 10 slow-moving products.
5. Monthly purchase summary.
6. Monthly sales summary.
7. Inventory turnover ratio.
8. Products below reorder level.
9. Expired inventory report.
10. Stock aging report.
11. Supplier performance report.
12. Customer purchase history.
13. Product profitability report.
14. Warehouse utilization report.
15. Return analysis.
16. Daily stock movement summary.
17. Inventory adjustment report.
18. Payment collection report.
19. Executive inventory dashboard.
20. Business KPI dashboard showing products, inventory, purchases, sales, returns, inventory value, and profitability.

---

# Production-Level Extensions

For an enterprise-grade Inventory Management System, consider adding:

* `Brands`
* `UnitsOfMeasure`
* `StorageBins`
* `WarehouseZones`
* `BarcodeScans`
* `SerialNumbers`
* `PurchaseReturns`
* `VendorInvoices`
* `CustomerInvoices`
* `Discounts`
* `Taxes`
* `PriceHistory`
* `DemandForecasts`
* `CycleCounts`
* `StockReservations`
* `QualityInspections`
* `DeliveryVehicles`
* `Drivers`
* `Notifications`
* `AuditLogs`

This schema is comprehensive enough to practice virtually every SQL concept, including normalization, complex joins, aggregation, transactions, stored procedures, triggers, indexing, reporting, and analytics, while reflecting the design of real-world inventory management software.
