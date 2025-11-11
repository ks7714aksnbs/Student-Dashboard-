## Student Dashboard

A modern Student Dashboard with an Admin panel. The backend is built with Spring Boot and MongoDB; the frontend is a React single-page app. Admins can manage student profiles and portfolios; students can log in to view their details.

### Features
- Admin manages students: create, update, delete
- Student portfolio fields: marks, attendance, courses
- Authentication with email/password (simple demo auth)
- Dark/light theme with a delightful UI
- CORS-enabled API for local development

### Tech Stack
- Backend: Spring Boot, Spring Data MongoDB, Java 17+, Maven
- Frontend: React, Vite/CRA (JS), Tailwind-like styles (utility classes)
- Database: MongoDB

---

## Project Structure

```text
student-dashboard/               # Spring Boot backend
  ├─ src/main/java/com/dashboard
  │   ├─ controller/             # REST controllers
  │   ├─ dto/                    # Login/Register DTOs
  │   ├─ model/                  # MongoDB documents (User, Student, etc.)
  │   ├─ repository/             # Spring Data repositories
  │   └─ service/                # Business logic (Auth, Student, Todo)
  ├─ src/main/resources/
  │   └─ application.properties  # Backend configuration (Mongo URI, CORS)
  └─ pom.xml

student-dashboard-frontend/      # React frontend
  ├─ src/                        # React components, app logic
  ├─ public/
  ├─ package.json
  └─ (package-lock.json / yarn.lock)
```

---

## Prerequisites
- Java 17+
- Maven 3.8+
- Node.js 18+ and npm (or Yarn)
- MongoDB running locally or a MongoDB Atlas cluster

---

## Backend Setup (Spring Boot)

1) Configure environment

Create `student-dashboard/src/main/resources/application.properties`:

```properties
spring.application.name=student-dashboard

# MongoDB
spring.data.mongodb.uri=mongodb://localhost:27017/student_dashboard

# CORS (origin used by the frontend dev server)
app.cors.allowedOrigin=http://localhost:3000
```

If you use MongoDB Atlas, set `spring.data.mongodb.uri` to your connection string.

2) Install and run

```bash
cd student-dashboard
mvn clean install
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`.

---

## Frontend Setup (React)

1) Install dependencies

```bash
cd student-dashboard-frontend
npm install
```

2) Configure API base URL (if applicable)

If your frontend reads an environment variable for the API URL, create `.env` in `student-dashboard-frontend`:

```bash
VITE_API_BASE_URL=http://localhost:8080/api
# or for CRA:
# REACT_APP_API_BASE_URL=http://localhost:8080/api
```

3) Run the dev server

```bash
npm start   # or: npm run dev
```

The app will be served on `http://localhost:3000`.

---

## Authentication Notes
- Demo password check is plain-text for simplicity. In production, use BCrypt or Argon2, HTTPS, and proper session/JWT handling.
- Deleted students can no longer log in. The backend validates that a `STUDENT` user’s profile still exists before issuing a login response.

---

## API Overview
Base URL: `http://localhost:8080/api`

### Auth
- POST `/auth/login`
  - Body: `{ "email": "jane@uni.edu", "password": "pass" }`
  - 200: `{ "id", "name", "email", "role" }`
- POST `/auth/register`
  - Body: `{ "name", "email", "password", "rollNo", "department" }`
  - 200: `{ "id", "name", "email", "role" }`

### Students
- GET `/students`
  - Returns: `Student[]`
- GET `/students/{id}`
- PUT `/students/{id}`
  - Body: `Student` (supports updating portfolio fields)
- DELETE `/students/{id}`
  - Deletes the student profile and associated user to prevent future logins

Models (simplified):

```json
// User
{
  "id": "string",
  "name": "string",
  "email": "string",
  "password": "string",  // hash in production
  "role": "STUDENT" | "ADMIN"
}

// Student
{
  "id": "string",
  "name": "string",
  "email": "string",
  "rollNo": "string",
  "department": "string",
  "marks": { /* optional */ },
  "attendance": { /* optional */ },
  "courses": [ /* optional */ ]
}
```

---

## Running End-to-End (Dev)
1) Start MongoDB (local or cloud).
2) Start backend:
```bash
cd student-dashboard
mvn spring-boot:run
```
3) Start frontend:
```bash
cd student-dashboard-frontend
npm start  # or: npm run dev
```
4) Open `http://localhost:3000`

---

## Build and Production

Backend:
```bash
cd student-dashboard
mvn clean package
# Produces target/student-dashboard-*.jar
java -jar target/*-SNAPSHOT.jar
```

Frontend:
```bash
cd student-dashboard-frontend
npm run build
# Serve build/ with your preferred static server or reverse proxy
```

Deploying:
- Host the backend (JAR) on a server/VM/container. Set the MongoDB URI via environment/properties.
- Serve the frontend build via Nginx/Apache/Vercel/Netlify; point it to your backend API URL.

---

## Screenshots

Add your screenshots here (drag-and-drop into your GitHub README):

```
![Login](docs/screenshots/login.png)
![Student Dashboard](docs/screenshots/student-dashboard.png)
![Admin Dashboard](docs/screenshots/admin-dashboard.png)
```

---

## Development Tips
- Keep secrets out of Git. Use environment variables or externalized config.
- Enforce unique `users.email` at the database level for robustness.
- Consider soft-delete (`active` flag) if you need auditability instead of hard deletion.

---

## License
You can add a license of your choice (e.g., MIT). Create a `LICENSE` file in the repo root.

---

## Quick Start (Copy-Paste)

```bash
# Backend
cd student-dashboard
mvn spring-boot:run

# Frontend
cd ../student-dashboard-frontend
npm install
npm start
```


