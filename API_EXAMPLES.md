# API Request Examples

## Overview
This file contains example requests for all API endpoints using curl, Postman, and JavaScript fetch.

---

## 1. AUTHENTICATION ENDPOINTS

### Register User

**cURL:**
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

**JavaScript Fetch:**
```javascript
const registerUser = async () => {
  const response = await fetch('http://localhost:5000/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'John Doe',
      email: 'john@example.com',
      phone: '9876543210',
      password: 'SecurePass123'
    })
  });
  const data = await response.json();
  localStorage.setItem('token', data.data.token);
  console.log('Token saved:', data.data.token);
};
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
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI1MDdmMWY3N2JjZjg2Y2Q3OTk0MzkwMTEiLCJyb2xlIjoidXNlciIsImlhdCI6MTcxNzI1MTIwMCwiZXhwIjoxNzE3MzM3NjAwfQ.abc123xyz"
  }
}
```

---

### Login User

**cURL:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123"
  }'
```

**JavaScript Fetch:**
```javascript
const loginUser = async (email, password) => {
  const response = await fetch('http://localhost:5000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await response.json();
  if (data.success) {
    localStorage.setItem('token', data.data.token);
    console.log('Login successful! Token:', data.data.token);
  } else {
    console.error('Login failed:', data.message);
  }
};

// Usage
loginUser('john@example.com', 'SecurePass123');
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

---

### Get User Profile

**cURL:**
```bash
TOKEN="your_jwt_token_here"
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer $TOKEN"
```

**JavaScript Fetch:**
```javascript
const getProfile = async () => {
  const token = localStorage.getItem('token');
  const response = await fetch('http://localhost:5000/api/auth/profile', {
    method: 'GET',
    headers: { 'Authorization': `Bearer ${token}` }
  });
  const data = await response.json();
  console.log('User Profile:', data.data);
};
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "User profile retrieved successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "role": "user",
    "isActive": true
  }
}
```

---

### Update User Profile

**cURL:**
```bash
TOKEN="your_jwt_token_here"
curl -X PUT http://localhost:5000/api/auth/profile \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "name": "Updated Name",
    "phone": "9876543211"
  }'
```

**JavaScript Fetch:**
```javascript
const updateProfile = async (name, phone) => {
  const token = localStorage.getItem('token');
  const response = await fetch('http://localhost:5000/api/auth/profile', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ name, phone })
  });
  const data = await response.json();
  console.log('Profile updated:', data.data);
};
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Updated Name",
    "phone": "9876543211",
    "email": "john@example.com",
    "role": "user",
    "isActive": true,
    "updatedAt": "2024-06-01T11:00:00Z"
  }
}
```

---

## 2. APPOINTMENT ENDPOINTS

### Get All Appointments

**cURL:**
```bash
TOKEN="your_jwt_token_here"
curl -X GET "http://localhost:5000/api/appointments" \
  -H "Authorization: Bearer $TOKEN"
```

**With Filters:**
```bash
TOKEN="your_jwt_token_here"
curl -X GET "http://localhost:5000/api/appointments?status=confirmed&sortBy=upcoming" \
  -H "Authorization: Bearer $TOKEN"
```

**JavaScript Fetch:**
```javascript
const getAppointments = async (status = null, sortBy = 'upcoming') => {
  const token = localStorage.getItem('token');
  let url = 'http://localhost:5000/api/appointments';
  const params = new URLSearchParams();
  if (status) params.append('status', status);
  if (sortBy) params.append('sortBy', sortBy);
  if (params.toString()) url += '?' + params.toString();

  const response = await fetch(url, {
    method: 'GET',
    headers: { 'Authorization': `Bearer ${token}` }
  });
  const data = await response.json();
  console.log('Appointments:', data.data);
};

// Usage
getAppointments('confirmed', 'upcoming');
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
      "title": "Doctor Appointment",
      "description": "Regular checkup",
      "appointmentDate": "2024-06-15T00:00:00Z",
      "appointmentTime": "14:30",
      "duration": 30,
      "location": "City Hospital",
      "status": "confirmed",
      "notes": "Bring medical reports",
      "createdAt": "2024-06-01T10:00:00Z"
    }
  ]
}
```

---

### Create Appointment

**cURL:**
```bash
TOKEN="your_jwt_token_here"
curl -X POST http://localhost:5000/api/appointments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "title": "Doctor Appointment",
    "description": "Regular health checkup",
    "appointmentDate": "2024-06-20T00:00:00Z",
    "appointmentTime": "14:30",
    "duration": 30,
    "location": "City Hospital",
    "notes": "Bring medical reports"
  }'
```

**JavaScript Fetch:**
```javascript
const createAppointment = async (appointmentData) => {
  const token = localStorage.getItem('token');
  const response = await fetch('http://localhost:5000/api/appointments', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(appointmentData)
  });
  const data = await response.json();
  if (data.success) {
    console.log('Appointment created:', data.data);
    localStorage.setItem('appointmentId', data.data._id);
  }
};

// Usage
createAppointment({
  title: 'Doctor Appointment',
  description: 'Regular health checkup',
  appointmentDate: '2024-06-20T00:00:00Z',
  appointmentTime: '14:30',
  duration: 30,
  location: 'City Hospital',
  notes: 'Bring medical reports'
});
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Appointment created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "userId": "507f1f77bcf86cd799439011",
    "title": "Doctor Appointment",
    "description": "Regular health checkup",
    "appointmentDate": "2024-06-20T00:00:00Z",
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

---

### Get Single Appointment

**cURL:**
```bash
TOKEN="your_jwt_token_here"
APPOINTMENT_ID="507f1f77bcf86cd799439012"
curl -X GET "http://localhost:5000/api/appointments/$APPOINTMENT_ID" \
  -H "Authorization: Bearer $TOKEN"
```

**JavaScript Fetch:**
```javascript
const getAppointment = async (appointmentId) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`http://localhost:5000/api/appointments/${appointmentId}`, {
    method: 'GET',
    headers: { 'Authorization': `Bearer ${token}` }
  });
  const data = await response.json();
  console.log('Appointment:', data.data);
};
```

---

### Update Appointment

**cURL:**
```bash
TOKEN="your_jwt_token_here"
APPOINTMENT_ID="507f1f77bcf86cd799439012"
curl -X PUT "http://localhost:5000/api/appointments/$APPOINTMENT_ID" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "status": "confirmed",
    "notes": "Appointment confirmed by admin"
  }'
```

**JavaScript Fetch:**
```javascript
const updateAppointment = async (appointmentId, updateData) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`http://localhost:5000/api/appointments/${appointmentId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(updateData)
  });
  const data = await response.json();
  console.log('Appointment updated:', data.data);
};

// Usage
updateAppointment('507f1f77bcf86cd799439012', {
  status: 'confirmed',
  notes: 'Appointment confirmed'
});
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Appointment updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "status": "confirmed",
    "notes": "Appointment confirmed by admin",
    "updatedAt": "2024-06-01T11:30:00Z"
  }
}
```

---

### Cancel Appointment

**cURL:**
```bash
TOKEN="your_jwt_token_here"
APPOINTMENT_ID="507f1f77bcf86cd799439012"
curl -X PATCH "http://localhost:5000/api/appointments/$APPOINTMENT_ID/cancel" \
  -H "Authorization: Bearer $TOKEN"
```

**JavaScript Fetch:**
```javascript
const cancelAppointment = async (appointmentId) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`http://localhost:5000/api/appointments/${appointmentId}/cancel`, {
    method: 'PATCH',
    headers: { 'Authorization': `Bearer ${token}` }
  });
  const data = await response.json();
  console.log('Appointment cancelled:', data.data);
};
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

### Delete Appointment

**cURL:**
```bash
TOKEN="your_jwt_token_here"
APPOINTMENT_ID="507f1f77bcf86cd799439012"
curl -X DELETE "http://localhost:5000/api/appointments/$APPOINTMENT_ID" \
  -H "Authorization: Bearer $TOKEN"
```

**JavaScript Fetch:**
```javascript
const deleteAppointment = async (appointmentId) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`http://localhost:5000/api/appointments/${appointmentId}`, {
    method: 'DELETE',
    headers: { 'Authorization': `Bearer ${token}` }
  });
  const data = await response.json();
  console.log('Response:', data.message);
};
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Appointment deleted successfully"
}
```

---

## 3. SYSTEM ENDPOINTS

### Health Check

**cURL:**
```bash
curl http://localhost:5000/api/health
```

**Response:**
```json
{
  "success": true,
  "message": "API is running successfully",
  "timestamp": "2024-06-01T10:00:00.000Z"
}
```

---

### Welcome Endpoint

**cURL:**
```bash
curl http://localhost:5000/
```

**Response:**
```json
{
  "success": true,
  "message": "Welcome to Appointment Booking API",
  "version": "1.0.0",
  "endpoints": {
    "auth": "/api/auth",
    "appointments": "/api/appointments",
    "health": "/api/health"
  }
}
```

---

## Error Response Examples

### 400 - Bad Request (Validation Error)
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email address"
    },
    {
      "field": "phone",
      "message": "Phone number must be at least 10 digits"
    }
  ]
}
```

### 401 - Unauthorized (No/Invalid Token)
```json
{
  "success": false,
  "message": "No token provided. Authorization denied"
}
```

### 404 - Not Found
```json
{
  "success": false,
  "message": "Appointment not found"
}
```

### 500 - Server Error
```json
{
  "success": false,
  "message": "Internal Server Error"
}
```

---

## Testing Tips

1. **Store Token in Variable:**
   ```bash
   TOKEN=$(curl -s -X POST http://localhost:5000/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"john@example.com","password":"SecurePass123"}' | jq -r '.data.token')
   echo $TOKEN
   ```

2. **Pretty Print JSON:**
   ```bash
   curl ... | jq '.'
   ```

3. **Save Response to File:**
   ```bash
   curl ... > response.json
   ```

4. **Use Postman Collection:**
   - Import `Postman_Collection.json`
   - Auto-save tokens in environment variables

---

**Happy Testing! 🎉**
