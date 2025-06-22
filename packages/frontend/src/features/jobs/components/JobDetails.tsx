// 📁 /frontend/src/App.tsx (משולב עם הצגת פרטי משרה וטופס העלאה)
import { useParams } from "react-router-dom";
import { useGetJobByIdQuery } from "../jobsApi";
import { useState } from "react";
import { useUploadResumeMutation, useGetResumesByJobQuery } from "../resumeApi";

const JobDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { data: job, error, isLoading } = useGetJobByIdQuery(id ?? "");
  const [file, setFile] = useState<File | null>(null);
  const [applicationError, setApplicationError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [uploadResume] = useUploadResumeMutation();
  const { data: resumes = [], refetch } = useGetResumesByJobQuery(id ?? "", { skip: !id });

  const handleApply = async () => {
    setIsSubmitting(true);
    setApplicationError(null);

    if (!file || !id) {
      setApplicationError("יש להזין מזהה משרה ולבחור קובץ.");
      setIsSubmitting(false);
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("jobId", id);

    try {
      await uploadResume(formData).unwrap();
      refetch();
    } catch (err) {
      setApplicationError("שגיאה בהגשת המועמדות");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) return <div>טוען...</div>;
  if (error) return <div>שגיאה בשליפת משרה</div>;
  if (!job) return <div>לא נמצאה משרה</div>;

  return (
    <div className="p-8 space-y-4">
      <h2 className="text-xl font-bold">{job.title}</h2>
      <p>{job.description}</p>
      <p>{job.requirements}</p>

      <input type="file" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
      {applicationError && <div style={{ color: 'red' }}>{applicationError}</div>}
      <button onClick={handleApply} disabled={isSubmitting} className="bg-blue-500 text-white px-4 py-2 rounded">
        {isSubmitting ? "מגיש..." : "הגש מועמדות"}
      </button>
    </div>
  );
};

export default JobDetails;
