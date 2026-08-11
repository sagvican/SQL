A **Social Media Database** is one of the best SQL projects because it combines **many-to-many relationships, self-referencing tables, messaging, likes, comments, notifications, hashtags, and analytics**—similar to platforms like Facebook, Instagram, X (Twitter), LinkedIn, and Reddit.

---

# Social Media Database (Production-Level)

## Database

```sql
CREATE DATABASE SocialMediaDB;
USE SocialMediaDB;
```

---

# Entity Relationship Diagram (ERD)

```text
Users
 │
 ├──────────────┐
 │              │
Profiles      Posts
 │              │
 │         ┌────┴─────────────┐
 │         │                  │
 │      Comments           Likes
 │         │
 │         └────Replies
 │
 ├────────Followers──────────┐
 │                           │
 │                        Messages
 │                           │
 │                      Conversations
 │
 ├────────Notifications
 │
 ├────────SavedPosts
 │
 ├────────Bookmarks
 │
 ├────────UserRoles
 │
 └────────Reports

Posts
 │
 ├────Media
 ├────Hashtags
 ├────Mentions
 ├────Locations
 └────Shares
```

---

# 1. Users

```sql
CREATE TABLE Users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('Active','Suspended','Deleted') DEFAULT 'Active'
);
```

---

# 2. User Profiles

```sql
CREATE TABLE UserProfiles (
    profile_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT UNIQUE,
    full_name VARCHAR(100),
    bio TEXT,
    profile_picture VARCHAR(255),
    cover_photo VARCHAR(255),
    date_of_birth DATE,
    gender VARCHAR(20),
    website VARCHAR(255),
    location VARCHAR(100),

    FOREIGN KEY(user_id)
    REFERENCES Users(user_id)
);
```

---

# 3. Posts

```sql
CREATE TABLE Posts (
    post_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    content TEXT,
    visibility ENUM('Public','Friends','Private'),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(user_id)
    REFERENCES Users(user_id)
);
```

---

# 4. Post Media

```sql
CREATE TABLE PostMedia (
    media_id INT PRIMARY KEY AUTO_INCREMENT,
    post_id INT,
    media_type ENUM('Image','Video'),
    media_url VARCHAR(255),

    FOREIGN KEY(post_id)
    REFERENCES Posts(post_id)
);
```

---

# 5. Comments

```sql
CREATE TABLE Comments (
    comment_id INT PRIMARY KEY AUTO_INCREMENT,
    post_id INT,
    user_id INT,
    parent_comment_id INT NULL,
    comment TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(post_id)
    REFERENCES Posts(post_id),

    FOREIGN KEY(user_id)
    REFERENCES Users(user_id),

    FOREIGN KEY(parent_comment_id)
    REFERENCES Comments(comment_id)
);
```

---

# 6. Likes

```sql
CREATE TABLE Likes (
    like_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    post_id INT,

    FOREIGN KEY(user_id)
    REFERENCES Users(user_id),

    FOREIGN KEY(post_id)
    REFERENCES Posts(post_id)
);
```

---

# 7. Followers

(Self-referencing many-to-many)

```sql
CREATE TABLE Followers (
    follower_id INT,
    following_id INT,
    followed_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY(follower_id,following_id),

    FOREIGN KEY(follower_id)
    REFERENCES Users(user_id),

    FOREIGN KEY(following_id)
    REFERENCES Users(user_id)
);
```

---

# 8. Conversations

```sql
CREATE TABLE Conversations (
    conversation_id INT PRIMARY KEY AUTO_INCREMENT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

# 9. Conversation Members

```sql
CREATE TABLE ConversationMembers (
    conversation_id INT,
    user_id INT,

    PRIMARY KEY(conversation_id,user_id),

    FOREIGN KEY(conversation_id)
    REFERENCES Conversations(conversation_id),

    FOREIGN KEY(user_id)
    REFERENCES Users(user_id)
);
```

---

# 10. Messages

```sql
CREATE TABLE Messages (
    message_id INT PRIMARY KEY AUTO_INCREMENT,
    conversation_id INT,
    sender_id INT,
    message TEXT,
    sent_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(conversation_id)
    REFERENCES Conversations(conversation_id),

    FOREIGN KEY(sender_id)
    REFERENCES Users(user_id)
);
```

---

# 11. Notifications

```sql
CREATE TABLE Notifications (
    notification_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    notification TEXT,
    is_read BOOLEAN DEFAULT FALSE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(user_id)
    REFERENCES Users(user_id)
);
```

---

# 12. Hashtags

```sql
CREATE TABLE Hashtags (
    hashtag_id INT PRIMARY KEY AUTO_INCREMENT,
    hashtag VARCHAR(100) UNIQUE
);
```

---

# 13. Post Hashtags

```sql
CREATE TABLE PostHashtags (
    post_id INT,
    hashtag_id INT,

    PRIMARY KEY(post_id,hashtag_id),

    FOREIGN KEY(post_id)
    REFERENCES Posts(post_id),

    FOREIGN KEY(hashtag_id)
    REFERENCES Hashtags(hashtag_id)
);
```

---

# 14. Saved Posts

```sql
CREATE TABLE SavedPosts (
    user_id INT,
    post_id INT,

    PRIMARY KEY(user_id,post_id),

    FOREIGN KEY(user_id)
    REFERENCES Users(user_id),

    FOREIGN KEY(post_id)
    REFERENCES Posts(post_id)
);
```

---

# 15. Reports

```sql
CREATE TABLE Reports (
    report_id INT PRIMARY KEY AUTO_INCREMENT,
    reporter_id INT,
    post_id INT,
    reason VARCHAR(255),
    reported_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(reporter_id)
    REFERENCES Users(user_id),

    FOREIGN KEY(post_id)
    REFERENCES Posts(post_id)
);
```

---

# SQL Practice Questions

## Beginner (30)

1. Show all users.
2. Show all active users.
3. Display all posts.
4. Find public posts.
5. Find private posts.
6. Show all comments.
7. Display all likes.
8. Find users registered this month.
9. Count users.
10. Count posts.
11. Count comments.
12. Count likes.
13. Count followers.
14. Display usernames alphabetically.
15. Find users with no profile.
16. Show posts created today.
17. Display notifications.
18. Show unread notifications.
19. List hashtags.
20. Show saved posts.
21. Display messages.
22. Count conversations.
23. Find suspended users.
24. Find users without posts.
25. Display all media.
26. Count videos.
27. Count images.
28. Show all reports.
29. Display all conversation members.
30. Show users with verified email (add column if needed).

---

# Intermediate (50)

### JOIN Practice

Example:

```sql
SELECT
u.username,
p.content
FROM Users u
JOIN Posts p
ON u.user_id = p.user_id;
```

Practice:

* User + Profile
* User + Posts
* User + Comments
* User + Likes
* User + Followers
* User + Notifications
* User + Messages
* Post + Media
* Post + Comments
* Post + Likes
* Post + Hashtags
* Conversation + Members
* Conversation + Messages
* User + Saved Posts
* Complete post feed with author, likes, comments, and hashtags

---

# GROUP BY Practice

* Posts per user
* Followers per user
* Likes per post
* Comments per post
* Messages per conversation
* Users by location
* Notifications by day
* Posts by visibility
* Hashtag usage count
* Media count by type

---

# HAVING Practice

Find:

* Users with more than 100 posts.
* Posts with more than 500 likes.
* Users following more than 1000 accounts.
* Hashtags used in more than 500 posts.
* Conversations with more than 10 participants.

---

# Advanced (50)

### Subqueries

Find:

* User with the most followers.
* User with the most posts.
* Most liked post.
* Most commented post.
* Users with no followers.
* Users following nobody.
* Posts with no likes.
* Posts with no comments.
* Most active conversation.
* User who sent the most messages.

---

# Window Functions

```sql
SELECT
user_id,
COUNT(*) AS total_posts,
RANK() OVER (ORDER BY COUNT(*) DESC) AS post_rank
FROM Posts
GROUP BY user_id;
```

Practice:

* Rank users by followers.
* Rank users by likes received.
* Rank trending hashtags.
* Running total of new users by day.
* Daily post growth.
* Monthly active users.
* Top 10 creators each month.

---

# Transaction Practice

### Like a Post

```sql
START TRANSACTION;

INSERT INTO Likes (user_id, post_id)
VALUES (5, 100);

COMMIT;
```

### Follow a User

```sql
START TRANSACTION;

INSERT INTO Followers (follower_id, following_id)
VALUES (5, 10);

COMMIT;
```

---

# Stored Procedure Challenges

Create procedures to:

* Register a user
* Update profile
* Create a post
* Like a post
* Comment on a post
* Follow a user
* Send a message
* Save a post
* Report a post
* Delete an account

---

# Trigger Challenges

Create triggers to:

* Create a notification when someone likes a post.
* Notify a user when they receive a comment.
* Notify a user when they gain a new follower.
* Prevent users from following themselves.
* Automatically update a post's `updated_at` timestamp.
* Log deleted posts to an audit table.
* Prevent duplicate likes on the same post by the same user.

---

# Real-World Analytics & Reports

Write SQL queries for:

1. Top 10 most-followed users.
2. Top 10 most-liked posts.
3. Most active users this month.
4. Trending hashtags.
5. Daily new user registrations.
6. Average likes per post.
7. Average comments per post.
8. User engagement rate (likes + comments + shares).
9. Most shared posts.
10. Posts with the highest engagement.
11. Users with no activity in the last 30 days.
12. Fastest-growing creators by follower count.
13. Most active conversations.
14. Daily message volume.
15. Top locations by user count.
16. Accounts reported multiple times.
17. Accounts with the highest follower-to-following ratio.
18. Average response time to comments.
19. Monthly platform growth dashboard.
20. Overall dashboard showing users, posts, comments, likes, messages, and engagement metrics.

---

# Production-Level Extensions

To model a modern social media platform even more realistically, consider adding:

* `Stories`
* `StoryViews`
* `Reels` / `ShortVideos`
* `PostShares`
* `Bookmarks`
* `UserBlocks`
* `MutedUsers`
* `FriendRequests`
* `Communities` / `Groups`
* `Events`
* `LiveStreams`
* `Polls`
* `Mentions`
* `SearchHistory`
* `LoginHistory`
* `Devices`
* `Sessions`
* `PushNotifications`
* `ContentModeration`
* `Advertisements`
* `AuditLogs`

This design is rich enough to practice nearly every major SQL concept—from basic CRUD operations and joins to recursive relationships, transactions, triggers, reporting, and performance optimization—using a realistic social media platform.
