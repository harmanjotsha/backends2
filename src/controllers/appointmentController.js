const Appointment = require('../models/Appointment');

// @desc Get all appointments for current user
// @route GET /api/appointments
// @access Private
exports.getAppointments = async (req, res, next) => {
  try {
    const { status, sortBy } = req.query;
    let query = { userId: req.userId };

    // Filter by status if provided
    if (status) {
      query.status = status;
    }

    // Build sort options
    let sortOptions = { appointmentDate: 1 }; // Default: sort by date ascending
    if (sortBy === 'latest') {
      sortOptions = { createdAt: -1 };
    } else if (sortBy === 'upcoming') {
      sortOptions = { appointmentDate: 1 };
    }

    const appointments = await Appointment.find(query)
      .populate('userId', 'name email phone')
      .sort(sortOptions);

    res.status(200).json({
      success: true,
      message: 'Appointments retrieved successfully',
      count: appointments.length,
      data: appointments,
    });
  } catch (error) {
    next(error);
  }
};

// @desc Get single appointment
// @route GET /api/appointments/:id
// @access Private
exports.getAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id).populate('userId', 'name email phone');

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found',
      });
    }

    // Check if user owns this appointment or is admin
    if (appointment.userId._id.toString() !== req.userId && req.userRole !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this appointment',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Appointment retrieved successfully',
      data: appointment,
    });
  } catch (error) {
    next(error);
  }
};

// @desc Create new appointment
// @route POST /api/appointments
// @access Private
exports.createAppointment = async (req, res, next) => {
  try {
    const { title, description, appointmentDate, appointmentTime, duration, location, notes } = req.body;

    const appointment = await Appointment.create({
      userId: req.userId,
      title,
      description,
      appointmentDate,
      appointmentTime,
      duration,
      location,
      notes,
    });

    res.status(201).json({
      success: true,
      message: 'Appointment created successfully',
      data: appointment,
    });
  } catch (error) {
    next(error);
  }
};

// @desc Update appointment
// @route PUT /api/appointments/:id
// @access Private
exports.updateAppointment = async (req, res, next) => {
  try {
    let appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found',
      });
    }

    // Check if user owns this appointment or is admin
    if (appointment.userId.toString() !== req.userId && req.userRole !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this appointment',
      });
    }

    // Update fields
    const { title, description, appointmentDate, appointmentTime, duration, location, notes, status } = req.body;

    if (title) appointment.title = title;
    if (description) appointment.description = description;
    if (appointmentDate) appointment.appointmentDate = appointmentDate;
    if (appointmentTime) appointment.appointmentTime = appointmentTime;
    if (duration) appointment.duration = duration;
    if (location) appointment.location = location;
    if (notes) appointment.notes = notes;
    if (status) appointment.status = status;

    await appointment.save();

    res.status(200).json({
      success: true,
      message: 'Appointment updated successfully',
      data: appointment,
    });
  } catch (error) {
    next(error);
  }
};

// @desc Delete appointment
// @route DELETE /api/appointments/:id
// @access Private
exports.deleteAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found',
      });
    }

    // Check if user owns this appointment or is admin
    if (appointment.userId.toString() !== req.userId && req.userRole !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this appointment',
      });
    }

    await Appointment.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Appointment deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// @desc Cancel appointment
// @route PATCH /api/appointments/:id/cancel
// @access Private
exports.cancelAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found',
      });
    }

    // Check if user owns this appointment or is admin
    if (appointment.userId.toString() !== req.userId && req.userRole !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to cancel this appointment',
      });
    }

    appointment.status = 'cancelled';
    await appointment.save();

    res.status(200).json({
      success: true,
      message: 'Appointment cancelled successfully',
      data: appointment,
    });
  } catch (error) {
    next(error);
  }
};
