A **Movie Recommendation System** is an excellent SQL project because it combines **content management, user interactions, ratings, watch history, genres, actors, directors, recommendations, and analytics**. It resembles the databases behind platforms like Netflix, Disney+, Prime Video, Hulu, and Letterboxd.

---

# Movie Recommendation System (Production-Level)

## Database

```sql
CREATE DATABASE MovieRecommendationDB;
USE MovieRecommendationDB;
```

---

# Entity Relationship Diagram (ERD)

```text
                           Studios
                               │
                               │
                            Movies
                               │
      ┌──────────────┬─────────┴──────────────┐
      │              │                        │
      │              │                        │
   Genres       MovieGenres              MovieMedia
      │
      │
Actors────────MovieActors────────Movies────────MovieDirectors────────Directors
                                       │
                                       │
                                    Reviews
                                       │
Users────────Ratings───────────────────┘
 │
 ├────────WatchHistory
 │
 ├────────Watchlist
 │
 ├────────Favorites
 │
 ├────────Subscriptions
 │
 ├────────Recommendations
 │
 └────────SearchHistory
```

---

# 1. Users

```sql
CREATE TABLE Users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE,
    email VARCHAR(100) UNIQUE,
    password_hash VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

# 2. Studios

```sql
CREATE TABLE Studios (
    studio_id INT PRIMARY KEY AUTO_INCREMENT,
    studio_name VARCHAR(100),
    country VARCHAR(100)
);
```

Examples

| Studio          |
| --------------- |
| Warner Bros     |
| Disney          |
| Paramount       |
| Universal       |
| Netflix Studios |

---

# 3. Movies

```sql
CREATE TABLE Movies (
    movie_id INT PRIMARY KEY AUTO_INCREMENT,
    studio_id INT,
    title VARCHAR(150),
    description TEXT,
    release_date DATE,
    duration_minutes INT,
    language VARCHAR(50),
    age_rating VARCHAR(20),

    FOREIGN KEY(studio_id)
    REFERENCES Studios(studio_id)
);
```

---

# 4. Genres

```sql
CREATE TABLE Genres (
    genre_id INT PRIMARY KEY AUTO_INCREMENT,
    genre_name VARCHAR(50)
);
```

Examples

```
Action
Comedy
Drama
Sci-Fi
Horror
Animation
Romance
Documentary
```

---

# 5. Movie Genres

```sql
CREATE TABLE MovieGenres (
    movie_id INT,
    genre_id INT,

    PRIMARY KEY(movie_id,genre_id),

    FOREIGN KEY(movie_id)
    REFERENCES Movies(movie_id),

    FOREIGN KEY(genre_id)
    REFERENCES Genres(genre_id)
);
```

---

# 6. Actors

```sql
CREATE TABLE Actors (
    actor_id INT PRIMARY KEY AUTO_INCREMENT,
    actor_name VARCHAR(100),
    birth_date DATE,
    country VARCHAR(100)
);
```

---

# 7. Movie Actors

```sql
CREATE TABLE MovieActors (
    movie_id INT,
    actor_id INT,

    PRIMARY KEY(movie_id,actor_id),

    FOREIGN KEY(movie_id)
    REFERENCES Movies(movie_id),

    FOREIGN KEY(actor_id)
    REFERENCES Actors(actor_id)
);
```

---

# 8. Directors

```sql
CREATE TABLE Directors (
    director_id INT PRIMARY KEY AUTO_INCREMENT,
    director_name VARCHAR(100),
    country VARCHAR(100)
);
```

---

# 9. Movie Directors

```sql
CREATE TABLE MovieDirectors (
    movie_id INT,
    director_id INT,

    PRIMARY KEY(movie_id,director_id),

    FOREIGN KEY(movie_id)
    REFERENCES Movies(movie_id),

    FOREIGN KEY(director_id)
    REFERENCES Directors(director_id)
);
```

---

# 10. Ratings

```sql
CREATE TABLE Ratings (
    rating_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    movie_id INT,
    rating DECIMAL(2,1),

    FOREIGN KEY(user_id)
    REFERENCES Users(user_id),

    FOREIGN KEY(movie_id)
    REFERENCES Movies(movie_id)
);
```

Rating examples:

```
1.0
2.5
3.5
4.5
5.0
```

---

# 11. Reviews

```sql
CREATE TABLE Reviews (
    review_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    movie_id INT,
    review TEXT,
    review_date DATETIME,

    FOREIGN KEY(user_id)
    REFERENCES Users(user_id),

    FOREIGN KEY(movie_id)
    REFERENCES Movies(movie_id)
);
```

---

# 12. Watch History

```sql
CREATE TABLE WatchHistory (
    history_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    movie_id INT,
    watched_at DATETIME,
    watch_duration INT,

    FOREIGN KEY(user_id)
    REFERENCES Users(user_id),

    FOREIGN KEY(movie_id)
    REFERENCES Movies(movie_id)
);
```

---

# 13. Watchlist

```sql
CREATE TABLE Watchlist (
    user_id INT,
    movie_id INT,

    PRIMARY KEY(user_id,movie_id),

    FOREIGN KEY(user_id)
    REFERENCES Users(user_id),

    FOREIGN KEY(movie_id)
    REFERENCES Movies(movie_id)
);
```

---

# 14. Favorites

```sql
CREATE TABLE Favorites (
    user_id INT,
    movie_id INT,

    PRIMARY KEY(user_id,movie_id),

    FOREIGN KEY(user_id)
    REFERENCES Users(user_id),

    FOREIGN KEY(movie_id)
    REFERENCES Movies(movie_id)
);
```

---

# 15. Recommendations

```sql
CREATE TABLE Recommendations (
    recommendation_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    movie_id INT,
    recommendation_reason VARCHAR(255),

    FOREIGN KEY(user_id)
    REFERENCES Users(user_id),

    FOREIGN KEY(movie_id)
    REFERENCES Movies(movie_id)
);
```

---

# SQL Practice Questions

## Beginner (30)

1. Show all movies.
2. Show all users.
3. List all genres.
4. Find Action movies.
5. Find Horror movies.
6. Show all actors.
7. Show all directors.
8. Find movies released after 2020.
9. Display movies longer than 2 hours.
10. Show English-language movies.
11. Count movies.
12. Count users.
13. Count actors.
14. Count directors.
15. Count ratings.
16. Show all reviews.
17. Find movies with no ratings.
18. Find users with no watch history.
19. Display watchlists.
20. Show favorite movies.
21. Find movies rated 5 stars.
22. Show Netflix Studio movies.
23. List all studios.
24. Display recent reviews.
25. Find users created this month.
26. Show all recommendations.
27. Find documentaries.
28. List animated movies.
29. Display movies by age rating.
30. Show watch history.

---

# Intermediate (50)

## JOIN Practice

Example:

```sql
SELECT
u.username,
m.title,
r.rating
FROM Users u
JOIN Ratings r
ON u.user_id = r.user_id
JOIN Movies m
ON r.movie_id = m.movie_id;
```

Practice:

* Movie + Genre
* Movie + Studio
* Movie + Actors
* Movie + Directors
* User + Ratings
* User + Reviews
* User + Watch History
* User + Watchlist
* User + Favorites
* Movie + Reviews
* Movie + Average Rating
* Complete movie details (movie, genres, actors, director, studio)

---

# GROUP BY Practice

* Movies by genre
* Movies by studio
* Ratings by movie
* Reviews by movie
* Movies by language
* Users by country (if added)
* Watch history by month
* Ratings by user
* Favorites by genre
* Average movie duration by genre

---

# HAVING Practice

Find:

* Movies with more than 1,000 ratings.
* Actors in more than 20 movies.
* Directors with more than 10 movies.
* Genres containing more than 500 movies.
* Users who watched more than 100 movies.

---

# Advanced (50)

## Subqueries

Find:

* Highest-rated movie.
* Lowest-rated movie.
* Movies above the average rating.
* Most watched movie.
* Most reviewed movie.
* User with the most reviews.
* User with the highest average rating.
* Movies never watched.
* Actors in the highest-rated movie.
* Director with the highest average movie rating.

---

# Window Functions

```sql
SELECT
movie_id,
AVG(rating) AS avg_rating,
RANK() OVER (ORDER BY AVG(rating) DESC) AS movie_rank
FROM Ratings
GROUP BY movie_id;
```

Practice:

* Rank movies by average rating.
* Rank users by movies watched.
* Rank actors by number of movies.
* Running total of monthly views.
* Monthly watch trends.
* Top 10 movies each year.
* Top genres by watch time.

---

# Transaction Practice

### Rate a Movie

```sql
START TRANSACTION;

INSERT INTO Ratings (
    user_id,
    movie_id,
    rating
)
VALUES (
    5,
    20,
    4.5
);

COMMIT;
```

### Add to Watchlist

```sql
START TRANSACTION;

INSERT INTO Watchlist (
    user_id,
    movie_id
)
VALUES (
    5,
    18
);

COMMIT;
```

---

# Stored Procedure Challenges

Create procedures to:

* Register a user
* Add a movie
* Rate a movie
* Write a review
* Add to watchlist
* Add to favorites
* Record watch history
* Generate movie recommendations
* Search movies by genre
* Display a user's viewing history

---

# Trigger Challenges

Create triggers to:

* Prevent duplicate ratings by the same user for the same movie.
* Update a movie's average rating after a new rating.
* Log deleted reviews.
* Automatically record watch history after a movie is completed.
* Generate recommendations based on watched genres.
* Notify users when a favorite movie receives new content (e.g., sequel or bonus material).
* Audit movie information changes.

---

# Real-World Analytics & Reports

Write SQL queries to generate:

1. Top 10 highest-rated movies.
2. Top 10 most-watched movies.
3. Most popular genres.
4. Average rating by genre.
5. Top actors by number of movies.
6. Top directors by average rating.
7. Monthly active users.
8. Monthly watch hours.
9. User retention (users active over multiple months).
10. Most-reviewed movies.
11. Movies with the highest completion rates.
12. Average watch duration by genre.
13. Most-added movies to watchlists.
14. Favorite movies by country.
15. Studio performance by average ratings.
16. Trending movies this week.
17. Personalized recommendation feed.
18. User engagement dashboard.
19. Platform growth dashboard.
20. Executive dashboard showing movies, users, ratings, reviews, watch hours, subscriptions, and engagement.

---

# Production-Level Extensions

To make this system closer to Netflix, Disney+, or Prime Video, add:

* `TVSeries`
* `Seasons`
* `Episodes`
* `EpisodeWatchHistory`
* `StreamingQuality`
* `PlaybackSessions`
* `ContinueWatching`
* `Downloads`
* `Languages`
* `Subtitles`
* `AudioTracks`
* `Awards`
* `MovieCollections`
* `Trailers`
* `Advertisements`
* `SubscriptionPlans`
* `UserDevices`
* `ParentalControls`
* `ContentLicenses`
* `AuditLogs`

This schema provides realistic practice for nearly every SQL concept—from schema design and joins to analytics, window functions, transactions, triggers, and reporting—while modeling the core functionality of a modern streaming platform.
