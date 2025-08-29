import React, { useEffect, useState } from "react";

interface DiagnosticItem {
  name: string;
  description: string;
  status: string;
}

interface Patient {
  name: string;
  diagnostic_list: DiagnosticItem[];
}

export default function JessicaDiagnosticList() {
  const [diagnosticList, setDiagnosticList] = useState<DiagnosticItem[]>([]);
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
        const jessica = data.find(
          (p) => p.name.toLowerCase() === "jessica taylor"
        );
        if (jessica) setDiagnosticList(jessica.diagnostic_list);
      })
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;
  if (diagnosticList.length === 0) return <p>Loading diagnostic list...</p>;

  return (
    <section className="diagnostic-list">
      <h3>Diagnostic List</h3>
      <div className="diagnostic-table">
        <div className="table-header">
          <span>Problem/Diagnosis</span>
          <span>Description</span>
          <span>Status</span>
        </div>
        {diagnosticList.map((diagnostic, index) => (
          <div key={index} className="table-row">
            <span className="diagnosis-name">{diagnostic.name}</span>
            <span className="diagnosis-description">{diagnostic.description}</span>
            <span
              className={`diagnosis-status ${
                diagnostic.status.toLowerCase().replace(" ", "-")
              }`}
            >
              {diagnostic.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
