# 📈 Stock Portfolio Tracker

A full-stack web application that helps users manage and monitor their stock investment portfolio. Users can securely register, log in, add stocks, track investment performance, calculate profit/loss, manage dividends, and export portfolio data.

---

## 🚀 Features

### 🔐 Authentication
- User Registration
- User Login
- Password Encryption using bcrypt
- JWT Authentication
- Protected API Routes
- Logout Functionality

### 📊 Portfolio Management
- Add New Stocks
- Edit Existing Stocks
- Delete Stocks
- Search Stocks
- Portfolio Summary
- Investment Tracking
- Current Value Calculation
- Profit/Loss Calculation

### 💰 Dividend Management
- Add Dividend Records
- View Dividend History
- Calculate Total Dividends

### 📁 Export
- Export Portfolio to CSV

### 🎨 User Interface
- Responsive Design
- Modern Dashboard
- Separate Login & Registration Pages
- Clean and User-Friendly Layout

---

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript (ES6)

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Authentication
- JWT (JSON Web Token)
- bcryptjs

---

## 📂 Project Structure

```
Stock-Portfolio-Tracker
│
├── backend
│   ├── middleware
│   │   └── auth.js
│   │
│   ├── models
│   │   ├── Stock.js
│   │   └── User.js
│   │
│   ├── routes
│   │   ├── auth.js
│   │   └── stocks.js
│   │
│   ├── .env
│   └── server.js
│
├── frontend
│   ├── css
│   │   ├── login.css
│   │   └── style.css
│   │
│   ├── js
│   │   ├── auth.js
│   │   └── script.js
│   │
│   ├── index.html
│   ├── login.html
│   └── register.html
│
├── package.json
├── package-lock.json
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/vrajs8391/stock-portfolio-tracker
```

---

### 2. Navigate to the Project

```bash
cd stock-portfolio-tracker
```

---

### 3. Install Dependencies

```bash
npm install
```

---

### 4. Create a `.env` file inside the `backend` folder

```env
PORT=3000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

---

### 5. Start the Server

```bash
node backend/server.js
```

or if using Nodemon

```bash
nodemon backend/server.js
```

---

### 6. Open the Application

```
http://localhost:3000
```

---

## 🌐 API Endpoints

### Authentication

| Method | Endpoint             | Description         |
| ------ | -------------------- | ------------------- |
| POST   | `/api/auth/register` | Register a new user |
| POST   | `/api/auth/login`    | Login user          |

### Stocks

| Method | Endpoint          | Description         |
| ------ | ----------------- | ------------------- |
| GET    | `/api/stocks`     | Get all user stocks |
| POST   | `/api/stocks`     | Add stock           |
| PUT    | `/api/stocks/:id` | Update stock        |
| DELETE | `/api/stocks/:id` | Delete stock        |

### Dividends

| Method | Endpoint                                    | Description          |
| ------ | ------------------------------------------- | -------------------- |
| GET    | `/api/stocks/:id/dividend`                  | Get dividend history |
| POST   | `/api/stocks/:id/dividend`                  | Add dividend         |
| DELETE | `/api/stocks/:stockId/dividend/:dividendId` | Delete dividend      |

---

## 🔑 Authentication Flow

### Register

A new user creates an account using:

- Username
- Password
- Confirm Password

Passwords are securely hashed before being stored in MongoDB.

---

### Login

Users log in using:

- Username
- Password

A JWT token is generated after successful authentication and stored in the browser's Local Storage.

---

## 📊 Dashboard Features

After logging in, users can:

- Add stocks
- Edit stock details
- Delete stocks
- Search investments
- View investment summary
- Calculate profit/loss
- Manage dividends
- Export portfolio data

---

## 🔒 Security Features

- Password Hashing with bcrypt
- JWT Authentication
- Protected API Endpoints
- Environment Variables for Sensitive Data
- MongoDB Validation

---

## 📦 Dependencies

- express
- mongoose
- bcryptjs
- jsonwebtoken
- dotenv
- cors

---

## 👨‍💻 Future Improvements

- Live Stock Price API Integration
- Portfolio Performance Charts
- Sector-wise Analysis
- Dark Mode
- Profile Management
- Password Reset
- Email Verification
- Watchlist
- Responsive Mobile Dashboard

---

## 📸 Screenshots

Add screenshots of:

- Login Page
- Registration Page
- Dashboard
- Add Stock Form
- Portfolio Summary
- Dividend Management

---

## 👤 Author

**Vraj Shah**

Stock Portfolio Tracker

Built using the MERN stack (MongoDB, Express.js, Node.js, and Vanilla JavaScript).

---

## 📄 License

This project is developed for educational and learning purposes.
If you found this project helpful, consider giving it a ⭐ on GitHub.