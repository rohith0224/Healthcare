import { useEffect, useRef, useState } from "react";
import Chart from "chart.js/auto";

interface DiagnosisEntry {
  month: string;
  year: number;
  blood_pressure: {
    systolic: { value: number; levels: string };
    diastolic: { value: number; levels: string };
  };
  heart_rate: { value: number; levels: string };
  respiratory_rate: { value: number; levels: string };
  temperature: { value: number; levels: string };
}

interface Patient {
  name: string;
  diagnosis_history?: DiagnosisEntry[];
}

export default function JessicaChart() {
  const [jessica, setJessica] = useState<Patient | null>(null);
  const [error, setError] = useState("");
  const chartRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstance = useRef<Chart | null>(null);

  const monthOrder: Record<string, number> = {
    january: 1,
    february: 2,
    march: 3,
    april: 4,
    may: 5,
    june: 6,
    july: 7,
    august: 8,
    september: 9,
    october: 10,
    november: 11,
    december: 12,
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const username = "coalition";
        const password = "skills-test";
        const auth = btoa(`${username}:${password}`);

        const res = await fetch(
          "https://fedskillstest.coalitiontechnologies.workers.dev",
          {
            headers: { Authorization: `Basic ${auth}` },
          }
        );

        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        const data: Patient[] = await res.json();

        const foundJessica = data.find(
          (p) => p.name.toLowerCase() === "jessica taylor"
        );

        if (foundJessica) {
          setJessica(foundJessica);
        } else {
          setError("Jessica Taylor not found");
        }
      } catch (err: any) {
        setError(err.message || "Something went wrong");
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (!jessica || !chartRef.current) return;

    // Filter for Oct 2023 - Mar 2024
    let history = (jessica.diagnosis_history || []).filter((entry) => {
      const year = entry.year;
      const month = entry.month.toLowerCase();
      return (
        (year === 2023 &&
          ["october", "november", "december"].includes(month)) ||
        (year === 2024 && ["january", "february", "march"].includes(month))
      );
    });

    history.sort((a, b) => {
      if (a.year !== b.year) return a.year - b.year;
      return monthOrder[a.month.toLowerCase()] - monthOrder[b.month.toLowerCase()];
    });

    if (history.length === 0) return;

    if (chartInstance.current) chartInstance.current.destroy();

    const ctx = chartRef.current.getContext("2d");
    if (!ctx) return;

    const labels = history.map((entry) => `${entry.month} ${entry.year}`);
    const systolic = history.map((entry) => entry.blood_pressure.systolic.value);
    const diastolic = history.map((entry) => entry.blood_pressure.diastolic.value);

    chartInstance.current = new Chart(ctx, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "Systolic",
            data: systolic,
            borderColor: "#e75480",
            backgroundColor: "#e75480",
            tension: 0.4,
          },
          {
            label: "Diastolic",
            data: diastolic,
            borderColor: "#7b68ee",
            backgroundColor: "#7b68ee",
            tension: 0.4,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false }, // remove legend
          title: {
            display: true,
            text: "Blood Pressure",
            align: "start",
          },
        },
        scales: {
          y: { beginAtZero: false },
        },
      },
    });
  }, [jessica]);

  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;
  if (!jessica) return <p>Loading Jessica's chart...</p>;

  // Get latest blood pressure entry for display
  const latestBP = jessica.diagnosis_history
    ? [...jessica.diagnosis_history].sort((a, b) => {
        if (a.year !== b.year) return b.year - a.year;
        const monthOrder: Record<string, number> = {
          january: 1,
          february: 2,
          march: 3,
          april: 4,
          may: 5,
          june: 6,
          july: 7,
          august: 8,
          september: 9,
          october: 10,
          november: 11,
          december: 12,
        };
        return monthOrder[b.month.toLowerCase()] - monthOrder[a.month.toLowerCase()];
      })[0]
    : null;

  return (
    <div style={{  backgroundColor:"#F4F0FE",display: "flex",width: "95%", margin: "20px 10px", gap: "20px" }}>
      {/* Chart on the left */}
      <div style={{ flex: 1 }}>
        <canvas ref={chartRef}></canvas>
      </div>

      {/* Blood pressure panel on the right */}
      {latestBP && (
        <div
          style={{
            width: "200px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-start",
            gap: "10px",
            fontFamily: "Arial",
          }}
        >
          <div>
          <span style={{ marginRight: '8px', color: '#e75480' }}>•</span><strong style={{color: '#e75480'}}>Systolic:</strong><br />{latestBP.blood_pressure.systolic.value}<br />
            {latestBP.blood_pressure.systolic.levels}
          </div>
          <div>
          <span style={{ marginRight: '8px', color: '#7b68ee' }}>•</span><strong style={{color: '#7b68ee'}}>Diastolic:</strong> <br />{latestBP.blood_pressure.diastolic.value}<br />
            {latestBP.blood_pressure.diastolic.levels}
          </div>
        </div>
      )}
    </div>
  );
}
