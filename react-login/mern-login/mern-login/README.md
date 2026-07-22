# MERN Login App — README

A simple MERN Stack (MongoDB, Express, React, Node.js) login application.
Two roles — **User** and **Admin** — each with their own login page and dashboard.
No JWT, no bcrypt, no sessions, no cookies, no Redux — just a direct username/password
check against MongoDB. Built for beginners to understand how the MERN pieces connect.

---

## 1. What This Project Does

```
Home Page
 ├── "User Login" button  -> /user-login  -> on success -> /user-dashboard  ("Welcome User!")
 └── "Admin Login" button -> /admin-login -> on success -> /admin-dashboard ("Welcome Admin!")
```

Login is verified by looking up the username + password directly in MongoDB.
If a matching document exists, login succeeds. If not, an error message is shown.

---

## 2. Folder Structure

```
mern-login/
│
├── server/                     # Backend (Node.js + Express + MongoDB)
│   ├── models/
│   │   ├── User.js             # Mongoose schema for "users" collection
│   │   └── Admin.js            # Mongoose schema for "admins" collection
│   ├── routes/
│   │   ├── userRoutes.js       # POST /api/user/login
│   │   └── adminRoutes.js      # POST /api/admin/login
│   ├── db.js                   # Connects to MongoDB
│   ├── server.js               # Main server entry point
│   ├── seed.js                 # Inserts sample users/admins into MongoDB
│   └── package.json
│
└── client/                     # Frontend (React - Create React App)
    ├── public/
    │   └── index.html          # Single HTML page React mounts into
    └── src/
        ├── pages/
        │   ├── Home.js             # Landing page with 2 buttons
        │   ├── UserLogin.js        # User login form
        │   ├── AdminLogin.js       # Admin login form
        │   ├── UserDashboard.js    # "Welcome User!" page
        │   └── AdminDashboard.js   # "Welcome Admin!" page
        ├── App.js               # Defines all routes (react-router-dom)
        ├── index.js             # React entry point, renders <App />
        ├── App.css              # All styling for the app
        └── api.js               # Axios instance (shared HTTP client)
```

---

## 3. How the Pieces Connect (Request Flow)

Here's exactly what happens when a **User** logs in — the Admin flow is identical,
just swap "user" for "admin":

```
1. User types username/password into UserLogin.js form
        │
        ▼
2. On submit, UserLogin.js calls:  api.post("/user/login", { name, password })
        │  (api.js has baseURL "http://localhost:5000/api")
        ▼
3. Express receives POST http://localhost:5000/api/user/login
   -> server.js routes it to userRoutes.js  (because of app.use("/api/user", userRoutes))
        │
        ▼
4. userRoutes.js runs:  User.findOne({ name, password })
   -> Mongoose searches the "users" collection in MongoDB
        │
        ▼
5a. Match found  -> respond { success: true, message: "Login Successful" }
5b. No match     -> respond { success: false, message: "Invalid Username or Password" }
        │
        ▼
6. Back in UserLogin.js:
   - success: true  -> navigate("/user-dashboard")
   - success: false -> setError(message) -> shown on screen
```

---

## 4. Backend Code Walkthrough

### `db.js`
Connects Mongoose to MongoDB at `mongodb://127.0.0.1:27017/mern-login-app`.
Kept in its own file so `server.js` stays clean and this logic is reusable.

### `models/User.js` and `models/Admin.js`
Each defines a **schema** — the shape of a document:
```js
{ name: String, password: String }
```
`mongoose.model("User", userSchema)` creates a model that automatically talks to
the **pluralized, lowercased** collection name: `User` model → `users` collection,
`Admin` model → `admins` collection.

### `routes/userRoutes.js` / `routes/adminRoutes.js`
Each file exports an Express `Router` with one route: `POST /login`.
The core logic is one line:
```js
const user = await User.findOne({ name, password });
```
This is the entire "authentication" system — a direct database lookup.
If `user` is found, login succeeds; otherwise it fails.

### `server.js`
The app's entry point. It:
1. Creates the Express app.
2. Applies `cors()` so the React app (port 3000) can call this server (port 5000).
3. Applies `express.json()` so `req.body` is readable (needed to get `name`/`password`).
4. Calls `connectDB()` to connect to MongoDB.
5. Mounts the routers: `/api/user/*` → `userRoutes.js`, `/api/admin/*` → `adminRoutes.js`.
6. Starts listening on port `5000`.

### `seed.js`
A one-off script (not part of the running server) that clears and re-inserts sample
data into MongoDB, so you have test accounts ready immediately. Run with `npm run seed`.

---

## 5. Frontend Code Walkthrough

### `api.js`
A single shared Axios instance:
```js
const api = axios.create({ baseURL: "http://localhost:5000/api" });
```
Every page imports this instead of repeating the full backend URL everywhere.

### `App.js`
Uses `react-router-dom` to map URLs to page components:
| Path | Component |
|---|---|
| `/` | `Home.js` |
| `/user-login` | `UserLogin.js` |
| `/admin-login` | `AdminLogin.js` |
| `/user-dashboard` | `UserDashboard.js` |
| `/admin-dashboard` | `AdminDashboard.js` |

### `pages/Home.js`
Two buttons. Each uses `useNavigate()` (a React Router hook) to change the URL
without a full page reload, e.g. `navigate("/user-login")`.

### `pages/UserLogin.js` and `pages/AdminLogin.js`
These are **controlled forms**:
- `useState` holds the current value of the `name` and `password` inputs.
- `onChange` on each `<input>` updates that state as the user types.
- `onSubmit` (on the `<form>`) calls `e.preventDefault()` (stop the page refresh),
  then calls the API, then either navigates on success or sets an error message
  which is conditionally rendered: `{error && <p>{error}</p>}`.

### `pages/UserDashboard.js` and `pages/AdminDashboard.js`
Simple static components that just render a welcome heading. No logic needed.

### `App.css`
Plain CSS only — flexbox to center everything on the page (`.page-container`),
a white card for the login form (`.login-box`), and basic button/input styling.
No animation, no external UI library.

---

## 6. Setup & Run

**Prerequisite:** MongoDB must be running locally (`mongod`).

```bash
# Backend
cd mern-login/server
npm install
npm run seed      # loads sample users/admins into MongoDB (run once)
npm start         # runs on http://localhost:5000

# Frontend (separate terminal)
cd mern-login/client
npm install
npm start         # runs on http://localhost:3000
```

Open `http://localhost:3000` in your browser.

---

## 7. Test Credentials

| Role  | Username | Password |
|-------|----------|----------|
| User  | user1    | 12345    |
| User  | john     | john123  |
| Admin | admin    | admin123 |

---

## 8. API Reference

**POST `/api/user/login`**
Request body: `{ "name": "user1", "password": "12345" }`

Success:
```json
{ "success": true, "message": "Login Successful" }
```
Failure:
```json
{ "success": false, "message": "Invalid Username or Password" }
```

**POST `/api/admin/login`** — same request/response shape, checks the `admins` collection.

---

## 9. Key MERN Concepts Illustrated Here

- **Mongoose Schema/Model**: turns a plain JS object shape into a MongoDB collection interface.
- **Express Router**: splits routes into separate files instead of one giant `server.js`.
- **CORS**: required whenever frontend and backend run on different ports/origins.
- **Axios instance with baseURL**: avoids repeating URLs across every API call.
- **React Router (`BrowserRouter`, `Routes`, `Route`, `useNavigate`)**: single-page
  navigation without full page reloads.
- **Controlled inputs (`useState` + `onChange`)**: the standard React pattern for forms.

---

## 10. Suggested Next Steps (Optional Learning Exercises)

- Add a "Logout" button that navigates back to `/`.
- Add password hashing with `bcrypt` (a real app should never store plain-text passwords).
- Add JWT-based authentication so dashboards can't be reached by typing the URL directly.
- Move the MongoDB URI into a `.env` file using the `dotenv` package.
- Add form validation messages (e.g. "Password too short") on the frontend.
