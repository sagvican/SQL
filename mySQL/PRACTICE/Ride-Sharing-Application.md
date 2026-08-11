A **Ride-Sharing Application** is one of the best real-world SQL projects because it involves **passengers, drivers, vehicles, ride requests, trip tracking, payments, pricing, ratings, promotions, and analytics**. It closely resembles the backend of Uber, Lyft, Bolt, Careem, and inDrive.

---

# Ride-Sharing Application (Production-Level)

## Database

```sql
CREATE DATABASE RideSharingDB;
USE RideSharingDB;
```

---

# Entity Relationship Diagram (ERD)

```text
                              Cities
                                 │
                                 │
                      ┌──────────┴──────────┐
                      │                     │
                  Passengers            Drivers
                      │                     │
            PassengerAddresses       DriverDocuments
                      │                     │
                      └──────────┬──────────┘
                                 │
                              Vehicles
                                 │
                                 │
                           RideRequests
                                 │
         ┌───────────────────────┼────────────────────────┐
         │                       │                        │
      Trips                  Payments                Promotions
         │                       │                        │
         │                       │                        │
   TripTracking             RideInvoices            PromoUsage
         │
         │
 DriverRatings────────PassengerRatings
         │
         │
 RideStatusHistory

Trips
   │
   ├────────RideStops
   ├────────RideCancellations
   ├────────EmergencyContacts
   └────────Notifications
```

---

# 1. Cities

```sql
CREATE TABLE Cities (
    city_id INT PRIMARY KEY AUTO_INCREMENT,
    city_name VARCHAR(100),
    country VARCHAR(100)
);
```

---

# 2. Passengers

```sql
CREATE TABLE Passengers (
    passenger_id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    email VARCHAR(100) UNIQUE,
    phone VARCHAR(20),
    password_hash VARCHAR(255),
    city_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(city_id)
    REFERENCES Cities(city_id)
);
```

---

# 3. Passenger Addresses

```sql
CREATE TABLE PassengerAddresses (
    address_id INT PRIMARY KEY AUTO_INCREMENT,
    passenger_id INT,
    address_type ENUM(
        'Home',
        'Work',
        'Other'
    ),
    address TEXT,
    latitude DECIMAL(10,7),
    longitude DECIMAL(10,7),

    FOREIGN KEY(passenger_id)
    REFERENCES Passengers(passenger_id)
);
```

---

# 4. Drivers

```sql
CREATE TABLE Drivers (
    driver_id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    email VARCHAR(100) UNIQUE,
    phone VARCHAR(20),
    city_id INT,
    license_number VARCHAR(50),
    status ENUM(
        'Available',
        'Busy',
        'Offline'
    ),

    FOREIGN KEY(city_id)
    REFERENCES Cities(city_id)
);
```

---

# 5. Driver Documents

```sql
CREATE TABLE DriverDocuments (
    document_id INT PRIMARY KEY AUTO_INCREMENT,
    driver_id INT,
    document_type VARCHAR(100),
    expiry_date DATE,

    FOREIGN KEY(driver_id)
    REFERENCES Drivers(driver_id)
);
```

Examples

```text
Driving License
Insurance
Vehicle Registration
Police Clearance
```

---

# 6. Vehicles

```sql
CREATE TABLE Vehicles (
    vehicle_id INT PRIMARY KEY AUTO_INCREMENT,
    driver_id INT,
    make VARCHAR(100),
    model VARCHAR(100),
    vehicle_year INT,
    color VARCHAR(30),
    plate_number VARCHAR(30),
    vehicle_type ENUM(
        'Bike',
        'Car',
        'SUV',
        'Van'
    ),

    FOREIGN KEY(driver_id)
    REFERENCES Drivers(driver_id)
);
```

---

# 7. Ride Requests

```sql
CREATE TABLE RideRequests (
    request_id INT PRIMARY KEY AUTO_INCREMENT,
    passenger_id INT,
    pickup_location TEXT,
    dropoff_location TEXT,
    pickup_latitude DECIMAL(10,7),
    pickup_longitude DECIMAL(10,7),
    dropoff_latitude DECIMAL(10,7),
    dropoff_longitude DECIMAL(10,7),
    request_time DATETIME,
    status ENUM(
        'Pending',
        'Accepted',
        'Cancelled'
    ),

    FOREIGN KEY(passenger_id)
    REFERENCES Passengers(passenger_id)
);
```

---

# 8. Trips

```sql
CREATE TABLE Trips (
    trip_id INT PRIMARY KEY AUTO_INCREMENT,
    request_id INT,
    driver_id INT,
    vehicle_id INT,
    start_time DATETIME,
    end_time DATETIME,
    distance_km DECIMAL(8,2),
    duration_minutes INT,
    fare DECIMAL(10,2),
    trip_status ENUM(
        'Ongoing',
        'Completed',
        'Cancelled'
    ),

    FOREIGN KEY(request_id)
    REFERENCES RideRequests(request_id),

    FOREIGN KEY(driver_id)
    REFERENCES Drivers(driver_id),

    FOREIGN KEY(vehicle_id)
    REFERENCES Vehicles(vehicle_id)
);
```

---

# 9. Payments

```sql
CREATE TABLE Payments (
    payment_id INT PRIMARY KEY AUTO_INCREMENT,
    trip_id INT,
    payment_method ENUM(
        'Cash',
        'Card',
        'Wallet'
    ),
    payment_status ENUM(
        'Pending',
        'Paid',
        'Refunded'
    ),
    amount DECIMAL(10,2),
    payment_time DATETIME,

    FOREIGN KEY(trip_id)
    REFERENCES Trips(trip_id)
);
```

---

# 10. Promotions

```sql
CREATE TABLE Promotions (
    promotion_id INT PRIMARY KEY AUTO_INCREMENT,
    promo_code VARCHAR(50),
    discount_percent DECIMAL(5,2),
    start_date DATE,
    end_date DATE
);
```

---

# 11. Promo Usage

```sql
CREATE TABLE PromoUsage (
    usage_id INT PRIMARY KEY AUTO_INCREMENT,
    promotion_id INT,
    passenger_id INT,
    trip_id INT,

    FOREIGN KEY(promotion_id)
    REFERENCES Promotions(promotion_id),

    FOREIGN KEY(passenger_id)
    REFERENCES Passengers(passenger_id),

    FOREIGN KEY(trip_id)
    REFERENCES Trips(trip_id)
);
```

---

# 12. Driver Ratings

```sql
CREATE TABLE DriverRatings (
    rating_id INT PRIMARY KEY AUTO_INCREMENT,
    trip_id INT,
    driver_id INT,
    passenger_id INT,
    rating INT,
    review TEXT,

    FOREIGN KEY(trip_id)
    REFERENCES Trips(trip_id),

    FOREIGN KEY(driver_id)
    REFERENCES Drivers(driver_id),

    FOREIGN KEY(passenger_id)
    REFERENCES Passengers(passenger_id)
);
```

---

# 13. Passenger Ratings

```sql
CREATE TABLE PassengerRatings (
    rating_id INT PRIMARY KEY AUTO_INCREMENT,
    trip_id INT,
    passenger_id INT,
    driver_id INT,
    rating INT,
    review TEXT,

    FOREIGN KEY(trip_id)
    REFERENCES Trips(trip_id),

    FOREIGN KEY(passenger_id)
    REFERENCES Passengers(passenger_id),

    FOREIGN KEY(driver_id)
    REFERENCES Drivers(driver_id)
);
```

---

# 14. Trip Tracking

```sql
CREATE TABLE TripTracking (
    tracking_id INT PRIMARY KEY AUTO_INCREMENT,
    trip_id INT,
    latitude DECIMAL(10,7),
    longitude DECIMAL(10,7),
    tracking_time DATETIME,

    FOREIGN KEY(trip_id)
    REFERENCES Trips(trip_id)
);
```

---

# 15. Ride Status History

```sql
CREATE TABLE RideStatusHistory (
    history_id INT PRIMARY KEY AUTO_INCREMENT,
    trip_id INT,
    status VARCHAR(50),
    status_time DATETIME,

    FOREIGN KEY(trip_id)
    REFERENCES Trips(trip_id)
);
```

---

# SQL Practice Questions

## Beginner (30)

1. Show all passengers.
2. Show all drivers.
3. Display all vehicles.
4. List all cities.
5. Show available drivers.
6. Display all ride requests.
7. Find completed trips.
8. Show cancelled trips.
9. Count passengers.
10. Count drivers.
11. Count vehicles.
12. Count trips.
13. Display payments.
14. Show promotions.
15. Display driver ratings.
16. Display passenger ratings.
17. Find drivers with SUVs.
18. Show trips longer than 20 km.
19. Find trips costing more than $50.
20. Show today's trips.
21. Display tracking records.
22. Show driver documents.
23. Find expired documents.
24. Show trips by driver.
25. Show trips by passenger.
26. Display payment history.
27. Show pending ride requests.
28. Display promo usage.
29. Find offline drivers.
30. Show ride status history.

---

# Intermediate (50)

## JOIN Practice

```sql
SELECT
p.first_name AS passenger,
d.first_name AS driver,
t.fare
FROM Trips t
JOIN RideRequests rr
ON t.request_id = rr.request_id
JOIN Passengers p
ON rr.passenger_id = p.passenger_id
JOIN Drivers d
ON t.driver_id = d.driver_id;
```

Practice:

* Passenger + Trips
* Driver + Vehicle
* Driver + Ratings
* Passenger + Ratings
* Trip + Payment
* Trip + Promotion
* Trip + Tracking
* Driver + Documents
* Passenger + Promo Usage
* Complete trip details

---

# GROUP BY Practice

* Trips by city
* Revenue by city
* Trips by driver
* Trips by passenger
* Revenue by month
* Average fare by city
* Vehicle types by city
* Promotions by month
* Payments by method
* Ratings by driver

---

# HAVING Practice

Find:

* Drivers with more than 500 completed trips.
* Passengers with more than 100 rides.
* Cities generating more than $1,000,000 in revenue.
* Drivers with an average rating above 4.9.
* Promotions used more than 1,000 times.

---

# Advanced (50)

## Subqueries

Find:

* Highest-paid driver.
* Most active passenger.
* Longest trip.
* Shortest trip.
* Most expensive ride.
* Driver with the highest rating.
* Passenger spending above average.
* Drivers with no trips.
* Most used promotion.
* Most common vehicle type.

---

# Window Functions

```sql
SELECT
driver_id,
SUM(fare) AS total_revenue,
RANK() OVER(
ORDER BY SUM(fare) DESC
) AS revenue_rank
FROM Trips
GROUP BY driver_id;
```

Practice:

* Rank drivers by revenue.
* Rank passengers by spending.
* Running total of daily revenue.
* Monthly trip trend.
* Top drivers by city.
* Average fare by vehicle type.
* Peak ride hours.

---

# Transaction Practice

### Book a Ride

```sql
START TRANSACTION;

INSERT INTO RideRequests (
passenger_id,
pickup_location,
dropoff_location,
request_time,
status
)
VALUES (
10,
'Airport',
'City Center',
NOW(),
'Pending'
);

COMMIT;
```

### Complete a Trip

```sql
START TRANSACTION;

UPDATE Trips
SET trip_status='Completed',
end_time=NOW()
WHERE trip_id=101;

INSERT INTO Payments(
trip_id,
payment_method,
payment_status,
amount,
payment_time
)
VALUES(
101,
'Card',
'Paid',
35.50,
NOW()
);

COMMIT;
```

---

# Stored Procedure Challenges

Create procedures to:

* Register a passenger
* Register a driver
* Add a vehicle
* Request a ride
* Assign a driver
* Start a trip
* Complete a trip
* Process a payment
* Apply a promotion
* Generate driver earnings

---

# Trigger Challenges

Create triggers to:

* Prevent booking with unavailable drivers.
* Change a driver's status to **Busy** when a trip starts.
* Change a driver's status to **Available** when a trip ends.
* Automatically create a payment record after trip completion.
* Prevent duplicate vehicle registration numbers.
* Log every trip status change.
* Audit fare updates.

---

# Real-World Business Reports

Write SQL queries to generate:

1. Top 10 drivers by earnings.
2. Top 10 passengers by spending.
3. Daily ride volume.
4. Monthly revenue.
5. Average trip distance.
6. Average trip duration.
7. Driver utilization rate.
8. Passenger retention report.
9. Cancellation analysis.
10. Driver rating leaderboard.
11. Peak demand hours.
12. Revenue by city.
13. Vehicle type performance.
14. Promotion effectiveness report.
15. Payment method distribution.
16. Driver document expiry report.
17. Customer satisfaction dashboard.
18. Operations dashboard.
19. Executive business dashboard.
20. KPI dashboard showing rides, revenue, drivers, passengers, ratings, cancellations, and promotions.

---

# Production-Level Extensions

To build a platform comparable to **Uber**, **Lyft**, or **Bolt**, consider adding:

* `RideTypes` (Economy, Premium, XL, Bike)
* `FareRules` (base fare, per km, per minute)
* `DynamicPricing` (surge pricing)
* `Wallets`
* `Refunds`
* `DriverEarnings`
* `DriverAvailability`
* `SavedPlaces`
* `FavoriteDrivers`
* `RideSharing` (pool rides)
* `EmergencySOS`
* `SupportTickets`
* `ChatMessages`
* `PushNotifications`
* `BackgroundChecks`
* `InsurancePolicies`
* `VehicleInspections`
* `FraudDetectionLogs`
* `GPSRouteHistory`
* `AuditLogs`

This schema gives you a realistic, enterprise-level environment for mastering SQL through normalization, CRUD operations, joins, subqueries, CTEs, window functions, transactions, triggers, stored procedures, indexing, reporting, and business analytics while reflecting the architecture of modern ride-sharing applications.
