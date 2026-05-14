import { useContext } from "react";

import { ResumeContext } from "../context/ResumeContext";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";

import jsPDF from "jspdf";

import "../styles/Analysis.css";

function Analysis() {
  const { resumeData } = useContext(ResumeContext);

  if (!resumeData) {
    return (
      <div className="analysis-page">
        <h1>No Analysis Available</h1>
      </div>
    );
  }

  const chartData = [
  {
    name: "Detected",
    value: resumeData.skills.length,
  },
  {
    name: "Missing",
    value:
      resumeData.missingSkills.length,
  },
  ];

  const downloadReport = () => {
  const doc = new jsPDF();

  doc.text(
    "AI Resume Analysis Report",
    20,
    20
  );

  doc.text(
    `ATS Score: ${resumeData.score}%`,
    20,
    40
  );

  doc.text(
    `Skills: ${resumeData.skills.join(", ")}`,
    20,
    60
  );

  doc.text(
    `Suggestions: ${resumeData.suggestions.join(", ")}`,
    20,
    80
  );

  doc.save("resume-report.pdf");
  };

  return (
    <div className="analysis-page">
      <div className="analysis-card">
        <h1>Resume Analysis</h1>

        <h2>ATS Score: {resumeData.score}%</h2>

        <button
        className="download-btn"
        onClick={downloadReport}
        >
        Download Report
        </button>

        <div className="analysis-section">
          <h3>Detected Skills</h3>

          <div className="skills-box">
            {resumeData.skills.map((skill, index) => (
              <span key={index}>{skill}</span>
            ))}
          </div>
        </div>

        <div className="analysis-section">
          <h3>Missing Skills</h3>

          <div className="skills-box">
            {resumeData.missingSkills.map((skill, index) => (
              <span key={index}>{skill}</span>
            ))}
          </div>
        </div>

        <div className="analysis-section">
          <h3>Suggestions</h3>

          <ul>
            {resumeData.suggestions.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="analysis-section">
  <h3>Skills Analysis</h3>

  <PieChart width={300} height={300}>
    <Pie
      data={chartData}
      dataKey="value"
      outerRadius={100}
      fill="#8b5cf6"
      label
    >
      {chartData.map((entry, index) => (
          <Cell
          key={index}
          fill={
          index === 0
          ? "#8b5cf6"
          : "#06b6d4"
          }
          />
      ))}
    </Pie>

    <Tooltip />
    </PieChart>
    </div>
    </div>
  );
}

export default Analysis;