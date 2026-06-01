const express = require('express');
const router = express.Router();
const {
  getAppointments,
  getAppointment,
  createAppointment,
  updateAppointment,
  deleteAppointment,
  cancelAppointment,
} = require('../controllers/appointmentController');
const { verifyToken } = require('../middleware/auth');
const { validateAppointment, validate } = require('../middleware/validation');

// All routes are protected - require authentication
router.use(verifyToken);

// Get all appointments and create new appointment
router.get('/', getAppointments);
router.post('/', validateAppointment, validate, createAppointment);

// Get, update, delete single appointment
router.get('/:id', getAppointment);
router.put('/:id', updateAppointment);
router.delete('/:id', deleteAppointment);

// Cancel appointment
router.patch('/:id/cancel', cancelAppointment);

module.exports = router;
