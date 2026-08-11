A **Hotel Reservation System** is one of the best real-world SQL projects because it combines **hotel management, rooms, reservations, guests, payments, housekeeping, staff, amenities, billing, and reviews**. It closely resembles systems used by Marriott, Hilton, Hyatt, Booking.com, Airbnb (for property management), and Oracle OPERA PMS.

---

# Hotel Reservation System (Production-Level)

## Database

```sql
CREATE DATABASE HotelReservationDB;
USE HotelReservationDB;
```

---

# Entity Relationship Diagram (ERD)

```text
                            HotelChains
                                 │
                                 │
                               Hotels
                                 │
       ┌─────────────────────────┼─────────────────────────┐
       │                         │                         │
    RoomTypes                  Rooms                   Amenities
       │                         │                         │
       │                    RoomAmenities                 │
       │                         │                         │
       └─────────────────────────┼─────────────────────────┘
                                 │
                              Reservations
                                 │
        ┌────────────────────────┼────────────────────────┐
        │                        │                        │
      Guests                 Payments                 Invoices
        │                        │                        │
        │                        │                        │
    GuestReviews          ReservationServices       Discounts
                                 │
                                 │
                          CheckInOutHistory
                                 │
                           Housekeeping
                                 │
                               Staff
```

---

# 1. Hotel Chains

```sql
CREATE TABLE HotelChains (
    chain_id INT PRIMARY KEY AUTO_INCREMENT,
    chain_name VARCHAR(100),
    headquarters VARCHAR(100)
);
```

Examples

| Chain    |
| -------- |
| Marriott |
| Hilton   |
| Hyatt    |
| Radisson |

---

# 2. Hotels

```sql
CREATE TABLE Hotels (
    hotel_id INT PRIMARY KEY AUTO_INCREMENT,
    chain_id INT,
    hotel_name VARCHAR(150),
    address TEXT,
    city VARCHAR(100),
    country VARCHAR(100),
    phone VARCHAR(20),
    email VARCHAR(100),
    star_rating DECIMAL(2,1),

    FOREIGN KEY(chain_id)
    REFERENCES HotelChains(chain_id)
);
```

---

# 3. Room Types

```sql
CREATE TABLE RoomTypes (
    room_type_id INT PRIMARY KEY AUTO_INCREMENT,
    type_name VARCHAR(50),
    max_guests INT,
    base_price DECIMAL(10,2)
);
```

Examples

```text
Standard
Deluxe
Suite
Executive Suite
Presidential Suite
```

---

# 4. Rooms

```sql
CREATE TABLE Rooms (
    room_id INT PRIMARY KEY AUTO_INCREMENT,
    hotel_id INT,
    room_type_id INT,
    room_number VARCHAR(20),
    floor_number INT,
    room_status ENUM(
        'Available',
        'Occupied',
        'Reserved',
        'Cleaning',
        'Maintenance'
    ),

    FOREIGN KEY(hotel_id)
    REFERENCES Hotels(hotel_id),

    FOREIGN KEY(room_type_id)
    REFERENCES RoomTypes(room_type_id)
);
```

---

# 5. Amenities

```sql
CREATE TABLE Amenities (
    amenity_id INT PRIMARY KEY AUTO_INCREMENT,
    amenity_name VARCHAR(100)
);
```

Examples

```text
Wi-Fi
Swimming Pool
Gym
Parking
Spa
Breakfast
Air Conditioning
TV
Mini Bar
```

---

# 6. Room Amenities

```sql
CREATE TABLE RoomAmenities (
    room_id INT,
    amenity_id INT,

    PRIMARY KEY(room_id, amenity_id),

    FOREIGN KEY(room_id)
    REFERENCES Rooms(room_id),

    FOREIGN KEY(amenity_id)
    REFERENCES Amenities(amenity_id)
);
```

---

# 7. Guests

```sql
CREATE TABLE Guests (
    guest_id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    email VARCHAR(100),
    phone VARCHAR(20),
    nationality VARCHAR(100),
    passport_number VARCHAR(50)
);
```

---

# 8. Reservations

```sql
CREATE TABLE Reservations (
    reservation_id INT PRIMARY KEY AUTO_INCREMENT,
    guest_id INT,
    room_id INT,
    check_in_date DATE,
    check_out_date DATE,
    booking_date DATETIME,
    reservation_status ENUM(
        'Pending',
        'Confirmed',
        'Checked In',
        'Checked Out',
        'Cancelled'
    ),
    total_amount DECIMAL(12,2),

    FOREIGN KEY(guest_id)
    REFERENCES Guests(guest_id),

    FOREIGN KEY(room_id)
    REFERENCES Rooms(room_id)
);
```

---

# 9. Payments

```sql
CREATE TABLE Payments (
    payment_id INT PRIMARY KEY AUTO_INCREMENT,
    reservation_id INT,
    payment_method VARCHAR(30),
    payment_status ENUM(
        'Pending',
        'Paid',
        'Refunded'
    ),
    amount DECIMAL(12,2),
    payment_date DATETIME,

    FOREIGN KEY(reservation_id)
    REFERENCES Reservations(reservation_id)
);
```

---

# 10. Invoices

```sql
CREATE TABLE Invoices (
    invoice_id INT PRIMARY KEY AUTO_INCREMENT,
    reservation_id INT,
    invoice_date DATETIME,
    total_amount DECIMAL(12,2),

    FOREIGN KEY(reservation_id)
    REFERENCES Reservations(reservation_id)
);
```

---

# 11. Reservation Services

```sql
CREATE TABLE ReservationServices (
    service_id INT PRIMARY KEY AUTO_INCREMENT,
    reservation_id INT,
    service_name VARCHAR(100),
    service_cost DECIMAL(10,2),

    FOREIGN KEY(reservation_id)
    REFERENCES Reservations(reservation_id)
);
```

Examples

```text
Room Service
Laundry
Airport Pickup
Spa
Restaurant
Mini Bar
```

---

# 12. Housekeeping

```sql
CREATE TABLE Housekeeping (
    housekeeping_id INT PRIMARY KEY AUTO_INCREMENT,
    room_id INT,
    cleaning_date DATETIME,
    cleaning_status ENUM(
        'Pending',
        'Completed'
    ),
    staff_id INT
);
```

---

# 13. Staff

```sql
CREATE TABLE Staff (
    staff_id INT PRIMARY KEY AUTO_INCREMENT,
    hotel_id INT,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    position VARCHAR(100),
    salary DECIMAL(12,2),

    FOREIGN KEY(hotel_id)
    REFERENCES Hotels(hotel_id)
);
```

---

# 14. Guest Reviews

```sql
CREATE TABLE GuestReviews (
    review_id INT PRIMARY KEY AUTO_INCREMENT,
    guest_id INT,
    hotel_id INT,
    rating INT,
    review TEXT,
    review_date DATETIME,

    FOREIGN KEY(guest_id)
    REFERENCES Guests(guest_id),

    FOREIGN KEY(hotel_id)
    REFERENCES Hotels(hotel_id)
);
```

---

# 15. Check-In / Check-Out History

```sql
CREATE TABLE CheckInOutHistory (
    history_id INT PRIMARY KEY AUTO_INCREMENT,
    reservation_id INT,
    check_in_time DATETIME,
    check_out_time DATETIME,

    FOREIGN KEY(reservation_id)
    REFERENCES Reservations(reservation_id)
);
```

---

# SQL Practice Questions

## Beginner (30)

1. Show all hotels.
2. Display all rooms.
3. Show available rooms.
4. Find occupied rooms.
5. List all guests.
6. Show all reservations.
7. Display confirmed reservations.
8. Show checked-in guests.
9. Count hotels.
10. Count rooms.
11. Count guests.
12. Count reservations.
13. Display all payments.
14. Show invoices.
15. Find deluxe rooms.
16. Show housekeeping records.
17. Display hotel staff.
18. Show room amenities.
19. Find hotels with 5-star ratings.
20. Display guest reviews.
21. Show today's check-ins.
22. Show today's check-outs.
23. Find cancelled reservations.
24. Display reservations by guest.
25. Show pending payments.
26. Find guests without reservations.
27. Display hotel services.
28. Show rooms under maintenance.
29. List all amenities.
30. Display reservation history.

---

# Intermediate (50)

## JOIN Practice

Example:

```sql
SELECT
g.first_name,
g.last_name,
h.hotel_name,
r.room_number
FROM Reservations rs
JOIN Guests g
ON rs.guest_id = g.guest_id
JOIN Rooms r
ON rs.room_id = r.room_id
JOIN Hotels h
ON r.hotel_id = h.hotel_id;
```

Practice:

* Guest + Reservation
* Reservation + Payment
* Reservation + Invoice
* Hotel + Rooms
* Room + Amenities
* Guest + Reviews
* Hotel + Staff
* Reservation + Services
* Housekeeping + Staff
* Complete booking details

---

# GROUP BY Practice

* Reservations by hotel
* Revenue by hotel
* Revenue by month
* Guests by country
* Rooms by type
* Staff by position
* Payments by method
* Reviews by hotel
* Services by category
* Average room price by hotel

---

# HAVING Practice

Find:

* Hotels with more than 500 reservations.
* Guests with more than 10 stays.
* Hotels with an average rating above 4.8.
* Room types with more than 100 rooms.
* Hotels earning over $1,000,000.

---

# Advanced (50)

## Subqueries

Find:

* Most expensive room.
* Cheapest room.
* Guest with the highest spending.
* Most booked hotel.
* Most booked room type.
* Hotels with no reservations.
* Guests without reviews.
* Highest-rated hotel.
* Room with the most reservations.
* Guest spending above average.

---

# Window Functions

```sql
SELECT
hotel_id,
SUM(total_amount) AS revenue,
RANK() OVER(
ORDER BY SUM(total_amount) DESC
) AS revenue_rank
FROM Reservations
GROUP BY hotel_id;
```

Practice:

* Rank hotels by revenue.
* Rank guests by spending.
* Running total of monthly bookings.
* Daily occupancy trend.
* Top hotels by city.
* Top room types by bookings.
* Revenue trend by year.

---

# Transaction Practice

### Make a Reservation

```sql
START TRANSACTION;

INSERT INTO Reservations(
guest_id,
room_id,
check_in_date,
check_out_date,
booking_date,
reservation_status,
total_amount
)
VALUES(
10,
205,
'2026-09-01',
'2026-09-05',
NOW(),
'Confirmed',
600
);

UPDATE Rooms
SET room_status='Reserved'
WHERE room_id=205;

COMMIT;
```

### Check Out Guest

```sql
START TRANSACTION;

UPDATE Reservations
SET reservation_status='Checked Out'
WHERE reservation_id=25;

UPDATE Rooms
SET room_status='Cleaning'
WHERE room_id=205;

COMMIT;
```

---

# Stored Procedure Challenges

Create procedures to:

* Register a guest
* Search available rooms
* Make a reservation
* Cancel a reservation
* Check in a guest
* Check out a guest
* Generate an invoice
* Process a payment
* Assign housekeeping
* Generate hotel occupancy reports

---

# Trigger Challenges

Create triggers to:

* Prevent double-booking of a room.
* Mark a room as reserved after booking.
* Mark a room as cleaning after check-out.
* Automatically generate an invoice.
* Update hotel ratings after guest reviews.
* Log reservation status changes.
* Audit room price updates.

---

# Real-World Business Reports

Write SQL queries to generate:

1. Top 10 hotels by revenue.
2. Occupancy rate by hotel.
3. Daily check-ins and check-outs.
4. Monthly booking trends.
5. Revenue by room type.
6. Average stay duration.
7. Guest spending report.
8. Most popular room types.
9. Housekeeping performance.
10. Staff payroll summary.
11. Guest satisfaction report.
12. Most requested amenities.
13. Reservation cancellation analysis.
14. Payment collection report.
15. Hotel profitability report.
16. Peak booking seasons.
17. Average booking lead time.
18. Repeat guest report.
19. Executive hotel KPI dashboard.
20. Business dashboard showing hotels, rooms, occupancy, guests, reservations, revenue, and reviews.

---

# Production-Level Extensions

To make the system comparable to **Oracle OPERA PMS**, **Cloudbeds**, or **Hotelogix**, consider adding:

* `RoomRates` (seasonal and dynamic pricing)
* `Promotions`
* `LoyaltyPrograms`
* `Memberships`
* `MultiRoomReservations`
* `GroupBookings`
* `ConferenceRooms`
* `EventBookings`
* `Restaurants`
* `RestaurantOrders`
* `MiniBarTransactions`
* `MaintenanceRequests`
* `LostAndFound`
* `GuestPreferences`
* `KeyCardAccessLogs`
* `Notifications`
* `AuditLogs`
* `TaxRules`
* `Currencies`
* `BookingChannels` (website, Booking.com, Expedia, Agoda)

This schema provides comprehensive practice for SQL fundamentals and advanced topics, including normalization, complex joins, transactions, triggers, stored procedures, reporting, and analytics, while reflecting the architecture of a modern hotel property management and reservation system.
