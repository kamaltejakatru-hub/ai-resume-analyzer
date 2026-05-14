import { useState, useContext } from "react";

import { useNavigate } from "react-router-dom";

import { toast } from "react-toastify";

import { ResumeContext } from "../context/ResumeContext";

import Loader from "../components/Loader";

import * as pdfjsLib from "pdfjs-dist";

import pdfWorker from "pdfjs-dist/build/pdf.worker.min?url";

import "../styles/Upload.css";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

function UploadResume() {
  const [file, setFile] = useState(null);

  const [loading, setLoading] = useState(false);

  const { analyzeResume } = useContext(ResumeContext);

  const navigate = useNavigate();

  const handleUpload = async () => {
    if (!file) {
      toast.error("Please Upload Resume");

      return;
    }

    const fileType = file.type;

    if (
      fileType ===
        "application/msword" ||

      fileType ===
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      toast.warning(
        "Word Documents Are Not Supported Properly. Please Upload PDF Resume"
      );

      return;
    }

    if (fileType !== "application/pdf") {
      toast.error(
        "Only PDF Resume Is Supported"
      );

      return;
    }

    try {
      const reader = new FileReader();

      setLoading(true);

      reader.onload = async (event) => {
        try {
          const typedArray = new Uint8Array(
            event.target.result
          );

          const pdf =
            await pdfjsLib.getDocument(
              typedArray
            ).promise;

          let text = "";

          for (
            let i = 1;
            i <= pdf.numPages;
            i++
          ) {
            const page =
              await pdf.getPage(i);

            const content =
              await page.getTextContent();

            const strings =
              content.items.map(
                (item) => item.str
              );

            text += strings.join(" ");
          }

          const result = analyzeResume(
          file.name,
          text
          );

          if (!result.success) {
          toast.error(result.message);

          setLoading(false);

          return;
          }

          toast.success(
            "Resume Analyzed Successfully"
          );

          setLoading(false);

          navigate("/analysis");
        } catch (error) {
        toast.error(
        "Unable To Read PDF Resume"
        );

        setLoading(false);

        console.log(error);
      }
      };

      reader.readAsArrayBuffer(file);
    } catch (error) {
      toast.error(
      "Something Went Wrong"
      );

      setLoading(false);

      console.log(error);
      }
      };

  if (loading) {
  return <Loader />;
  }

  return (
    <div className="upload-page">
      <div className="upload-card">
        <h1>Upload Resume</h1>

        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) =>
            setFile(e.target.files[0])
          }
        />

        <button onClick={handleUpload}>
          Analyze Resume
        </button>
      </div>
    </div>
  );
}

export default UploadResume;