# Week 3 Day 2 Assignment: Async JavaScript

This project demonstrates JavaScript asynchronous programming patterns:

- Callback functions
- Promise-based functions
- Async/await
- `Promise.all()`
- `Promise.race()`
- `Promise.allSettled()`
- Retry logic with exponential backoff
- Bonus rate limiter

## Files

```text
week-3-day-2-assignment/
├── callbacks-to-async.js
├── race.js
├── retry.js
└── README.md
```

## How to Run

Make sure Node.js is installed.

Run each file separately:

```bash
node callbacks-to-async.js
node race.js
node retry.js
```

The `race.js` and `retry.js` files need an internet connection because they use the JSONPlaceholder API.

## Task 1: Callback to Promise to Async/Await

File:

```text
callbacks-to-async.js
```

This file includes:

- `readFile()`
- `getUser()`
- `saveToDb()`

Each function is tested as:

1. Callback version
2. Promise version
3. Async/await version
4. Error case

## Task 2: API Race

File:

```text
race.js
```

This file:

- Fetches a post, user, and todo at the same time with `Promise.all()`
- Measures total time
- Uses `Promise.race()` to find the fastest API
- Uses `Promise.allSettled()` to show fulfilled and rejected results
- Displays individual timings

## Task 3: Fetch with Retry and Exponential Backoff

File:

```text
retry.js
```

This file:

- Fetches a valid URL successfully
- Retries an invalid URL
- Uses exponential backoff wait times
- Throws a clear final error after all attempts fail

## Bonus Challenge

The `retry.js` file also includes `rateLimitedFetch(urls, maxConcurrent)`.

It fetches URLs while limiting how many requests run at the same time.

## Sample Output

### callbacks-to-async.js

```text
=== readFile ===
Callback: Contents of data.txt
Promise: Contents of data.txt
Async/Await: Contents of data.txt
Error handling: File not found

=== getUser ===
Callback: { id: 1, name: 'Amina', email: 'amina@example.com' }
Promise: { id: 1, name: 'Amina', email: 'amina@example.com' }
Async/Await: { id: 1, name: 'Amina', email: 'amina@example.com' }
Error handling: Invalid user ID
```

### race.js

```text
=== Promise.all Results ===
Post: { userId: 1, id: 1, title: '...', body: '...' }
User: { id: 1, name: 'Leanne Graham', ... }
Todo: { userId: 1, id: 1, title: '...', completed: false }
All completed in: 245ms

=== Promise.race Winner ===
Fastest API: todos (132ms)

=== Individual Timings ===
posts: 210ms
users: 245ms
todos: 132ms
```

### retry.js

```text
Fetching https://jsonplaceholder.typicode.com/posts/1...
Attempt 1 of 3: Success!
Data: { userId: 1, id: 1, title: '...', body: '...' }

Fetching https://jsonplaceholder.typicode.com/nonexistent...
Attempt 1 of 3 failed. Retrying in 1000ms...
Attempt 2 of 3 failed. Retrying in 2000ms...
Attempt 3 of 3 failed.
Error: Failed after 3 attempts in 3000ms: HTTP 404
```

## Repository Name

```text
week-3-day-2-assignment
```
