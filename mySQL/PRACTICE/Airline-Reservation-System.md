An **Airline Reservation System (ARS)** is one of the most comprehensive SQL practice projects because it combines customers, airports, aircraft, flights, schedules, bookings, seats, payments, boarding passes, baggage, crews, and flight operations. It models systems similar to those used by airlines like Emirates, Qatar Airways, Singapore Airlines, and booking platforms such as Expedia.

---

# Airline Reservation System (Production-Level)

## Database

```sql
CREATE DATABASE AirlineReservationDB;
USE AirlineReservationDB;
```

---

# Entity Relationship Diagram (ERD)

```text
                             Airlines
                                 │
                                 │
                             Aircraft
                                 │
                                 │
Airports ───── Flights ───── FlightSchedules
                     │               │
                     │               │
                 FlightCrew      FlightSeats
                     │               │
                     └──────┬────────┘
                            │
                        Bookings
                            │
          ┌─────────────────┼─────────────────┐
          │                 │                 │
      Passengers        Payments      BoardingPasses
          │
          ├──────────── Baggage
          │
          └──────────── SpecialRequests

Bookings
     │
Ticket
     │
CheckIn
```

---

# 1. Airlines

```sql
CREATE TABLE Airlines (
    airline_id INT PRIMARY KEY AUTO_INCREMENT,
    airline_name VARCHAR(100),
    airline_code CHAR(2) UNIQUE,
    country VARCHAR(100)
);
```

Examples

| Code | Airline            |
| ---- | ------------------ |
| EK   | Emirates           |
| QR   | Qatar Airways      |
| SQ   | Singapore Airlines |
| AI   | Air India          |

---

# 2. Airports

```sql
CREATE TABLE Airports (
    airport_id INT PRIMARY KEY AUTO_INCREMENT,
    airport_code CHAR(3) UNIQUE,
    airport_name VARCHAR(150),
    city VARCHAR(100),
    country VARCHAR(100)
);
```

Examples

| Code | Airport                 |
| ---- | ----------------------- |
| KTM  | Tribhuvan International |
| DXB  | Dubai International     |
| DEL  | Indira Gandhi           |
| LHR  | Heathrow                |

---

# 3. Aircraft

```sql
CREATE TABLE Aircraft (
    aircraft_id INT PRIMARY KEY AUTO_INCREMENT,
    airline_id INT,
    model VARCHAR(100),
    registration_number VARCHAR(30) UNIQUE,
    seat_capacity INT,

    FOREIGN KEY (airline_id)
    REFERENCES Airlines(airline_id)
);
```

---

# 4. Flights

```sql
CREATE TABLE Flights (
    flight_id INT PRIMARY KEY AUTO_INCREMENT,
    airline_id INT,
    flight_number VARCHAR(20) UNIQUE,
    departure_airport INT,
    arrival_airport INT,
    duration_minutes INT,

    FOREIGN KEY (airline_id)
    REFERENCES Airlines(airline_id),

    FOREIGN KEY (departure_airport)
    REFERENCES Airports(airport_id),

    FOREIGN KEY (arrival_airport)
    REFERENCES Airports(airport_id)
);
```

---

# 5. Flight Schedules

```sql
CREATE TABLE FlightSchedules (
    schedule_id INT PRIMARY KEY AUTO_INCREMENT,
    flight_id INT,
    aircraft_id INT,
    departure_time DATETIME,
    arrival_time DATETIME,
    status ENUM(
        'Scheduled',
        'Boarding',
        'Departed',
        'Delayed',
        'Cancelled',
        'Landed'
    ),

    FOREIGN KEY (flight_id)
    REFERENCES Flights(flight_id),

    FOREIGN KEY (aircraft_id)
    REFERENCES Aircraft(aircraft_id)
);
```

---

# 6. Passengers

```sql
CREATE TABLE Passengers (
    passenger_id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    passport_number VARCHAR(30) UNIQUE,
    nationality VARCHAR(100),
    date_of_birth DATE,
    email VARCHAR(100),
    phone VARCHAR(20)
);
```

---

# 7. Bookings

```sql
CREATE TABLE Bookings (
    booking_id INT PRIMARY KEY AUTO_INCREMENT,
    passenger_id INT,
    schedule_id INT,
    booking_date DATETIME,
    booking_status ENUM(
        'Confirmed',
        'Cancelled',
        'Pending'
    ),

    FOREIGN KEY (passenger_id)
    REFERENCES Passengers(passenger_id),

    FOREIGN KEY (schedule_id)
    REFERENCES FlightSchedules(schedule_id)
);
```

---

# 8. Flight Seats

```sql
CREATE TABLE FlightSeats (
    seat_id INT PRIMARY KEY AUTO_INCREMENT,
    schedule_id INT,
    seat_number VARCHAR(10),
    seat_class ENUM(
        'Economy',
        'Premium Economy',
        'Business',
        'First'
    ),
    is_booked BOOLEAN DEFAULT FALSE,

    FOREIGN KEY (schedule_id)
    REFERENCES FlightSchedules(schedule_id)
);
```

---

# 9. Tickets

```sql
CREATE TABLE Tickets (
    ticket_id INT PRIMARY KEY AUTO_INCREMENT,
    booking_id INT,
    ticket_number VARCHAR(30) UNIQUE,
    price DECIMAL(12,2),

    FOREIGN KEY (booking_id)
    REFERENCES Bookings(booking_id)
);
```

---

# 10. Payments

```sql
CREATE TABLE Payments (
    payment_id INT PRIMARY KEY AUTO_INCREMENT,
    booking_id INT,
    amount DECIMAL(12,2),
    payment_method VARCHAR(50),
    payment_status ENUM(
        'Pending',
        'Paid',
        'Refunded'
    ),

    FOREIGN KEY (booking_id)
    REFERENCES Bookings(booking_id)
);
```

---

# 11. Boarding Passes

```sql
CREATE TABLE BoardingPasses (
    boarding_pass_id INT PRIMARY KEY AUTO_INCREMENT,
    booking_id INT,
    gate VARCHAR(10),
    boarding_time DATETIME,

    FOREIGN KEY (booking_id)
    REFERENCES Bookings(booking_id)
);
```

---

# 12. Baggage

```sql
CREATE TABLE Baggage (
    baggage_id INT PRIMARY KEY AUTO_INCREMENT,
    booking_id INT,
    weight DECIMAL(5,2),
    baggage_status ENUM(
        'Checked',
        'Loaded',
        'Delivered'
    ),

    FOREIGN KEY (booking_id)
    REFERENCES Bookings(booking_id)
);
```

---

# 13. Crew Members

```sql
CREATE TABLE CrewMembers (
    crew_id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    role VARCHAR(50)
);
```

---

# 14. Flight Crew Assignment

```sql
CREATE TABLE FlightCrew (
    schedule_id INT,
    crew_id INT,

    PRIMARY KEY(schedule_id, crew_id),

    FOREIGN KEY (schedule_id)
    REFERENCES FlightSchedules(schedule_id),

    FOREIGN KEY (crew_id)
    REFERENCES CrewMembers(crew_id)
);
```

---

# SQL Practice Questions

## Beginner (30)

1. Show all airlines.
2. Show all airports.
3. Display all flights.
4. List all passengers.
5. Show all bookings.
6. Display available seats.
7. Show booked seats.
8. Find delayed flights.
9. Find cancelled flights.
10. Display today's flights.
11. Count airlines.
12. Count airports.
13. Count passengers.
14. Count bookings.
15. Count aircraft.
16. Find flights departing from Kathmandu.
17. Find flights arriving in Dubai.
18. Show Business Class seats.
19. Display all baggage records.
20. List all crew members.
21. Find flights with status "Boarding".
22. Display boarding passes.
23. Show paid bookings.
24. Show pending payments.
25. Find passengers without bookings.
26. Display all ticket numbers.
27. Show aircraft with capacity over 300.
28. List all First Class seats.
29. Find flights longer than 5 hours.
30. Show all payment methods.

---

# Intermediate (50)

## JOIN Practice

Example:

```sql
SELECT
p.first_name,
p.last_name,
f.flight_number
FROM Passengers p
JOIN Bookings b
ON p.passenger_id = b.passenger_id
JOIN FlightSchedules fs
ON b.schedule_id = fs.schedule_id
JOIN Flights f
ON fs.flight_id = f.flight_id;
```

Practice:

* Passenger + Booking
* Passenger + Ticket
* Passenger + Payment
* Passenger + Boarding Pass
* Passenger + Baggage
* Flight + Airline
* Flight + Airports
* Flight + Aircraft
* Flight + Crew
* Flight + Seats
* Booking + Payment
* Booking + Ticket
* Booking + Baggage
* Schedule + Aircraft
* Complete itinerary report

---

# GROUP BY Practice

* Flights by airline
* Passengers by nationality
* Bookings by day
* Revenue by airline
* Revenue by route
* Flights by airport
* Baggage by flight
* Seats by class
* Crew members by role
* Payments by method

---

# HAVING Practice

Find:

* Airlines with more than 100 flights.
* Flights carrying over 200 passengers.
* Routes with more than 500 bookings.
* Aircraft with more than 300 seats.
* Airports serving over 1,000 flights.

---

# Advanced (50)

## Subqueries

Find:

* Most expensive ticket.
* Cheapest ticket.
* Passengers spending above average.
* Flights with no bookings.
* Flights that are fully booked.
* Most popular route.
* Passenger with the highest number of flights.
* Airline with the highest revenue.
* Most used aircraft.
* Flights with no baggage.

---

# Window Functions

```sql
SELECT
airline_id,
COUNT(*) AS total_flights,
RANK() OVER (ORDER BY COUNT(*) DESC) AS airline_rank
FROM Flights
GROUP BY airline_id;
```

Practice:

* Rank airlines by revenue.
* Rank passengers by miles flown.
* Running total of bookings by day.
* Daily passenger count.
* Monthly revenue trend.
* Top 5 busiest airports.
* Top routes by bookings.

---

# Transaction Practice

### Book a Seat

```sql
START TRANSACTION;

UPDATE FlightSeats
SET is_booked = TRUE
WHERE seat_id = 125
AND is_booked = FALSE;

INSERT INTO Bookings (
    passenger_id,
    schedule_id,
    booking_date,
    booking_status
)
VALUES (
    1,
    10,
    NOW(),
    'Confirmed'
);

COMMIT;
```

### Cancel a Booking

```sql
START TRANSACTION;

UPDATE Bookings
SET booking_status = 'Cancelled'
WHERE booking_id = 15;

UPDATE FlightSeats
SET is_booked = FALSE
WHERE seat_id = 125;

COMMIT;
```

---

# Stored Procedure Challenges

Create procedures to:

* Register a passenger
* Search available flights
* Book a flight
* Cancel a booking
* Check in a passenger
* Assign a seat
* Add baggage
* Process payment
* Generate a boarding pass
* Produce a passenger manifest

---

# Trigger Challenges

Create triggers to:

* Prevent double-booking of a seat.
* Mark a seat as booked after a confirmed booking.
* Free the seat when a booking is cancelled.
* Log all booking changes.
* Generate a notification after successful payment.
* Prevent baggage weight above the allowed limit.
* Audit schedule status changes.

---

# Real-World Business Reports

Write SQL queries to generate:

1. Top 10 busiest routes.
2. Top 10 airlines by revenue.
3. Daily flight departures.
4. Daily passenger count.
5. Average ticket price by route.
6. Flight occupancy rate.
7. Revenue by month.
8. Delayed flight report.
9. Cancelled flight report.
10. Passenger travel history.
11. Frequent flyer rankings.
12. Average baggage weight by flight.
13. Aircraft utilization report.
14. Crew assignment report.
15. Airport traffic statistics.
16. Payment success rate.
17. Refund report.
18. Boarding completion rate.
19. Flight punctuality dashboard.
20. Executive dashboard showing airlines, flights, passengers, bookings, occupancy, revenue, delays, and cancellations.

---

# Production-Level Extensions

To make the system closer to those used by major airlines, add:

* `FrequentFlyerAccounts`
* `LoyaltyPoints`
* `FareClasses`
* `FareRules`
* `SeatMaps`
* `FlightStatusHistory`
* `MaintenanceRecords`
* `AircraftInspections`
* `VisaRequirements`
* `SpecialMeals`
* `TravelInsurance`
* `PromoCodes`
* `RefundRequests`
* `AirportTerminals`
* `AirportGates`
* `WeatherDelays`
* `Notifications`
* `AuditLogs`
* `MultiCityBookings`
* `CodeShareFlights`

This project gives you hands-on practice with virtually every major SQL feature while modeling a realistic airline reservation platform used in the travel industry.
