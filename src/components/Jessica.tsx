import { useEffect, useState } from "react";
import { Calendar, User, Phone, Shield } from "lucide-react"; // assuming lucide-react is installed

interface Patient {
  id: number;
  name: string;
  gender: string;
  date_of_birth: string;
  phone_number?: string;
  emergency_contact?: string;
  insurance_type?: string;
  profile_picture?: string;
  [key: string]: any; // handle any extra fields
}

export default function JessicaCard() {
  const [jessica, setJessica] = useState<Patient | null>(null);

  useEffect(() => {
    const username = "coalition";
    const password = "skills-test";
    const auth = btoa(`${username}:${password}`);

    fetch("https://fedskillstest.coalitiontechnologies.workers.dev", {
      headers: { Authorization: `Basic ${auth}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json() as Promise<Patient[]>;
      })
      .then((data) => {
        const found = data.find((p) =>
          p.name.toLowerCase().includes("jessica")
        );
        setJessica(found || null);
      })
      .catch((err) => console.error(err));
  }, []);

  if (!jessica) return <p>Loading Jessica’s profile...</p>;

  return (
    <aside className="details-panel">
      <section className="patient-details">
        <img
          src={jessica.profile_picture || "/default-avatar.png"}
          alt={jessica.name}
          className="patient-profile-image"
        />
        <h3 className="patient-name">{jessica.name}</h3>

        <div className="patient-info-list">
          <div className="info-item">
            <Calendar className="info-icon" />
            <div className="info-content">
              <span className="info-label">Date Of Birth</span>
              <span className="info-value">
                {new Date(jessica.date_of_birth).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>
          </div>

          <div className="info-item">
            <User className="info-icon" />
            <div className="info-content">
              <span className="info-label">Gender</span>
              <span className="info-value">{jessica.gender}</span>
            </div>
          </div>

          <div className="info-item">
            <Phone className="info-icon" />
            <div className="info-content">
              <span className="info-label">Contact Info.</span>
              <span className="info-value">{jessica.phone_number || "(415) 555-1234"}</span>
            </div>
          </div>

          <div className="info-item">
            <Phone className="info-icon" />
            <div className="info-content">
              <span className="info-label">Emergency Contacts</span>
              <span className="info-value">{jessica.emergency_contact || "(415) 555-5678"}</span>
            </div>
          </div>

          <div className="info-item">
            <Shield className="info-icon" />
            <div className="info-content">
              <span className="info-label">Insurance Provider</span>
              <span className="info-value">{jessica.insurance_type || "Sunrise Health Assurance"}</span>
            </div>
          </div>
        </div>

        <button className="show-all-btn">Show All Information</button>
      </section>
    </aside>
  );
}
