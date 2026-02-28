# Digital Time Capsule – Backend

## Project Overview

This backend provides APIs for the Digital Time Capsule application. It allows users to create capsules, store secret messages, and retrieve them when the unlock date arrives.

## Tech Stack

* Node.js
* Express.js
* Supabase
* REST API

## API Documentation

### Create Capsule

POST /capsules

Request Body:

```
{
"title": "My Capsule",
"unlock_date": "2026-03-01"
}
```

### Get Capsule

GET /capsules/:id

### Create Secret Message

POST /secret-message

## Database Schema

### Capsules Table

| Column      | Type |
| ----------- | ---- |
| id          | uuid |
| title       | text |
| unlock_date | date |

### Secret Messages Table

| Column     | Type |
| ---------- | ---- |
| id         | uuid |
| capsule_id | uuid |
| message    | text |

## Installation Steps

Clone repository

```
git clone https://github.com/yourusername/digital-time-capsule-backend
```

Install dependencies

```
npm install
```

Run server

```
node server.js
```

## Deployment Link

https://your-backend-link.onrender.com
