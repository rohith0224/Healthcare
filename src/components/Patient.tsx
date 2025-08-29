import { useEffect, useState } from "react";
import { MoreVertical } from "lucide-react";

interface Patient {
  id: number;
  name: string;
  gender: string;
  age: number;
  date_of_birth: string;
  profile_picture: string;
  conditions: string[];
  medications: string[];
}

export default function PatientsList() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [error, setError] = useState<string>("");
  const [selectedPatientId, setSelectedPatientId] = useState<number | null>(null);

  useEffect(() => {
    const username = "coalition";
    const password = "skills-test";
    const auth = btoa(`${username}:${password}`);

    fetch("https://fedskillstest.coalitiontechnologies.workers.dev", {
      headers: { Authorization: `Basic ${auth}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        return res.json() as Promise<Patient[]>;
      })
      .then((data) => {
        setPatients(data);
        if (data.length > 0) {
          setSelectedPatientId(data[0].id);
        }
      })
      .catch((err) => {
        setError(err.message);
        console.error(err);
      });
  }, []);

  if (error) {
    return <p style={{ color: "red" }}>Error: {error}</p>;
  }

  if (patients.length === 0) {
    return <p>Loading patients...</p>;
  }

  return (
    <div className="api-patients-list">
      {patients.map((patient) => (
        <div 
          key={patient.id} 
          className={`api-patient-item ${selectedPatientId === patient.id ? 'selected' : ''}`}
          onClick={() => setSelectedPatientId(patient.id)}
        >
          <img
            src={patient.profile_picture}
            alt={patient.name}
            className="api-patient-avatar"
          />
          <div className="api-patient-info">
            <span className="api-patient-name">{patient.name}</span>
            <span className="api-patient-details">
              {patient.gender}, {patient.age}
            </span>
          </div>
          <MoreVertical className="api-patient-menu" />
          <i className="fa-solid fa-ellipsis-vertical menu-icon"></i>
        </div>
      ))}
    </div>
  );
}
