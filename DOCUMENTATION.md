# Appointment Booking System - API Documentation

## 📋 Table of Contents
1. [Objective](#objective)
2. [Tools & Technologies](#tools--technologies)
3. [System Architecture](#system-architecture)
4. [Project Folder Structure](#project-folder-structure)
5. [Database Schema](#database-schema)
6. [API Endpoints](#api-endpoints)
7. [Authentication Method](#authentication-method)
8. [Setup & Installation](#setup--installation)
9. [Usage Examples](#usage-examples)
10. [Deployment Guide](#deployment-guide)
11. [Testing with Postman](#testing-with-postman)
12. [Challenges & Solutions](#challenges--solutions)
13. [Conclusion](#conclusion)

---

## 🎯 Objective

The Appointment Booking System is a RESTful API designed to allow users to:
- Register and authenticate with secure JWT-based authentication
- Create, read, update, and delete appointments
- Manage their appointment schedule with status tracking
- Filter and sort appointments by various criteria
- Ensure data security through role-based access control

**Key Goals:**
- Provide a scalable backend for appointment booking applications
- Implement secure authentication and authorization
- Maintain data integrity through validation
- Ensure smooth user experience with proper error handling

---

## 🛠️ Tools & Technologies

### Backend Framework
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework for building REST APIs
- **npm** - Package manager

### Database
- **MongoDB** - NoSQL database
- **Mongoose** - ODM (Object Document Mapper) for MongoDB

### Authentication & Security
- **JWT (JSON Web Tokens)** - For stateless authentication
- **bcryptjs** - For password hashing and encryption
- **Helmet** - For HTTP security headers

### Validation & Middleware
- **express-validator** - Input validation
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Environment variable management

### Development Tools
- **Nodemon** - Auto-restart server during development
- **Postman** - API testing tool

### Deployment
- **Render** - Cloud platform for deployment
- **MongoDB Atlas** - Cloud database (optional)

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    CLIENT (React/Web)                       │
│                                                              │
└────────────────────────────┬────────────────────────────────┘
                             │ HTTP/HTTPS
                             │ JSON
                             ▼
┌─────────────────────────────────────────────────────────────┐
│              EXPRESS SERVER (API Layer)                      │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Middleware: Logging, Auth, Validation, Error       │  │
│  ├──────────────────────────────────────────────────────┤  │
│  │  Routes: /api/auth, /api/appointments               │  │
│  ├──────────────────────────────────────────────────────┤  │
│  │  Controllers: Business Logic Implementation         │  │
│  └──────────────────────────────────────────────────────┘  │
└────────────────────────────┬────────────────────────────────┘
                             │ Mongoose ODM
                             │ MongoDB Driver
                             ▼
┌─────────────────────────────────────────────────────────────┐
│           DATABASE LAYER (MongoDB)                          │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Collections: Users, Appointments                   │  │
│  │  Schemas: User Model, Appointment Model             │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### Request-Response Flow
```
1. Client sends HTTP request with optional JWT token
2. Middleware processes request (logging, validation, authentication)
3. Router directs to appropriate controller
4. Controller performs business logic
5. Database operations via Mongoose models
6. Response sent back to client with status code & JSON data
```

---

## 📁 Project Folder Structure (MVC Pattern)

```
appointment-booking-api/
├── src/
│   ├── config/
│   │   └── database.js           # MongoDB connection configuration
│   │
│   ├── middleware/
│   │   ├── auth.js               # JWT verification & role checking
│   │   ├── logging.js            # Request logging middleware
│   │   ├── errorHandler.js       # Global error handling
│   │   └── validation.js         # Input validation rules
│   │
│   ├── models/
│   │   ├── User.js               # User schema & methods
│   │   └── Appointment.js        # Appointment schema & methods
│   │
│   ├── controllers/
│   │   ├── authController.js     # Authentication logic (register, login)
│   │   └── appointmentController.js  # CRUD operations for appointments
│   │
│   ├── routes/
│   │   ├── authRoutes.js         # Auth endpoints
│   │   └── appointmentRoutes.js  # Appointment endpoints
│   │
│   ├── utils/
│   │   └── (utility functions - for future use)
│   │
│   ├── app.js                    # Express app configuration
│   └── server.js                 # Server entry point
│
├── .env.example                  # Environment variables template
├── package.json                  # Dependencies & scripts
└── README.md                     # This documentation
```

---

## 📊 Database Schema

### User Schema

```javascript
{
  _id: ObjectId,
  name: String (required, min: 2, max: 50),
  email: String (required, unique, lowercase, valid email),
  phone: String (required, min: 10 digits),
  password: String (required, hashed with bcrypt),
  role: String (enum: ['user', 'admin'], default: 'user'),
  isActive: Boolean (default: true),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-updated)
}
```

**Sample Data:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "password": "$2a$10$...encrypted...",
  "role": "user",
  "isActive": true,
  "createdAt": "2024-06-01T10:00:00Z",
  "updatedAt": "2024-06-01T10:00:00Z"
}
```

### Appointment Schema

```javascript
{
  _id: ObjectId,
  userId: ObjectId (reference to User, required),
  title: String (required, min: 3, max: 100),
  description: String (optional, max: 500),
  appointmentDate: Date (required, must be future date),
  appointmentTime: String (required, format: HH:MM),
  duration: Number (required, min: 15, max: 480 minutes),
  location: String (required),
  status: String (enum: ['pending', 'confirmed', 'completed', 'cancelled'], default: 'pending'),
  notes: String (optional, max: 500),
  reminderSent: Boolean (default: false),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-updated)
}
```

**Sample Data:**
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "userId": "507f1f77bcf86cd799439011",
  "title": "Doctor Appointment",
  "description": "Regular checkup",
  "appointmentDate": "2024-06-15T00:00:00Z",
  "appointmentTime": "14:30",
  "duration": 30,
  "location": "City Hospital, Room 5",
  "status": "confirmed",
  "notes": "Bring medical reports",
  "reminderSent": false,
  "createdAt": "2024-06-01T10:00:00Z",
  "updatedAt": "2024-06-01T11:00:00Z"
}
```

---

## 📡 API Endpoints

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/profile` | Get user profile | Yes |
| PUT | `/api/auth/profile` | Update user profile | Yes |

### Appointment Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/appointments` | Get all appointments (filtered) | Yes |
| POST | `/api/appointments` | Create new appointment | Yes |
| GET | `/api/appointments/:id` | Get specific appointment | Yes |
| PUT | `/api/appointments/:id` | Update appointment | Yes |
| DELETE | `/api/appointments/:id` | Delete appointment | Yes |
| PATCH | `/api/appointments/:id/cancel` | Cancel appointment | Yes |

### System Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/` | Welcome message |

---

## 🔐 Authentication Method

### JWT (JSON Web Tokens) - Session-less Authentication

**How it works:**

1. **Registration:**
   - User provides name, email, phone, and password
   - Password is hashed using bcryptjs (10 salt rounds)
   - User is stored in database
   - JWT token is generated and returned

2. **Login:**
   - User provides email and password
   - System verifies password against stored hash
   - If valid, JWT token is generated with userId and role
   - Token contains: `{ userId, role, expiresIn: '24h' }`

3. **Token Usage:**
   - Client stores token (localStorage/sessionStorage)
   - Send token in request header: `Authorization: Bearer <token>`
   - Server verifies token using JWT_SECRET
   - If valid, user is authenticated; if invalid/expired, request is rejected

4. **Protected Routes:**
   - All appointment endpoints require valid JWT token
   - Middleware `verifyToken` checks token before processing request
   - Optional role-based access control for admin features

**Security Features:**
- Passwords hashed with bcryptjs (not stored in plain text)
- JWT tokens expire after 24 hours
- JWT_SECRET kept secure in environment variables
- CORS enabled for trusted domains only
- Helmet middleware adds security headers

---

## 🚀 Setup & Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or MongoDB Atlas)
- Postman (for testing)

### Step 1: Install Dependencies
```bash
cd appointment-booking-api
npm install
```

### Step 2: Configure Environment Variables
```bash
cp .env.example .env
```

Edit `.env` file:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/appointment_booking
JWT_SECRET=your_secure_secret_key_here
CLIENT_URL=http://localhost:3000
```

### Step 3: Start MongoDB
**Local MongoDB:**
```bash
mongod
```

**Or use MongoDB Atlas (Cloud):**
- Update `MONGODB_URI` in .env with connection string

### Step 4: Run the Server

**Development Mode (with auto-reload):**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

**Expected Output:**
```
╔════════════════════════════════════════════════╗
║   Appointment Booking API Server              ║
╠════════════════════════════════════════════════╣
║   🚀 Server is running on port 5000            ║
║   🌍 Environment: development                  ║
║   📍 URL: http://localhost:5000                ║
║   ✅ Database: MongoDB                         ║
╚════════════════════════════════════════════════╝
```

### Step 5: Verify Server
```bash
curl http://localhost:5000/api/health
```

---

## 💡 Usage Examples

### 1. Register User

**Request:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "password": "SecurePass123"
  }'
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "9876543210",
      "role": "user",
      "isActive": true,
      "createdAt": "2024-06-01T10:00:00Z",
      "updatedAt": "2024-06-01T10:00:00Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### 2. Login User

**Request:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123"
  }'
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "9876543210",
      "role": "user",
      "isActive": true
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### 3. Create Appointment

**Request:**
```bash
curl -X POST http://localhost:5000/api/appointments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -d '{
    "title": "Doctor Checkup",
    "description": "Regular health checkup",
    "appointmentDate": "2024-06-15T00:00:00Z",
    "appointmentTime": "14:30",
    "duration": 30,
    "location": "City Hospital",
    "notes": "Bring medical reports"
  }'
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Appointment created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "userId": "507f1f77bcf86cd799439011",
    "title": "Doctor Checkup",
    "description": "Regular health checkup",
    "appointmentDate": "2024-06-15T00:00:00Z",
    "appointmentTime": "14:30",
    "duration": 30,
    "location": "City Hospital",
    "status": "pending",
    "notes": "Bring medical reports",
    "reminderSent": false,
    "createdAt": "2024-06-01T10:00:00Z",
    "updatedAt": "2024-06-01T10:00:00Z"
  }
}
```

### 4. Get All Appointments

**Request:**
```bash
curl -X GET "http://localhost:5000/api/appointments?status=confirmed&sortBy=upcoming" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Appointments retrieved successfully",
  "count": 2,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "userId": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "John Doe",
        "email": "john@example.com",
        "phone": "9876543210"
      },
      "title": "Doctor Checkup",
      "appointmentDate": "2024-06-15T00:00:00Z",
      "appointmentTime": "14:30",
      "status": "confirmed",
      "location": "City Hospital"
    }
  ]
}
```

### 5. Update Appointment

**Request:**
```bash
curl -X PUT http://localhost:5000/api/appointments/507f1f77bcf86cd799439012 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -d '{
    "status": "confirmed",
    "notes": "Updated notes"
  }'
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Appointment updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "status": "confirmed",
    "notes": "Updated notes",
    "updatedAt": "2024-06-01T11:30:00Z"
  }
}
```

### 6. Cancel Appointment

**Request:**
```bash
curl -X PATCH http://localhost:5000/api/appointments/507f1f77bcf86cd799439012/cancel \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Appointment cancelled successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "status": "cancelled"
  }
}
```

---

## 📦 Deployment Guide

### Deploy on Render.com

#### Step 1: Prepare Project for Deployment

1. Create `.gitignore` file (if not exists):
```
node_modules/
.env
.DS_Store
```

2. Update `package.json`:
```json
{
  "engines": {
    "node": "18.x"
  }
}
```

#### Step 2: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/appointment-booking-api.git
git push -u origin main
```

#### Step 3: Create Render Account & Deploy

1. Visit https://render.com
2. Sign up or login
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Configure deployment:
   - Name: `appointment-booking-api`
   - Environment: `Node`
   - Build Command: `npm install`
   - Start Command: `npm start`

#### Step 4: Add Environment Variables

In Render dashboard, go to "Environment":
```
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/appointment_booking
JWT_SECRET=your_production_secret_key
NODE_ENV=production
CLIENT_URL=https://your-frontend-url.com
```

#### Step 5: Deploy

- Click "Deploy"
- Wait for deployment to complete
- Your API will be available at: `https://your-app-name.onrender.com`

### Alternative: Deploy on AWS or Heroku

Similar steps with platform-specific configurations available in their documentation.

---

## 🧪 Testing with Postman

### Import Collection

1. Create a new Postman Collection
2. Add Environment Variables:
   - `base_url`: `http://localhost:5000`
   - `token`: (will be populated after login)

### Test Scenarios

#### 1. Register New User
- **Method:** POST
- **URL:** `{{base_url}}/api/auth/register`
- **Body (JSON):**
```json
{
  "name": "Test User",
  "email": "test@example.com",
  "phone": "9876543210",
  "password": "Test@123"
}
```

#### 2. Login User
- **Method:** POST
- **URL:** `{{base_url}}/api/auth/login`
- **Body (JSON):**
```json
{
  "email": "test@example.com",
  "password": "Test@123"
}
```
- **Post-request Script:**
```javascript
var jsonData = pm.response.json();
pm.environment.set("token", jsonData.data.token);
```

#### 3. Create Appointment
- **Method:** POST
- **URL:** `{{base_url}}/api/appointments`
- **Headers:**
  - `Authorization`: `Bearer {{token}}`
- **Body (JSON):**
```json
{
  "title": "Test Appointment",
  "appointmentDate": "2024-06-20T00:00:00Z",
  "appointmentTime": "15:00",
  "duration": 60,
  "location": "Test Location"
}
```

#### 4. Get All Appointments
- **Method:** GET
- **URL:** `{{base_url}}/api/appointments`
- **Headers:**
  - `Authorization`: `Bearer {{token}}`

#### 5. Get Specific Appointment
- **Method:** GET
- **URL:** `{{base_url}}/api/appointments/{appointmentId}`
- **Headers:**
  - `Authorization`: `Bearer {{token}}`

#### 6. Update Appointment
- **Method:** PUT
- **URL:** `{{base_url}}/api/appointments/{appointmentId}`
- **Headers:**
  - `Authorization`: `Bearer {{token}}`
- **Body (JSON):**
```json
{
  "status": "confirmed",
  "notes": "Confirmed by admin"
}
```

#### 7. Cancel Appointment
- **Method:** PATCH
- **URL:** `{{base_url}}/api/appointments/{appointmentId}/cancel`
- **Headers:**
  - `Authorization`: `Bearer {{token}}`

#### 8. Delete Appointment
- **Method:** DELETE
- **URL:** `{{base_url}}/api/appointments/{appointmentId}`
- **Headers:**
  - `Authorization`: `Bearer {{token}}`

---

## 🛠️ Challenges & Solutions

### Challenge 1: JWT Token Expiration
**Problem:** Tokens expire after 24 hours, requiring users to log in again.

**Solution:**
- Implement refresh token mechanism
- Store refresh token in secure HTTP-only cookie
- Endpoint: POST `/api/auth/refresh-token`

**Future Implementation:**
```javascript
exports.refreshToken = async (req, res) => {
  // Validate refresh token
  // Issue new access token
};
```

### Challenge 2: Timezone Handling
**Problem:** Appointment times stored in UTC but users expect local timezone.

**Solution:**
- Accept timezone info from client
- Store both UTC and user timezone
- Convert during response

### Challenge 3: Concurrent Appointment Bookings
**Problem:** Multiple users might book same time slot.

**Solution:**
- Implement slot availability check
- Add database index on (providerId, appointmentDate, appointmentTime)
- Use MongoDB transactions for atomic operations

### Challenge 4: Error Messages
**Problem:** Generic error messages don't help debugging.

**Solution:**
- Detailed error responses with field-specific messages
- Different status codes for different errors (400, 401, 403, 404, 500)
- Development mode shows more details than production

### Challenge 5: Password Reset
**Problem:** Users forget passwords.

**Solution:**
- Implement password reset via email
- Send reset token valid for 1 hour
- Endpoint: POST `/api/auth/forgot-password`

---

## 📸 Screenshots (Expected)

### 1. Postman - Register User
```
Status: 201 Created
Response shows user object and JWT token
```

### 2. Postman - Login User
```
Status: 200 OK
Token obtained and stored in environment
```

### 3. Postman - Create Appointment
```
Status: 201 Created
Appointment created with all fields populated
```

### 4. MongoDB - Database Records
```
Collections: users, appointments
Sample documents visible in MongoDB Compass
```

---

## ✅ Conclusion

The Appointment Booking System demonstrates a complete REST API implementation with:

### ✨ Accomplishments:
- ✅ Full CRUD operations for appointments
- ✅ Secure JWT-based authentication
- ✅ Input validation and error handling
- ✅ Proper MVC folder structure
- ✅ MongoDB integration with Mongoose
- ✅ Middleware for logging and security
- ✅ Ready for production deployment
- ✅ Comprehensive API documentation

### 🎓 Learning Outcomes:
- Understanding RESTful API design principles
- Database modeling and schema design
- JWT authentication implementation
- Error handling and validation
- Middleware architecture
- API deployment on cloud platforms

### 🚀 Future Enhancements:
- Email notifications for appointment reminders
- Refresh token implementation
- Advanced filtering and pagination
- Appointment cancellation with reasons
- Admin dashboard for managing all appointments
- WebSocket support for real-time updates
- Unit and integration testing
- API versioning (v2, v3)

### 📚 Technologies Mastered:
- Node.js & Express.js
- MongoDB & Mongoose
- JWT & bcryptjs
- CORS & Helmet security
- Input validation
- Error handling patterns
- Cloud deployment

---

## 📞 Support & Contact

For issues or questions:
- Check API documentation above
- Review MongoDB schema structure
- Verify JWT token is properly set
- Ensure MongoDB is running
- Check environment variables in .env

---

**Happy Coding! 🎉**
