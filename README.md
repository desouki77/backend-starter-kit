# Node.js Backend Starter Kit (Auth + REST API + MongoDB)

Every new backend project starts with the same grind: folder layout, MongoDB wiring, JWT auth, validation, error handling, and a first CRUD module. That work is important—but it is not unique. Developers lose hours before they write a single feature that matters.

**This starter gives you that foundation in minutes.** Clone it, configure your environment, and you are already building on a clean, consistent REST API with authentication, a generic resource module, and production-minded defaults—so you can focus on what makes your product different.

---

## ✨ Features

- **JWT authentication** — Register and login with secure password hashing  
- **Generic Item module** — Full CRUD you can repurpose for almost any domain  
- **Clean, scalable layout** — Controllers, models, routes, middleware, and config separated by concern  
- **Input validation** — Request validation with express-validator  
- **Global error handling** — Consistent JSON errors; safe messages in production  
- **Standard API responses** — Success payloads use `{ "success": true, "data": ... }`  
- **REST API ready to call** — Health check, auth, and items routes out of the box  
- **Environment-based configuration** — `.env` for port, MongoDB URI, and JWT settings  
- **Developer extras** — Seed script, smoke tests, and a Postman collection  

---

## 🛠️ Tech stack

| Layer | Technology |
|--------|------------|
| Runtime | **Node.js** |
| HTTP | **Express** (v5) |
| Database | **MongoDB** with **Mongoose** |
| Auth | **JWT** (`jsonwebtoken`) |
| Passwords | **bcrypt**-compatible hashing via **bcryptjs** |
| Validation | **express-validator** |

Also included: **Helmet**, **CORS**, **Morgan**, and **dotenv** for security headers, cross-origin requests, logging, and configuration.

---

## 📁 Project structure

```
src/
├── server.js          # Entry: connect DB, start HTTP server
├── app.js             # Express app, middleware, routes, 404, error handler
├── config/            # Environment + MongoDB connection
├── controllers/       # Request handlers (auth, items)
├── models/            # Mongoose schemas (User, Item)
├── routes/            # Route definitions mounted under /api
├── middleware/        # JWT guard, validation, global error handler
└── utils/             # AppError, shared response helpers
scripts/
└── smoke-endpoints.js   # Automated endpoint checks (npm run test:endpoints)
```

**Mental model:** Routes define URLs and middleware chains; controllers implement behavior; models own persistence; middleware handles cross-cutting concerns (auth, errors, validation).

---

## 🚀 Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Copy the example file and edit values for your machine:

```bash
cp .env.example .env
```

At minimum, set **`MONGODB_URI`** (local MongoDB or [Atlas](https://www.mongodb.com/cloud/atlas)) and a strong **`JWT_SECRET`** in production.

### 3. (Optional) Seed sample data

Clears users and items in the database, then inserts demo accounts and items (**development only**):

```bash
npm run seed
```

Demo logins: `admin@example.com` / `demo@example.com` — password **`password123`**.

### 4. Run the API

**Development** (auto-restart on file changes):

```bash
npm run dev
```

**Production-style:**

```bash
npm start
```

The server listens on **`PORT`** from `.env` (default **5000**). Verify with:

```bash
curl http://localhost:5000/health
```

### 5. (Optional) Verify all endpoints

Requires MongoDB running:

```bash
npm run test:endpoints
```

Import **`postman_collection.json`** into Postman for interactive testing.

---

## 📡 API endpoints

Base URL: `http://localhost:<PORT>` (default port `5000`). API routes are under **`/api`**.

### Auth

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `POST` | `/api/auth/register` | No | Create account; returns token + user in `data` |
| `POST` | `/api/auth/login` | No | Sign in; returns token + user in `data` |

### Items

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/items` | No | List all items (`data.items`, `data.count`) |
| `POST` | `/api/items` | **JWT** | Create item (name required; price & description optional) |
| `PUT` | `/api/items/:id` | **JWT** | Partial update (send at least one field) |
| `DELETE` | `/api/items/:id` | **JWT** | Delete item |

### Utility

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/health` | Liveness check |

---

## 🔐 Authentication

1. Call **`POST /api/auth/register`** or **`POST /api/auth/login`**.  
2. Read the JWT from the response: **`response.data.token`**.  
3. For protected routes, send:

```http
Authorization: Bearer <your_jwt_here>
```

If the token is missing, invalid, or expired, the API responds with **`401`** and a JSON body shaped like `{ "success": false, "message": "..." }`.

---

## 👥 Who this is for

- **Freelancers** shipping MVPs without reinventing auth and CRUD every time  
- **Developers** starting greenfield apps who want a sane default structure  
- **Teams** that need **rapid prototyping** with something they can grow into a real codebase  

---

## 💡 Why this project

- **Saves hours of setup** — Auth, DB connection, validation, and error handling are already wired  
- **Production-minded structure** — Consistent responses, operational errors, and safer error messages when `NODE_ENV=production`  
- **Easy to extend** — Add models, controllers, and routes following the same pattern; rename or specialize **Item** for your domain  

---

## 🧩 Beyond the template

This is a **generic backend starter**. The **Item** model is intentionally flexible—use it as a product catalog, inventory line, task, or any named entity, then extend schemas and routes as your domain grows. The same kit can support e-commerce, inventory systems, internal tools, or entirely custom products—you bring the business logic; the skeleton is already here.

---

**Ready to build?** Run `npm install`, copy `.env.example` to `.env`, start MongoDB, then `npm run dev`. You are one JWT away from a working API. ⚡
