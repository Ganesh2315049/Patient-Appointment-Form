import React, { useState } from 'react';
import PatientAppointmentForm from './Component/PatientAppointmentForm';
import './App.css';

function App() {
  const [showForm, setShowForm] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState('');

  const patients = [
    'John Doe',
    'Jane Smith',
    'Mike Johnson',
    'Sarah Wilson',
    'David Brown'
  ];

  const handleAddNewPatient = () => {
    setShowForm(true);
    setSelectedPatient('');
  };

  const handlePatientSelect = (patientName) => {
    setSelectedPatient(patientName);
    setShowForm(false);
  };

  const handleCloseForm = () => {
    setShowForm(false);
  };

  return (
    <div className="App">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="patient-selector">
            <select
              value={selectedPatient}
              onChange={(e) => handlePatientSelect(e.target.value)}
              className="patient-dropdown"
            >
              <option value="">Select Patient</option>
              {patients.map((patient, index) => (
                <option key={index} value={patient}>{patient}</option>
              ))}
            </select>
          </div>

          <div className="header-actions">
            <button
              onClick={handleAddNewPatient}
              className="add-patient-btn"
            >
              <span className="plus-icon">+</span>
              New Patient
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {showForm ? (
          <PatientAppointmentForm onClose={handleCloseForm} />
        ) : selectedPatient ? (
          <div className="patient-info">
            <h2>Patient: {selectedPatient}</h2>
            <p>Patient information and appointment history would be displayed here.</p>
          </div>
        ) : (
          <div className="welcome-message">
            <h2>Welcome to Patient Management System</h2>
            <p>Please select a patient or add a new patient to get started.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
