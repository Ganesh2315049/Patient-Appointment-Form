import React, { useState } from 'react';
import '../App.css';

const PatientAppointmentForm = ({ onClose }) => {
  const [formData, setFormData] = useState({
    date: '',
    timeRange: '',
    patientName: '',
    gender: '',
    email: '',
    phone: '',
    doctor: '',
    appointmentPriority: '',
    liveConsultant: '',
    status: '',
    nurse: '',
    caseId: '',
    encounterId: '',
    paymentMode: '',
    paymentStatus: ''
  });

  const [errors, setErrors] = useState({});
  const [showModal, setShowModal] = useState(false);

  // Sample data for dropdowns
  const doctors = [
    'George William',
    'Helen Jones',
    'Kofi Owusu Boahene',
    'Akwasi Owusu',
    'Samuel Mensah',
    'Kofi Boahene'
  ];

  const timeRanges = [
    '09:00 AM - 10:00 AM',
    '10:00 AM - 11:00 AM',
    '11:00 AM - 12:00 PM',
    '01:00 PM - 02:00 PM',
    '02:00 PM - 03:00 PM',
    '03:00 PM - 04:00 PM'
  ];

  const genderOptions = ['Male', 'Female', 'Other'];
  const priorityOptions = ['Normal', 'High', 'Urgent', 'Low'];
  const statusOptions = ['Scheduled', 'Confirmed', 'Completed', 'Cancelled'];
  const paymentModes = ['Cash', 'Card', 'Insurance', 'Online'];
  const paymentStatuses = ['Paid', 'Pending', 'Cancelled'];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Required field validation
    const requiredFields = [
      'date', 'timeRange', 'patientName', 'gender', 
      'phone', 'doctor', 'appointmentPriority'
    ];

    requiredFields.forEach(field => {
      if (!formData[field] || formData[field].trim() === '') {
        newErrors[field] = 'This field is required';
      }
    });

    // Email validation
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Phone validation (basic)
    if (formData.phone && !/^\d{10,15}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number (10-15 digits)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      // Create appointment object for potential API submission
      const appointmentData = {
        ...formData,
        submittedAt: new Date().toISOString(),
        id: Date.now().toString() // Simple ID generation
      };

      console.log('Appointment data:', appointmentData);
      setShowModal(true);
    }
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const resetForm = () => {
    setFormData({
      date: '',
      timeRange: '',
      patientName: '',
      gender: '',
      email: '',
      phone: '',
      doctor: '',
      appointmentPriority: '',
      liveConsultant: '',
      status: '',
      nurse: '',
      caseId: '',
      encounterId: '',
      paymentMode: '',
      paymentStatus: ''
    });
    setErrors({});
    setShowModal(false);
  };

  return (
    <div className="form-container">
      <div className="form-header">
        <h2>Add New Patient</h2>
      </div>

      <form onSubmit={handleSubmit} className="appointment-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="date">Date *</label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleInputChange}
              className={errors.date ? 'error' : ''}
            />
            {errors.date && <span className="error-message">{errors.date}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="timeRange">Time Range *</label>
            <select
              id="timeRange"
              name="timeRange"
              value={formData.timeRange}
              onChange={handleInputChange}
              className={errors.timeRange ? 'error' : ''}
            >
              <option value="">Select Time</option>
              {timeRanges.map((time, index) => (
                <option key={index} value={time}>{time}</option>
              ))}
            </select>
            {errors.timeRange && <span className="error-message">{errors.timeRange}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="patientName">Patient Name *</label>
            <input
              type="text"
              id="patientName"
              name="patientName"
              value={formData.patientName}
              onChange={handleInputChange}
              className={errors.patientName ? 'error' : ''}
              placeholder="Enter patient name"
            />
            {errors.patientName && <span className="error-message">{errors.patientName}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="gender">Gender *</label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleInputChange}
              className={errors.gender ? 'error' : ''}
            >
              <option value="">Select Gender</option>
              {genderOptions.map((gender, index) => (
                <option key={index} value={gender}>{gender}</option>
              ))}
            </select>
            {errors.gender && <span className="error-message">{errors.gender}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className={errors.email ? 'error' : ''}
              placeholder="Enter email address"
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone *</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className={errors.phone ? 'error' : ''}
              placeholder="Enter phone number"
            />
            {errors.phone && <span className="error-message">{errors.phone}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="doctor">Doctor *</label>
            <select
              id="doctor"
              name="doctor"
              value={formData.doctor}
              onChange={handleInputChange}
              className={errors.doctor ? 'error' : ''}
            >
              <option value="">Select Doctor</option>
              {doctors.map((doctor, index) => (
                <option key={index} value={doctor}>{doctor}</option>
              ))}
            </select>
            {errors.doctor && <span className="error-message">{errors.doctor}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="appointmentPriority">Appointment Priority *</label>
            <select
              id="appointmentPriority"
              name="appointmentPriority"
              value={formData.appointmentPriority}
              onChange={handleInputChange}
              className={errors.appointmentPriority ? 'error' : ''}
            >
              <option value="">Select Priority</option>
              {priorityOptions.map((priority, index) => (
                <option key={index} value={priority}>{priority}</option>
              ))}
            </select>
            {errors.appointmentPriority && <span className="error-message">{errors.appointmentPriority}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="liveConsultant">Live Consultant (On Video Conference)</label>
            <select
              id="liveConsultant"
              name="liveConsultant"
              value={formData.liveConsultant}
              onChange={handleInputChange}
            >
              <option value="">Select</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleInputChange}
            >
              <option value="">Select Status</option>
              {statusOptions.map((status, index) => (
                <option key={index} value={status}>{status}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="nurse">Nurse</label>
            <input
              type="text"
              id="nurse"
              name="nurse"
              value={formData.nurse}
              onChange={handleInputChange}
              placeholder="Enter nurse name"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="caseId">Case ID</label>
            <input
              type="text"
              id="caseId"
              name="caseId"
              value={formData.caseId}
              onChange={handleInputChange}
              placeholder="Enter case ID"
            />
          </div>

          <div className="form-group">
            <label htmlFor="encounterId">Encounter ID</label>
            <input
              type="text"
              id="encounterId"
              name="encounterId"
              value={formData.encounterId}
              onChange={handleInputChange}
              placeholder="Enter encounter ID"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="paymentMode">Payment Mode</label>
            <select
              id="paymentMode"
              name="paymentMode"
              value={formData.paymentMode}
              onChange={handleInputChange}
            >
              <option value="">Select Payment Mode</option>
              {paymentModes.map((mode, index) => (
                <option key={index} value={mode}>{mode}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="paymentStatus">Payment Status</label>
            <select
              id="paymentStatus"
              name="paymentStatus"
              value={formData.paymentStatus}
              onChange={handleInputChange}
            >
              <option value="">Select Payment Status</option>
              {paymentStatuses.map((status, index) => (
                <option key={index} value={status}>{status}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="save-btn"
            aria-describedby="save-description"
          >
            Save Appointment
          </button>
          <button
            type="button"
            className="cancel-btn"
            onClick={resetForm}
            aria-label="Cancel and reset form"
          >
            Cancel
          </button>
          <div id="save-description" className="sr-only">
            Save the appointment details and show confirmation
          </div>
        </div>
      </form>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Appointment Details</h3>
              <button className="close-btn" onClick={closeModal}>&times;</button>
            </div>
            <div className="modal-body">
              <div className="data-row">
                <strong>Date:</strong> {formData.date}
              </div>
              <div className="data-row">
                <strong>Time Range:</strong> {formData.timeRange}
              </div>
              <div className="data-row">
                <strong>Patient Name:</strong> {formData.patientName}
              </div>
              <div className="data-row">
                <strong>Gender:</strong> {formData.gender}
              </div>
              <div className="data-row">
                <strong>Email:</strong> {formData.email || 'Not provided'}
              </div>
              <div className="data-row">
                <strong>Phone:</strong> {formData.phone}
              </div>
              <div className="data-row">
                <strong>Doctor:</strong> {formData.doctor}
              </div>
              <div className="data-row">
                <strong>Appointment Priority:</strong> {formData.appointmentPriority}
              </div>
              <div className="data-row">
                <strong>Live Consultant:</strong> {formData.liveConsultant || 'Not specified'}
              </div>
              <div className="data-row">
                <strong>Status:</strong> {formData.status || 'Not specified'}
              </div>
              <div className="data-row">
                <strong>Nurse:</strong> {formData.nurse || 'Not assigned'}
              </div>
              <div className="data-row">
                <strong>Case ID:</strong> {formData.caseId || 'Not provided'}
              </div>
              <div className="data-row">
                <strong>Encounter ID:</strong> {formData.encounterId || 'Not provided'}
              </div>
              <div className="data-row">
                <strong>Payment Mode:</strong> {formData.paymentMode || 'Not specified'}
              </div>
              <div className="data-row">
                <strong>Payment Status:</strong> {formData.paymentStatus || 'Not specified'}
              </div>
            </div>
            <div className="modal-footer">
              <button className="modal-close-btn" onClick={closeModal}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientAppointmentForm;