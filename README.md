# 🩸 BloodLink — Blood Donor Connector

> An emergency coordination platform that connects blood donors with patients and hospitals using real-time compatibility matching, availability management, and location-based discovery.

---

## 📌 Features

### 🔐 Authentication & Roles
- **Dual Authentication**: Support for JWT-based local authentication and **Firebase Google OAuth** (`signInWithPopup`).
- **Role-Based Access Control (RBAC)**: Custom permissions for `donor`, `patient`, `hospital`, and `admin` users.

### 🩸 Medical Eligibility & Compatibility Engine
- **Compatibility Matrix**: Supports all 8 ABO/Rh blood groups (`A+`, `A-`, `B+`, `B-`, `AB+`, `AB-`, `O+`, `O-`). Correctly maps universal donors (`O-`) and universal recipients (`AB+`).
- **Automated Eligibility Engine**: Validates donor age (18–65 years) and enforces the 90-day minimum interval between donations.

### 🔍 Discovery & Emergency Matching
- **Location-Based Search**: Filters donors by blood group, city, and pincode.
- **Emergency Broadcasts**: Patients and hospitals can broadcast critical requests with urgency levels (`Critical`, `Moderate`) and unit requirements.
- **Auto-Matching Notifications**: System automatically identifies compatible, eligible nearby donors and dispatches in-app notifications.

### 🗺️ Interactive Dashboard & Mapping
- **Interactive Leaflet Map**: Visualizes donor locations across cities with custom status markers.
- **Live Availability Toggle**: Donors can switch their status between `Available to Donate` and `Unavailable` in real-time.
- **Admin Verification Panel**: Administrators can verify registered donors and manage system requests.

### 💾 Zero-Config Dual Database Architecture
- **Dual DB Mode**: Operates on **MongoDB (via Mongoose)** when configured, or automatically falls back to an in-memory / local **JSON file storage engine** for zero-setup local demonstrations.

---

## 🛠️ Tech Stack

- **Frontend**: React.js, Vite, Tailwind CSS, Lucide Icons, Leaflet.js (`react-leaflet`), Axios, React Router DOM v6
- **Backend**: Node.js, Express.js, JWT (`jsonwebtoken`), Bcryptjs, UUID, Mongoose
- **Authentication**: Firebase Authentication (Google OAuth SDK) + Native JWT
- **Database**: MongoDB / Local JSON File DB Adapter

---

## 📁 Project Structure

```
blood-donor-connector/
├── backend/
│   ├── config/
│   │   └── db.js               # Dual MongoDB & JSON Fallback Adapter
│   ├── controllers/
│   │   ├── authController.js   # Login, Register, Google OAuth, Profile
│   │   ├── donorController.js  # Donor CRUD, Search, Availability Toggle
│   │   ├── requestController.js# Request Creation, Matching Engine
│   │   └── notificationController.js # Notification Management
│   ├── middleware/
│   │   └── auth.js             # JWT Verification & Role Authorization
│   ├── models/
│   │   ├── User.js             # User Schema
│   │   ├── Donor.js            # Donor Profile Schema
│   │   ├── Request.js          # Emergency Blood Request Schema
│   │   └── Notification.js     # Notification Schema
│   ├── utils/
│   │   ├── compatibility.js    # Blood Group Compatibility Matrix
│   │   └── eligibility.js      # 90-Day & Age Eligibility Rules
│   ├── routes/                 # Express API Routes
│   ├── server.js               # Express Server Entry Point
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── api/index.js        # Axios Client & Interceptors
    │   ├── components/         # Navbar, DonorCard, RequestCard, GoogleAuthButton
    │   ├── config/firebase.js  # Firebase Auth Configuration
    │   ├── context/AuthContext.jsx # Global Auth State & Profile Refreshes
    │   ├── pages/              # Home, Login, Register, Dashboard, MapView, AdminPanel
    │   ├── App.jsx             # React Router Setup
    │   └── index.css           # Tailwind Setup & Glassmorphism Utilities
    ├── package.json
    └── tailwind.config.js
```

---

## 🔌 API Endpoints Reference

### Authentication (`/api/auth`)
- `POST /api/auth/register` — Register a new account
- `POST /api/auth/login` — Authenticate with email & password
- `POST /api/auth/google` — Authenticate via Google OAuth / ID Token
- `POST /api/auth/firebase` — Authenticate via Firebase Google Sign-In
- `GET /api/auth/profile` — Fetch current user profile & linked donor status *(Protected)*

### Donor Management (`/api/donors`)
- `POST /api/donors` — Register as a donor *(Protected)*
- `PUT /api/donors` — Update donor profile *(Protected)*
- `PATCH /api/donors/availability` — Toggle donor availability status *(Protected)*
- `GET /api/donors/search?bloodGroup=O+&city=Mumbai` — Search compatible & eligible donors *(Protected)*
- `GET /api/donors/all` — Retrieve all donors *(Admin Only)*
- `GET /api/donors/:id` — Get single donor details *(Protected)*

### Emergency Requests (`/api/requests`)
- `POST /api/requests` — Create emergency blood request & auto-notify donors *(Protected)*
- `GET /api/requests` — List active emergency requests *(Protected)*
- `GET /api/requests/:id` — Get single request details *(Protected)*
- `PATCH /api/requests/:id/status` — Update request status *(Open / Fulfilled / Expired)* *(Protected)*
- `POST /api/requests/:id/respond` — Respond to blood request *(Donor Only)*

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+ recommended)
- npm or yarn

### 1. Clone & Setup Backend
```bash
cd backend
npm install
node server.js
```
> The backend server starts on **http://localhost:5000**.
> *Note: If `MONGODB_URI` is not set in `.env`, it automatically runs using the local JSON DB adapter.*

### 2. Setup Frontend
```bash
cd ../frontend
npm install
npm run dev
```
> The React dev server starts on **http://localhost:5173**.

---

## 📜 License
MIT License
