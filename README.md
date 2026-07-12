# 🚀 PrepForge

PrepForge is a modern, full-stack **MERN** (MongoDB, Express.js, React, Node.js) Data Structures and Algorithms (DSA) preparation tracker and code execution platform. Designed with a premium glassmorphism UI, it helps students and engineers track their coding journey, evaluate solutions, and maintain their daily problem-solving streaks.

---

## ✨ Features

- **Modern UI/UX:** Stunning glassmorphism design, animated background blobs, and micro-interactions powered by Tailwind CSS v4 and Framer Motion.
- **Integrated Code Editor:** Built-in Monaco Editor with syntax highlighting for JavaScript, Python, C++, and Java. Theme toggling (Light/Dark mode) included.
- **Code Execution & Evaluation:** Run JavaScript code directly in the browser! Evaluates your code against hidden test cases and automatically routes you to the next question upon success.
- **Progress Tracking:** Beautiful dashboards featuring SVG progress rings, daily streak counters, and difficulty-based statistics.
- **Secure Authentication:** Robust JWT-based authentication flow with password strength meters and encrypted credential storage.

---

## 🛠️ Tech Stack

**Frontend (Client):**
- React (Vite)
- Tailwind CSS v4 (Custom color palettes and glassmorphism utilities)
- Framer Motion (Page transitions, layout animations)
- Monaco Editor (Code editing)
- React Hot Toast (Notifications)
- React Router DOM (Routing)

**Backend (Server):**
- Node.js & Express.js
- MongoDB & Mongoose (Data modeling)
- JSON Web Tokens (JWT) & bcryptjs (Authentication)

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+ recommended)
- MongoDB (Local or MongoDB Atlas URI)

### 1. Clone the Repository
```bash
git clone https://github.com/sev1425/prepforge.git
cd prepforge
```

### 2. Backend Setup
```bash
cd server
npm install
```
Create a `.env` file in the `server` directory:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```
Seed the database with sample questions (optional):
```bash
npm run seed
```
Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
Open a new terminal and navigate to the client folder:
```bash
cd client
npm install
```
Create a `.env` file in the `client` directory:
```env
VITE_API_URL=http://localhost:5000/api
```
Start the frontend development server:
```bash
npm run dev
```

The app will be running at `http://localhost:5173`.

---

## 📂 Project Structure

\`\`\`
prepforge/
├── client/                 # Frontend React Application
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable UI components (Navbar, Editor)
│   │   ├── pages/          # Page components (Dashboard, SolvePage, etc.)
│   │   ├── services/       # Axios API configurations
│   │   ├── utils/          # Client-side evaluators and utilities
│   │   ├── App.jsx         # Main application routing
│   │   └── index.css       # Tailwind entry and design tokens
│   └── package.json
│
├── server/                 # Backend Node.js Application
│   ├── controllers/        # Route controllers and business logic
│   ├── middleware/         # Auth protection and error handling
│   ├── models/             # Mongoose schemas (User, Problem, Question)
│   ├── routes/             # Express API routes
│   ├── seeds/              # Database seed scripts
│   ├── server.js           # Express app entry point
│   └── package.json
└── README.md
\`\`\`

---

## 💡 Code Evaluation Note
Currently, the client-side code evaluator is optimized and supported for **JavaScript** to ensure secure, rapid sandbox execution within the browser without requiring heavy backend virtualization. You can still write and save notes for other languages!

---

**Happy Coding! 💻**
