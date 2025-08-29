import React, { useState } from "react";
import { Search, Settings, MoreVertical, Download, Calendar, Phone, Shield, User, Heart, Thermometer, Activity } from 'lucide-react';
import PatientsList from "./Patient";
import JessicaChart from "./Chart";
import JessicaLabResults from "./Results";
import JessicaCard from "./Jessica";
import JessicaDiagnosticList from "./List";

const selectedPatient = {
  name: "Jessica Taylor",
  gender: "Female",
  age: 28,
  profile_picture: "https://fedskillstest.ct.digital/4.png",
  date_of_birth: "August 23, 1996",
  phone_number: "(415) 555-1234",
  emergency_contact: "(415) 555-5678",
  insurance_type: "Sunrise Health Assurance",
  vital_signs: {
    respiratory_rate: { value: 20, unit: "bpm", status: "Normal" },
    temperature: { value: 98.6, unit: "°F", status: "Normal" },
    heart_rate: { value: 78, unit: "bpm", status: "Lower than Average" }
  },
  diagnostic_list: [
    { name: "Hypertension", description: "Chronic high blood pressure", status: "Under Observation" },
    { name: "Type 2 Diabetes", description: "Insulin resistance and elevated blood sugar", status: "Cured" },
    { name: "Asthma", description: "Recurrent episodes of bronchial constriction", status: "Inactive" }
  ],
  lab_results: ["Blood Tests", "CT Scans", "Radiology Reports", "X-Rays", "Urine Test"]
};

const Home: React.FC = () => {
  const [selectedPatientId, setSelectedPatientId] = useState(1);

  return (
    <div className="healthcare-dashboard">
      <header className="dashboard-header">
        <div className="header-left">
        </div>
        
        <nav className="header-nav">
        <div className="logo">
          <img src="src/assets/TestLogo/TestLogo.png" alt="TestLogo" />

          </div>
          <button className="nav-item">Overview</button>
          <button className="nav-item active">Patients</button>
          <button className="nav-item">Schedule</button>
          <button className="nav-item">Message</button>
          <button className="nav-item">Transactions</button>
        </nav>
        
        <div className="header-profile">
          <div className="profile-info">
            <img 
              src="src/assets/TestLogo/senior-woman-doctor-and-portrait-smile-for-health-2023-11-27-05-18-16-utc.png" 
              alt="Dr. Jose Simmons" 
              className="profile-avatar"
            />
            <span className="profile-name">
  Dr. Jose Simmons <br />
  General Practitioner
</span>

          </div>
          <div className="profile-actions">
            <Settings className="icon" />
            <MoreVertical className="icon" />
          </div>
        </div>
      </header>

      <div className="dashboard-content">
        <aside className="patients-panel">
          <div className="panel-header">
            <h3>Patients</h3>
            <Search className="search-icon" />
          </div>
          <div>
            <PatientsList/>
          </div>
        </aside>

        <main className="main-panel">
          <section className="diagnosis-history">
            <div className="blood-pressure-chart">
              <div className="chart-header">
              </div>
              
              <div className="chart-container">
              <JessicaChart/>
              </div>
            </div>

            <div className="vital-signs">
              <div className="vital-card">
                <Activity className="vital-icon" />
                <div className="vital-info">
                  <span className="vital-label">Respiratory Rate</span>
                  <span className="vital-value">{selectedPatient.vital_signs.respiratory_rate.value} {selectedPatient.vital_signs.respiratory_rate.unit}</span>
                  <span className="vital-status normal">{selectedPatient.vital_signs.respiratory_rate.status}</span>
                </div>
              </div>
              
              <div className="vital-card">
                <Thermometer className="vital-icon" />
                <div className="vital-info">
                  <span className="vital-label">Temperature</span>
                  <span className="vital-value">{selectedPatient.vital_signs.temperature.value}{selectedPatient.vital_signs.temperature.unit}</span>
                  <span className="vital-status normal">{selectedPatient.vital_signs.temperature.status}</span>
                </div>
              </div>
              
              <div className="vital-card">
                <Heart className="vital-icon" />
                <div className="vital-info">
                  <span className="vital-label">Heart Rate</span>
                  <span className="vital-value">{selectedPatient.vital_signs.heart_rate.value} {selectedPatient.vital_signs.heart_rate.unit}</span>
                  <span className="vital-status lower">{selectedPatient.vital_signs.heart_rate.status}</span>
                </div>
              </div>
            </div>
          </section>

          <JessicaDiagnosticList/>
        </main>

        <aside className="details-panel">
          <JessicaCard/>

          

          <section className="lab-results">
            <h3>Lab Results</h3>
            <div className="lab-list">
              <JessicaLabResults/>
              
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};

export default Home;
