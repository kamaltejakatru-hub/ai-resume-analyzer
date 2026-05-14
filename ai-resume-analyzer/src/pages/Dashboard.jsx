// import { useContext } from "react";

// import { ResumeContext } from "../context/ResumeContext";

// import "../styles/Dashboard.css";

// function Dashboard() {
//   const { resumeData } = useContext(ResumeContext);

//   return (
//     <div className="dashboard-page">
//       <h1>AI Resume Dashboard</h1>

//       {resumeData ? (
//         <div className="dashboard-card">
//           <h2>{resumeData.fileName}</h2>

//           <h3>ATS Score: {resumeData.score}%</h3>

//           <div className="skills-box">
//             {resumeData.skills.map((skill, index) => (
//               <span key={index}>{skill}</span>
//             ))}
//           </div>
//         </div>

//         ) : (
//         <div className="empty-box">
//           <h2>No Resume Uploaded</h2>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Dashboard;

import { useContext } from "react";

import { ResumeContext } from "../context/ResumeContext";

import ResumeCard from "../components/ResumeCard";

import "../styles/Dashboard.css";

function Dashboard() {
  const {
    resumeData,
    resumeHistory,
  } = useContext(ResumeContext);

  return (
    <div className="dashboard-page">
      <h1>AI Resume Dashboard</h1>

      {resumeData ? (
        <>
          <div className="dashboard-card">
            <h2>{resumeData.fileName}</h2>

            <h3>
              ATS Score: {resumeData.score}%
            </h3>

            <div className="skills-box">
              {resumeData.skills.map(
                (skill, index) => (
                  <span key={index}>
                    {skill}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="history-section">
            <h2>
              Previous Resume Analysis
            </h2>

            {resumeHistory.map(
              (resume, index) => (
                <ResumeCard
                  key={index}
                  resume={resume}
                />
              )
            )}
          </div>
        </>
      ) : (
        <div className="empty-box">
          <h2>No Resume Uploaded</h2>
        </div>
      )}
    </div>
  );
}

export default Dashboard;