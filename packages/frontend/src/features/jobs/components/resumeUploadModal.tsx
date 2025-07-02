
import React, { useState } from "react";

interface Props {
  onClose: () => void;
  onJobsSuggested: (jobs: any[]) => void; // תתאימי לפי סוג המשרות שלך
}

const ResumeUploadModal: React.FC<Props> = ({ onClose, onJobsSuggested }) => {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [wantsEmail, setWantsEmail] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("wantsEmail", wantsEmail ? "true" : "false");

      // שימי לב לנתיב: פה לפי הקוד שלך זה '/upload'
      const response = await fetch("/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const err = await response.json();
        alert("אירעה שגיאה: " + (err.message || "לא ידוע"));
        setLoading(false);
        return;
      }

      const result = await response.json();
      onJobsSuggested(result.jobs || []);
    } catch (error) {
      console.error(error);
      alert("אירעה שגיאה בתהליך ההעלאה");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          background: "white",
          borderRadius: "16px",
          width: "90%",
          maxWidth: "500px",
          padding: "0",
          position: "relative",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
        }}
      >
        <div
          style={{
            background: "#e83e8c",
            borderRadius: "16px 16px 0 0",
            padding: "20px",
            textAlign: "center",
            position: "relative",
          }}
        >
          <button
            onClick={onClose}
            style={{
              position: "absolute",
              top: "15px",
              right: "15px",
              background: "rgba(255,255,255,0.2)",
              border: "none",
              borderRadius: "50%",
              width: "30px",
              height: "30px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ✕
          </button>
          <h2 style={{ color: "white", margin: 0 }}>משרות</h2>
        </div>

        <div style={{ padding: "30px 20px" }}>
          <h3
            style={{
              textAlign: "center",
              color: "#e83e8c",
              fontSize: "18px",
              marginBottom: "20px",
              fontWeight: "600",
            }}
          >
            העלאת קובץ קורות חיים
          </h3>

          <div
            onClick={() => document.getElementById("fileInput")?.click()}
            style={{
              border: "2px dashed #e83e8c",
              borderRadius: "12px",
              padding: "40px 20px",
              textAlign: "center",
              marginBottom: "20px",
              background: "#fdf2f8",
              cursor: "pointer",
            }}
          >
            <div style={{ color: "#e83e8c", fontSize: "16px", fontWeight: 500 }}>
              {file ? file.name : "לחץ או גרור כאן קובץ קו'ח (.pdf, .doc, .docx)"}
            </div>
          </div>

          <input
            id="fileInput"
            type="file"
            onChange={handleFileChange}
            accept=".pdf,.doc,.docx"
            style={{ display: "none" }}
          />

          <div
            style={{
              marginBottom: "25px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "14px",
            }}
          >
            <input
              type="checkbox"
              id="emailCheckbox"
              checked={wantsEmail}
              onChange={(e) => setWantsEmail(e.target.checked)}
              style={{
                width: "18px",
                height: "18px",
                accentColor: "#e83e8c",
              }}
            />
            <label htmlFor="emailCheckbox" style={{ color: "#666" }}>
              אני רוצה לקבל הצעות למייל פעם בשבוע
            </label>
          </div>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <button
              onClick={handleUpload}
              disabled={loading || !file}
              style={{
                padding: "12px 24px",
                background: loading || !file ? "#d1d5db" : "#e83e8c",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: loading || !file ? "not-allowed" : "pointer",
              }}
            >
              {loading ? "מעלה..." : "מצא לי משרות מתאימות"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeUploadModal;
