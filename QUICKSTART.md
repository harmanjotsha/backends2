# 🚀 Quick Start Guide - Appointment Booking API

## Prerequisites
- ✅ Node.js installed (v14+)
- ✅ MongoDB running locally OR MongoDB Atlas connection string
- ✅ Postman installed for testing

## Step 1: Install Dependencies (DONE ✅)
```bash
npm install
```

## Step 2: Configure Environment
The `.env` file is already created with default values:
- PORT: 5000
- MONGODB_URI: mongodb://localhost:27017/appointment_booking
- JWT_SECRET: appointment_booking_secret_key_2024

**To use MongoDB Atlas (Cloud):**
Edit `.env` and update MONGODB_URI:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/appointment_booking?retryWrites=true&w=majority
```

## Step 3: Start MongoDB

**Option A: Local MongoDB**
```bash
mongod
```

**Option B: Use MongoDB Atlas**
- Already configured if you updated MONGODB_URI in .env

## Step 4: Run the Server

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

## Step 5: Test the API

### Test 1: Health Check
```bash
curl http://localhost:5000/api/health
```

Expected Response:
```json
{
  "success": true,
  "message": "API is running successfully",
  "timestamp": "2024-06-01T10:00:00.000Z"
}
```

### Test 2: Register User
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

### Using Postman (Recommended)

1. **Import Collection:**
   - Open Postman
   - Click "Import"
   - Select `Postman_Collection.json` from project folder
   - All endpoints will be pre-configured

2. **Set Base URL:**
   - Environment Variables → base_url → http://localhost:5000

3. **Test Endpoints:**
   - Start with "Register User"
   - Then "Login User" (token will auto-populate)
   - Create, Read, Update, Delete appointments

## Step 6: View Database

### Using MongoDB Compass (GUI)
1. Download MongoDB Compass
2. Connect to: `mongodb://localhost:27017`
3. View collections: `appointment_booking` database

### Using MongoDB Shell
```bash
mongosh
use appointment_booking
db.users.find()
db.appointments.find()
```

## API Endpoints Summary

### Authentication (Public)
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user

### Authentication (Protected)
- GET `/api/auth/profile` - Get user profile
- PUT `/api/auth/profile` - Update profile

### Appointments (All Protected)
- GET `/api/appointments` - Get all appointments
- POST `/api/appointments` - Create appointment
- GET `/api/appointments/:id` - Get specific appointment
- PUT `/api/appointments/:id` - Update appointment
- DELETE `/api/appointments/:id` - Delete appointment
- PATCH `/api/appointments/:id/cancel` - Cancel appointment

## Common Issues & Solutions

### Issue: "Cannot find module 'express'"
**Solution:** Run `npm install`

### Issue: "MongoDB connection failed"
**Solution:** 
- Ensure MongoDB is running: `mongod`
- Or update MONGODB_URI in .env

### Issue: "Port 5000 already in use"
**Solution:** 
- Change PORT in .env
- Or kill process: `lsof -i :5000` then `kill -9 <PID>`

### Issue: "Token expired or invalid"
**Solution:** 
- Get new token by logging in again
- Ensure Authorization header format: `Bearer <token>`

## Next Steps

1. ✅ Server is running - Start testing endpoints
2. ✅ Try CRUD operations with Postman
3. 📖 Read DOCUMENTATION.md for comprehensive guide
4. 🚀 Deploy on Render/AWS/Heroku (see DOCUMENTATION.md)
5. 📸 Take screenshots of API testing for submission

## Deployment Commands

### Prepare for Deployment
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-github-url>
git push -u origin main
```

### Deploy on Render
1. Go to https://render.com
2. Connect GitHub repository
3. Set environment variables
4. Deploy!

## Support Resources

- **Full Documentation:** Read `DOCUMENTATION.md`
- **Postman Testing:** Import `Postman_Collection.json`
- **Environment Setup:** Check `.env` file
- **Database Schema:** See models in `src/models/`

---

**You're all set! Start the server and happy coding! 🎉**
