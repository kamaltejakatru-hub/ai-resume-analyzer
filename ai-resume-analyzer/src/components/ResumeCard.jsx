import "../styles/ResumeCard.css";

function ResumeCard({ resume }) {
  return (
    <div className="resume-card">
      <h2>{resume.fileName}</h2>

      <h3>ATS Score: {resume.score}%</h3>

      <div className="resume-skills">
        {resume.skills.map((skill, index) => (
          <span key={index}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default ResumeCard;