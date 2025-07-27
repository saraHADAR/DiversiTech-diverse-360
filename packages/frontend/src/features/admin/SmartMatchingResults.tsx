import React from "react";
import { useGetMatchingCandidatesQuery } from "../admin/jobsAdmin/adminJobsApi";

interface Props {
  jobId: string;
  onClose: () => void;
}

const SmartMatchingResults: React.FC<Props> = ({ jobId, onClose }) => {
  const { data, isLoading, error } = useGetMatchingCandidatesQuery(jobId);

  return (
    <div style={{
      marginTop: "30px",
      padding: "20px",
      backgroundColor: "#f8f9fa",
      borderRadius: "12px",
      maxWidth: "700px",
      marginInline: "auto"
    }}>
      <h3>מועמדים מתאימים למשרה</h3>
      <button onClick={onClose}>❌ סגור</button>

      {isLoading && <p>טוען...</p>}
      {error && <p style={{ color: "red" }}>שגיאה בטעינת התאמות</p>}

      {data && data.length > 0 ? (
        <table style={{ width: "100%", marginTop: "10px" }}>
          <thead>
            <tr>
              <th>ציון התאמה</th>
              <th>קובץ</th>
            </tr>
          </thead>
          <tbody>
            {data.map((match) => (
              <tr key={match.id}>
                <td>{(match.score * 100).toFixed(2)}%</td>
                <td>
                  <a
                    href={match.resumeUrl}
                    download={`resume_${match.id}.pdf`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    הורד קובץ
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        !isLoading && <p>לא נמצאו מועמדים תואמים</p>
      )}
    </div>
  );
};

export default SmartMatchingResults;
