# 🗓️ Appointment Booking API

A complete RESTful API for managing appointments with user authentication, built with Node.js, Express, and MongoDB.

## Quick Start

### Installation
```bash
npm install
```

### Environment Setup
```bash
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
```

### Run Server
```bash
npm run dev    # Development with auto-reload
npm start      # Production
```

### Test
Open Postman and test endpoints at `http://localhost:5000`

## 📁 Project Structure
- `src/config/` - Database configuration
- `src/models/` - MongoDB schemas (User, Appointment)
- `src/controllers/` - Business logic
- `src/routes/` - API endpoints
- `src/middleware/` - Auth, logging, validation, error handling
- `src/app.js` - Express app setup
- `src/server.js` - Server entry point

## 🔑 Key Features
✅ JWT Authentication & Authorization  
✅ User Registration & Login  
✅ Complete CRUD for Appointments  
✅ Input Validation & Error Handling  
✅ Mongoose Schemas with Validations  
✅ Filtering & Sorting  
✅ Security Headers with Helmet  

## 📡 Main Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/appointments` | Get all appointments |
| POST | `/api/appointments` | Create appointment |
| PUT | `/api/appointments/:id` | Update appointment |
| DELETE | `/api/appointments/:id` | Delete appointment |

## 🔐 Authentication
- Secure passwords with bcryptjs
- JWT tokens (24-hour expiry)
- Header: `Authorization: Bearer <token>`

## 📚 Documentation
See [DOCUMENTATION.md](./DOCUMENTATION.md) for comprehensive guide.

## 🚀 Deployment
Deploy on Render, AWS, or Heroku using `.env` variables.

---

For detailed documentation, see **DOCUMENTATION.md**
