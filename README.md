# Project 3: Database Integration
**DecodeLabs Industrial Training Kit — Batch 2026**

A Student Management REST API demonstrating full CRUD operations backed by
MongoDB, built around the 4-pillar architecture from the training deck:

| Pillar | Concept | Where it lives |
|---|---|---|
| 1. The Blueprint | Schema & Design | `models/Student.js` |
| 2. The Bridge | Integration & Connection | `config/db.js` |
| 3. The Action | CRUD & RESTful HTTP | `controllers/`, `routes/` |
| 4. The Shield | Integrity & Security | Schema constraints + Mongoose's built-in query parameterization |

## 1. Tech Stack
- **Backend:** Node.js + Express
- **Database:** MongoDB (NoSQL)
- **ORM:** Mongoose

## 2. Folder Structure
```
project3-database-integration/
├── config/
│   └── db.js              # database connection
├── models/
│   └── Student.js         # schema definition
├── controllers/
│   └── studentController.js  # CRUD logic
├── routes/
│   └── studentRoutes.js   # REST endpoints
├── server.js               # entry point
├── package.json
└── .env                     # environment variables
```

## 3. Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```

2. Make sure MongoDB is running locally, OR sign up for a free
   [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster and
   paste its connection string into `.env` as `MONGO_URI`.

3. Start the server:
   ```bash
   npm run dev    # with nodemon (auto-restart)
   # or
   npm start
   ```

4. Server runs at `http://localhost:5000`

## 4. Database Schema (Student)

| Field | Type | Constraint |
|---|---|---|
| name | String | required, min 2 chars |
| email | String | required, **unique**, valid format |
| age | Number | required, between 16–100 |
| course | String | required, must be one of 5 allowed values |
| enrollmentStatus | String | enum: active / completed / dropped (default: active) |
| createdAt / updatedAt | Date | auto-generated |

## 5. API Endpoints (CRUD)

| Operation | Method | Endpoint | Body |
|---|---|---|---|
| Create | POST | `/api/students` | `{ name, email, age, course }` |
| Read all | GET | `/api/students` | — |
| Read one | GET | `/api/students/:id` | — |
| Update | PUT | `/api/students/:id` | any fields to update |
| Delete | DELETE | `/api/students/:id` | — |

## 6. Example Requests (using curl)

**Create a student:**
```bash
curl -X POST http://localhost:5000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Aarav Sharma","email":"aarav@example.com","age":21,"course":"Full Stack Development"}'
```

**Get all students:**
```bash
curl http://localhost:5000/api/students
```

**Get one student:**
```bash
curl http://localhost:5000/api/students/<id>
```

**Update a student:**
```bash
curl -X PUT http://localhost:5000/api/students/<id> \
  -H "Content-Type: application/json" \
  -d '{"enrollmentStatus":"completed"}'
```

**Delete a student:**
```bash
curl -X DELETE http://localhost:5000/api/students/<id>
```

## 7. Security Notes
- Mongoose builds queries internally rather than via raw string
  concatenation, so user input is never interpolated directly into a
  query — this is the same principle as parameterized SQL queries.
- Schema-level `required`, `unique`, `enum`, and `min`/`max` enforce
  data integrity at the database layer, not just in application code.

## 8. Suggested Extensions (optional, for going further)
- Add pagination to `GET /api/students`
- Add a second related collection (e.g. `Course`) with a foreign-key
  style reference to practice one-to-many relationships
- Add JWT-based authentication before moving to the next project
