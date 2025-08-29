import React, { useEffect, useState } from "react";
import { Download } from "lucide-react";

interface Patient {
  name: string;
  lab_results: string[];
}

export default function JessicaLabResults() {
  const [labResults, setLabResults] = useState<string[]>([]);
  const [error, setError] = useState("");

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
        const jessica = data.find((p) => p.name.toLowerCase() === "jessica taylor");
        if (jessica) setLabResults(jessica.lab_results);
      })
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;
  if (labResults.length === 0) return <p>Loading lab results...</p>;

  return (
    <div className="lab-results">
      
      <div className="lab-list">
        {labResults.map((test, index) => (
          <div key={index} className="lab-item">
            <span className="lab-name">{test}</span>
            {/* Optional download icon */}
            <Download className="download-icon" />
            
          </div>
        ))}
      </div>
    </div>
  );
}
