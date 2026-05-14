import { createContext, useState } from "react";

export const ResumeContext = createContext();

export const ResumeProvider = ({ children }) => {
  const [resumeData, setResumeData] = useState(
    JSON.parse(localStorage.getItem("resume")) || null
  );

  const [resumeHistory, setResumeHistory] = useState(
    JSON.parse(localStorage.getItem("resumeHistory")) || []
  );

  const analyzeResume = (fileName, text) => {
    const lowerText = text.toLowerCase();

    const allSkills = [
      "html",
      "css",
      "javascript",
      "react",
      "react js",
      "bootstrap",
      "tailwind",
      "node",
      "mongodb",
      "mysql",
      "python",
      "java",
      "c",
      "git",
      "github",
      "api",
      "ai",
    ];

    const detectedSkills = allSkills.filter(
    (skill) => {
    const regex = new RegExp(
      `\\b${skill}\\b`,
      "i"
    );

    return regex.test(lowerText);
    }
    );

    const missingSkills = allSkills.filter(
    (skill) => {
    const regex = new RegExp(
      `\\b${skill}\\b`,
      "i"
    );

    return !regex.test(lowerText);
    }
    );

    const hasProjects =
      lowerText.includes("project");

    const hasExperience =
      lowerText.includes("experience");

    const hasGithub =
      lowerText.includes("github");

    const hasLinkedin =
      lowerText.includes("linkedin");

    const hasEducation =
      lowerText.includes("education");

    const hasSkills =
      lowerText.includes("skills");

    if (
      !hasEducation &&
      !hasSkills &&
      detectedSkills.length < 2
    ) {
      return {
        success: false,
        message:
          "This Does Not Appear To Be A Valid Resume",
      };
    }

    let score = 40;

    score += detectedSkills.length * 4;

    if (hasProjects) score += 10;

    if (hasExperience) score += 10;

    if (hasGithub) score += 5;

    if (hasLinkedin) score += 5;

    if (score > 92) {
    score = 92;
    }

    const suggestions = [];

    if (!hasProjects) {
      suggestions.push(
        "Add Projects Section"
      );
    }

    if (!hasExperience) {
      suggestions.push(
        "Add Experience Details"
      );
    }

    if (!hasGithub) {
      suggestions.push(
        "Add GitHub Profile"
      );
    }

    if (!hasLinkedin) {
      suggestions.push(
        "Add LinkedIn Profile"
      );
    }

    if (detectedSkills.length < 5) {
      suggestions.push(
        "Add More Technical Skills"
      );
    }

    if (suggestions.length === 0) {
    suggestions.push(
    "Resume Looks Strong. Consider Adding More Industry Keywords"
    );
    }

    const result = {
      fileName,
      score,
      skills: detectedSkills,
      missingSkills,
      suggestions,
    };

    setResumeData(result);

    localStorage.setItem(
      "resume",
      JSON.stringify(result)
    );

  setResumeHistory((prevHistory) => {
  const filteredHistory =
  resumeHistory.filter(
    (item) =>
      item.fileName !== result.fileName
  );

const updatedHistory = [
  result,
  ...filteredHistory,
];

  localStorage.setItem(
    "resumeHistory",
    JSON.stringify(updatedHistory)
  );

  return updatedHistory;
  });

    return {
      success: true,
    };
  };

  return (
    <ResumeContext.Provider
      value={{
        resumeData,
        analyzeResume,
        resumeHistory,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
};