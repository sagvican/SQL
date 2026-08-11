A **Warehouse Management System (WMS)** is one of the most realistic SQL projects because it models inventory, warehouses, suppliers, purchase orders, stock movements, customer orders, shipments, returns, and audits. It closely resembles systems used by Amazon Fulfillment, Walmart Distribution Centers, DHL, FedEx, and manufacturing companies.

---

# Warehouse Management System (Production-Level)

## Database

```sql
CREATE DATABASE WarehouseDB;
USE WarehouseDB;
```

---

# Entity Relationship Diagram (ERD)

```text
                           Suppliers
                               │
                               │
                     PurchaseOrders
                               │
                               │
                       PurchaseOrderItems
                               │
                               │
                           Products
                               │
            ┌──────────────────┼──────────────────┐
            │                  │                  │
       Categories         Inventory         StockMovements
            │                  │                  │
            │                  │                  │
        Warehouses─────────────┘                  │
            │                                     │
            │                                     │
      WarehouseEmployees                    InventoryAudit
            │
            │
        CustomerOrders
            │
      OrderItems
            │
        Shipments
            │
         Returns
```

---

# 1. Warehouses

```sql
CREATE TABLE Warehouses (
    warehouse_id INT PRIMARY KEY AUTO_INCREMENT,
    warehouse_name VARCHAR(100),
    address TEXT,
    city VARCHAR(100),
    country VARCHAR(100),
    manager_name VARCHAR(100)
);
```

---

# 2. Categories

```sql
CREATE TABLE Categories (
    category_id INT PRIMARY KEY AUTO_INCREMENT,
    category_name VARCHAR(100)
);
```

Examples

```text
Electronics
Furniture
Clothing
Food
Books
Automotive
Medical
```

---

# 3. Suppliers

```sql
CREATE TABLE Suppliers (
    supplier_id INT PRIMARY KEY AUTO_INCREMENT,
    supplier_name VARCHAR(150),
    contact_name VARCHAR(100),
    phone VARCHAR(20),
    email VARCHAR(100),
    address TEXT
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
    product_name VARCHAR(150),
    description TEXT,
    unit_price DECIMAL(12,2),

    FOREIGN KEY(category_id)
    REFERENCES Categories(category_id),

    FOREIGN KEY(supplier_id)
    REFERENCES Suppliers(supplier_id)
);
```

---

# 5. Inventory

```sql
CREATE TABLE Inventory (
    inventory_id INT PRIMARY KEY AUTO_INCREMENT,
    warehouse_id INT,
    product_id INT,
    quantity INT,
    reorder_level INT,

    FOREIGN KEY(warehouse_id)
    REFERENCES Warehouses(warehouse_id),

    FOREIGN KEY(product_id)
    REFERENCES Products(product_id)
);
```

---

# 6. Purchase Orders

```sql
CREATE TABLE PurchaseOrders (
    purchase_order_id INT PRIMARY KEY AUTO_INCREMENT,
    supplier_id INT,
    warehouse_id INT,
    order_date DATE,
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

# 7. Purchase Order Items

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

# 8. Stock Movements

Tracks every inventory change.

```sql
CREATE TABLE StockMovements (
    movement_id INT PRIMARY KEY AUTO_INCREMENT,
    warehouse_id INT,
    product_id INT,
    movement_type ENUM(
        'IN',
        'OUT',
        'TRANSFER',
        'RETURN',
        'ADJUSTMENT'
    ),
    quantity INT,
    movement_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    reference_number VARCHAR(100),

    FOREIGN KEY(warehouse_id)
    REFERENCES Warehouses(warehouse_id),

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

# 10. Customer Orders

```sql
CREATE TABLE CustomerOrders (
    order_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT,
    warehouse_id INT,
    order_date DATE,
    status ENUM(
        'Pending',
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

# 11. Order Items

```sql
CREATE TABLE OrderItems (
    order_item_id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT,
    product_id INT,
    quantity INT,
    selling_price DECIMAL(12,2),

    FOREIGN KEY(order_id)
    REFERENCES CustomerOrders(order_id),

    FOREIGN KEY(product_id)
    REFERENCES Products(product_id)
);
```

---

# 12. Shipments

```sql
CREATE TABLE Shipments (
    shipment_id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT,
    courier VARCHAR(100),
    tracking_number VARCHAR(100),
    shipped_date DATE,
    delivered_date DATE,

    FOREIGN KEY(order_id)
    REFERENCES CustomerOrders(order_id)
);
```

---

# 13. Returns

```sql
CREATE TABLE Returns (
    return_id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT,
    product_id INT,
    quantity INT,
    return_reason VARCHAR(255),
    return_date DATE,

    FOREIGN KEY(order_id)
    REFERENCES CustomerOrders(order_id),

    FOREIGN KEY(product_id)
    REFERENCES Products(product_id)
);
```

---

# 14. Warehouse Employees

```sql
CREATE TABLE WarehouseEmployees (
    employee_id INT PRIMARY KEY AUTO_INCREMENT,
    warehouse_id INT,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    role VARCHAR(50),
    salary DECIMAL(12,2),

    FOREIGN KEY(warehouse_id)
    REFERENCES Warehouses(warehouse_id)
);
```

---

# 15. Inventory Audit

```sql
CREATE TABLE InventoryAudit (
    audit_id INT PRIMARY KEY AUTO_INCREMENT,
    warehouse_id INT,
    product_id INT,
    expected_quantity INT,
    actual_quantity INT,
    audit_date DATE,

    FOREIGN KEY(warehouse_id)
    REFERENCES Warehouses(warehouse_id),

    FOREIGN KEY(product_id)
    REFERENCES Products(product_id)
);
```

---

# SQL Practice Questions

## Beginner (30)

1. Show all warehouses.
2. List all products.
3. Display all suppliers.
4. Find products in the Electronics category.
5. Show inventory for Warehouse 1.
6. Find products with quantity below the reorder level.
7. Display all purchase orders.
8. Show approved purchase orders.
9. Display all customer orders.
10. Find shipped orders.
11. Count products.
12. Count suppliers.
13. Count warehouses.
14. Count employees.
15. Count shipments.
16. Show inventory sorted by quantity.
17. Find out-of-stock products.
18. Display all stock movements.
19. Show all returns.
20. Find cancelled orders.
21. Display warehouse employees.
22. Show inventory audits.
23. Display products from a supplier.
24. Find all furniture products.
25. List customers.
26. Display shipments.
27. Show products costing more than $500.
28. Show products added this month (if you add a created date).
29. Display products by SKU.
30. Show customer order history.

---

# Intermediate (50)

### JOIN Practice

Example:

```sql
SELECT
p.product_name,
s.supplier_name
FROM Products p
JOIN Suppliers s
ON p.supplier_id = s.supplier_id;
```

Practice:

* Product + Category
* Product + Supplier
* Warehouse + Inventory
* Warehouse + Employees
* Purchase Order + Supplier
* Purchase Order + Products
* Customer + Orders
* Order + Items
* Order + Shipment
* Order + Returns
* Product + Stock Movements
* Warehouse + Stock Movements
* Complete inventory report

---

# GROUP BY Practice

* Products by category
* Inventory by warehouse
* Total inventory value by warehouse
* Orders by month
* Shipments by courier
* Returns by reason
* Stock movements by type
* Employees by warehouse
* Suppliers by country (if added)
* Revenue by warehouse

---

# HAVING Practice

Find:

* Warehouses with more than 10,000 products.
* Suppliers providing more than 50 products.
* Categories with over 100 products.
* Customers with more than 20 orders.
* Warehouses with inventory value above $1,000,000.

---

# Advanced (50)

### Subqueries

Find:

* Most expensive product.
* Cheapest product.
* Products above average price.
* Supplier with the most products.
* Warehouse with the highest inventory value.
* Products never ordered.
* Products never purchased.
* Customers with no orders.
* Most returned product.
* Product with the highest stock level.

---

# Window Functions

```sql
SELECT
warehouse_id,
SUM(quantity) AS total_stock,
RANK() OVER (ORDER BY SUM(quantity) DESC) AS warehouse_rank
FROM Inventory
GROUP BY warehouse_id;
```

Practice:

* Rank warehouses by inventory value.
* Rank products by sales.
* Running total of stock received.
* Daily stock movement trend.
* Top-selling products by month.
* Top suppliers by purchase volume.
* Monthly inventory growth.

---

# Transaction Practice

### Receive Stock

```sql
START TRANSACTION;

UPDATE Inventory
SET quantity = quantity + 100
WHERE warehouse_id = 1
AND product_id = 10;

INSERT INTO StockMovements (
    warehouse_id,
    product_id,
    movement_type,
    quantity,
    reference_number
)
VALUES (
    1,
    10,
    'IN',
    100,
    'PO-1001'
);

COMMIT;
```

### Transfer Stock Between Warehouses

```sql
START TRANSACTION;

UPDATE Inventory
SET quantity = quantity - 20
WHERE warehouse_id = 1
AND product_id = 5;

UPDATE Inventory
SET quantity = quantity + 20
WHERE warehouse_id = 2
AND product_id = 5;

INSERT INTO StockMovements (
    warehouse_id,
    product_id,
    movement_type,
    quantity,
    reference_number
)
VALUES
(1,5,'TRANSFER',-20,'TRF-001'),
(2,5,'TRANSFER',20,'TRF-001');

COMMIT;
```

---

# Stored Procedure Challenges

Create procedures to:

* Add a new product
* Register a supplier
* Create a purchase order
* Receive stock
* Transfer inventory
* Create a customer order
* Ship an order
* Process a return
* Perform an inventory audit
* Generate a warehouse inventory report

---

# Trigger Challenges

Create triggers to:

* Automatically log every stock movement.
* Prevent inventory from becoming negative.
* Update inventory when a purchase order is received.
* Reduce inventory when a customer order is shipped.
* Increase inventory when a return is processed.
* Flag products below the reorder level.
* Record inventory changes in an audit table.

---

# Real-World Business Reports

Write SQL queries to generate:

1. Current inventory by warehouse.
2. Total inventory value.
3. Top 10 most stocked products.
4. Top 10 best-selling products.
5. Monthly purchase order totals.
6. Monthly shipment totals.
7. Products below reorder level.
8. Slow-moving inventory (no movement in 90 days).
9. Fast-moving inventory.
10. Supplier performance (delivery counts).
11. Customer order fulfillment rate.
12. Return rate by product.
13. Warehouse utilization.
14. Employee workload by warehouse.
15. Daily stock movement summary.
16. Inventory discrepancy report.
17. Average order processing time.
18. Shipment delivery performance.
19. Product profitability (cost vs. selling price).
20. Executive dashboard showing warehouses, products, inventory value, purchase orders, customer orders, shipments, and returns.

---

# Production-Level Extensions

To make the system even closer to enterprise warehouse software, add:

* `WarehouseZones` (Zone A, B, C...)
* `StorageBins` (exact shelf/bin locations)
* `ProductBatches`
* `SerialNumbers`
* `BarcodeScans`
* `CycleCounts`
* `StockReservations`
* `TransferOrders`
* `ReceivingLogs`
* `PackingLists`
* `DeliveryVehicles`
* `Drivers`
* `QualityInspections`
* `DamagedGoods`
* `SuppliersContracts`
* `InventoryForecasts`
* `AuditLogs`

This schema is comprehensive enough to practice advanced SQL concepts while closely resembling the database structures used in real warehouse and logistics management systems.
