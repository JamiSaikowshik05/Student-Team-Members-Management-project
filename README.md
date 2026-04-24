# 🎓 Student Team Members Management Application

> Full Stack Web Application — SRM Institute of Science and Technology  
> Course: 21CSS301T – Full Stack Development (CLAT-2 Group Task)

---

## 📌 Project Description

A full-stack web application to manage student team members. It allows users to:

- Add new team members with profile photos
- View all registered team members in a card layout
- View complete details of any individual member
- Input validation: **Name** accepts only letters/spaces; **Register Number** accepts alphanumeric characters only

---

## 🛠️ Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React.js, React Router v6, Axios  |
| Backend   | Node.js, Express.js               |
| Database  | MongoDB (via Mongoose)            |
| File Upload | Multer                          |
| Editor    | Visual Studio Code                |
| DB GUI    | MongoDB Compass                   |

---

## 📁 Project Structure

```
student-team-app/
├── backend/
│   ├── middleware/
│   │   └── upload.js          # Multer config for image uploads
│   ├── models/
│   │   └── Member.js          # Mongoose schema
│   ├── routes/
│   │   └── memberRoutes.js    # API routes
│   ├── uploads/               # Saved profile images
│   ├── .env                   # Environment variables
│   ├── package.json
│   └── server.js              # Express app entry point
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   └── Navbar.js
│       ├── pages/
│       │   ├── HomePage.js
│       │   ├── AddMemberPage.js
│       │   ├── ViewMembersPage.js
│       │   └── MemberDetailsPage.js
│       ├── api.js             # Axios API calls
│       ├── App.js             # Routes setup
│       ├── index.css          # Global styles
│       └── index.js
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v16+)
- [MongoDB](https://www.mongodb.com/try/download/community) running locally
- [MongoDB Compass](https://www.mongodb.com/products/compass) (optional GUI)
- [VS Code](https://code.visualstudio.com/)

---

### 1. Clone the Repository

```bash
git clone https://github.com/<your-team-name>/<repo-name>.git
cd student-team-app
```

---

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/studentteamdb
```

Start the backend server:

```bash
npm run dev
# or
node server.js
```

Backend will run at: **http://localhost:5000**

---

### 3. Setup Frontend

```bash
cd ../frontend
npm install
npm start
```

Frontend will run at: **http://localhost:3000**

---

## 🔌 API Endpoints

| Method | Endpoint             | Description                        |
|--------|----------------------|------------------------------------|
| GET    | `/api/members`       | Retrieve all team members          |
| GET    | `/api/members/:id`   | Retrieve a single member by ID     |
| POST   | `/api/members`       | Add a new member (multipart/form)  |
| DELETE | `/api/members/:id`   | Delete a member by ID              |

### Test in Browser (GET requests)

```
http://localhost:5000/api/members
http://localhost:5000/api/members/<member_id>
```

### POST /api/members — Form Fields

| Field          | Type   | Required | Validation                          |
|----------------|--------|----------|-------------------------------------|
| name           | String | ✅       | Letters and spaces only             |
| registerNumber | String | ✅       | Alphanumeric only (letters+numbers) |
| role           | String | ✅       | Any string                          |
| email          | String | ✅       | Valid email format                  |
| phone          | String | ❌       | 10 digits                           |
| department     | String | ❌       | Any string                          |
| image          | File   | ❌       | JPEG/PNG/WEBP, max 5MB              |

---

## 📋 Validation Rules

- **Name**: Must contain only alphabetical characters and spaces. Numbers or special characters are rejected.
- **Register Number**: Must be alphanumeric — a combination of letters (A–Z, a–z) and digits (0–9) only. No spaces or symbols allowed.

---

## 🚀 How to Run the App

1. Start MongoDB locally (or via MongoDB Compass)
2. In one terminal: `cd backend && npm run dev`
3. In another terminal: `cd frontend && npm start`
4. Open **http://localhost:3000** in your browser

---

## 👥 Team Name

> *(Replace with your actual team name)*

---

## 📄 License

This project was created for academic purposes at SRM Institute of Science and Technology.
