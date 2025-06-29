// import { useParams } from "react-router-dom";
// import { useGetJobByIdQuery } from "../jobsApi";
// import { useState } from "react";
// import jsPDF from "jspdf";

// import {
//   useUploadResumeMutation,
//   useGetResumesByJobQuery,
//   useAnalyzeResumeMutation,
//   useGenerateCoverLetterMutation, 
// } from "../resumeApi";
// import Layout from "../../../globalComponents/ui/Layout";
// import Input from "../../../globalComponents/ui/Input";
// import PrimaryButton from "../../../globalComponents/ui/PrimaryButton";
// import Card from "../../../globalComponents/ui/Card";
// import CoverLetterModal from "../components/CoverLetterModal"; 

// const JobDetails = () => {
//   const { id } = useParams<{ id: string }>();
//   const { data: job, error, isLoading } = useGetJobByIdQuery(id ?? "");
//   const [file, setFile] = useState<File | null>(null);
//   const [applicationError, setApplicationError] = useState<string | null>(null);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [analysisResult, setAnalysisResult] = useState<string | null>(null);

//   const [uploadResume] = useUploadResumeMutation();
//   const [analyzeResume, { isLoading: isAnalyzing }] = useAnalyzeResumeMutation();
//   const [generateCoverLetter] = useGenerateCoverLetterMutation();
//   const [coverLetter, setCoverLetter] = useState<string | null>(null); 
//   const [isCoverLetterOpen, setIsCoverLetterOpen] = useState(false); 
//   const [isSubmittingCoverLetter, setIsSubmittingCoverLetter] = useState(false);

//   const { data: resumes = [], refetch } = useGetResumesByJobQuery(id ?? "", { skip: !id });

//   const handleApply = async () => {
//     setIsSubmitting(true);
//     setApplicationError(null);

//     if (!file || !id) {
//       setApplicationError("יש להזין מזהה משרה ולבחור קובץ.");
//       setIsSubmitting(false);
//       return;
//     }

//     const formData = new FormData();
//     formData.append("file", file);
//     formData.append("jobId", id);

//     try {
//       await uploadResume(formData).unwrap();
//       refetch();
//     } catch (err) {
//       setApplicationError("שגיאה בהגשת המועמדות");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleAnalyze = async () => {
//     if (!file) {
//       setApplicationError("בחר קובץ לפני הניתוח");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("file", file);

//     try {
//       const result = await analyzeResume(formData).unwrap();
//       setAnalysisResult(result.analysis);
//     } catch (err) {
//       setApplicationError("שגיאה בניתוח הקובץ");
//     }
//   };

//   const handleGenerateCoverLetter = async () => {
//     if (!file || !id) {
//       setApplicationError("יש לבחור קובץ ומשרה.");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("file", file);
//     formData.append("jobId", id);

//     try {
//       setIsSubmittingCoverLetter(true);
//       const result = await generateCoverLetter(formData).unwrap();
//       setCoverLetter(result.content);
//       setIsCoverLetterOpen(true);
//     } catch {
//       setApplicationError("שגיאה ביצירת מכתב מקדים");
//     } finally {
//       setIsSubmittingCoverLetter(false);
//     }
//   };

//   if (isLoading) return <div>טוען...</div>;
//   if (error) return <div>שגיאה בשליפת משרה</div>;
//   if (!job) return <div>לא נמצאה משרה</div>;

//   return (
//     <Layout title="פרטי משרה">
//       <Card title={job.title} description={job.description}>
//         <p>{job.requirements}</p>

//         <div style={{ marginTop: '1rem' }}>
//           <Input
//             label="העלה קובץ קורות חיים"
//             value={file?.name || ""}
//             onChange={(e) => setFile(e.target.files?.[0] ?? null)}
//             placeholder="בחר קובץ"
//           />
//           <input
//             type="file"
//             onChange={(e) => setFile(e.target.files?.[0] ?? null)}
//             style={{ display: 'none' }}
//             id="resumeFile"
//           />
//         </div>

//         {applicationError && <div style={{ color: 'red' }}>{applicationError}</div>}

//         <div style={{ marginTop: '1rem' }}>
//           <PrimaryButton onClick={handleApply}>
//             {isSubmitting ? "מגיש..." : "הגש מועמדות"}
//           </PrimaryButton>

//           <div style={{ marginTop: '1rem' }}>
//             <PrimaryButton onClick={handleAnalyze}>
//               {isAnalyzing ? "מנתח..." : "נתח קורות חיים עם AI"}
//             </PrimaryButton>
//           </div>

//           <div style={{ marginTop: '1rem' }}>
//             <PrimaryButton onClick={handleGenerateCoverLetter} >
//               {isSubmittingCoverLetter ? "מייצר..." : "צור מכתב מקדים עם AI"}
//             </PrimaryButton>
//           </div>
//         </div>

//         {analysisResult && (
//           <div style={{ marginTop: '2rem', textAlign: 'right' }}>
//             <h3>תוצאות ניתוח:</h3>
//             <pre style={{ whiteSpace: "pre-wrap", textAlign: "right", direction: "rtl" }}>
//               {analysisResult}
//             </pre>
//           </div>
//         )}
//       </Card>

//       {isCoverLetterOpen && coverLetter && (
//         <CoverLetterModal
//           content={coverLetter}
//           onClose={() => setIsCoverLetterOpen(false)}
//           onChange={(newContent) => setCoverLetter(newContent)}
//           jobTitle={job.title}
//         />
//       )}
//     </Layout>
//   );
// };

// export default JobDetails;
import { useParams } from "react-router-dom";
import { useGetJobByIdQuery } from "../jobsApi";
import { useState } from "react";
import jsPDF from "jspdf";

import {
  useUploadResumeMutation,
  useGetResumesByJobQuery,
  useAnalyzeResumeMutation,

  useGenerateCoverLetterMutation, 

} from "../resumeApi";
import Layout from "../../../globalComponents/ui/Layout";
import Input from "../../../globalComponents/ui/Input";
import PrimaryButton from "../../../globalComponents/ui/PrimaryButton";
import Card from "../../../globalComponents/ui/Card";

import CoverLetterModal from "../components/CoverLetterModal"; 


const JobDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { data: job, error, isLoading } = useGetJobByIdQuery(id ?? "");
  const [file, setFile] = useState<File | null>(null);
  const [applicationError, setApplicationError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);

  const [uploadResume] = useUploadResumeMutation();
  const [analyzeResume, { isLoading: isAnalyzing }] = useAnalyzeResumeMutation();
  const [generateCoverLetter] = useGenerateCoverLetterMutation();

  const [coverLetter, setCoverLetter] = useState<string | null>(null); 
  const [isCoverLetterOpen, setIsCoverLetterOpen] = useState(false); 

  const [isSubmittingCoverLetter, setIsSubmittingCoverLetter] = useState(false);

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

  const handleAnalyze = async () => {
    if (!file) {
      setApplicationError("בחר קובץ לפני הניתוח");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const result = await analyzeResume(formData).unwrap();
      setAnalysisResult(result.analysis);
    } catch (err) {
      setApplicationError("שגיאה בניתוח הקובץ");
    }
  };

  const handleGenerateCoverLetter = async () => {
    if (!file || !id) {
      setApplicationError("יש לבחור קובץ ומשרה.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("jobId", id);

    try {
      setIsSubmittingCoverLetter(true);
      const result = await generateCoverLetter(formData).unwrap();
      setCoverLetter(result.content);

      setIsCoverLetterOpen(true);

    } catch {
      setApplicationError("שגיאה ביצירת מכתב מקדים");
    } finally {
      setIsSubmittingCoverLetter(false);
    }
  };

  if (isLoading) return <div>טוען...</div>;
  if (error) return <div>שגיאה בשליפת משרה</div>;
  if (!job) return <div>לא נמצאה משרה</div>;

  return (
    <Layout title="פרטי משרה">
      <Card title={job.title} description={job.description}>
        <p>{job.requirements}</p>

        <div style={{ marginTop: '1rem' }}>
          <Input
            label="העלה קובץ קורות חיים"
            value={file?.name || ""}
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            placeholder="בחר קובץ"
          />
          <input
            type="file"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            style={{ display: 'none' }}
            id="resumeFile"
          />
        </div>

        {applicationError && <div style={{ color: 'red' }}>{applicationError}</div>}

        <div style={{ marginTop: '1rem' }}>
          <PrimaryButton onClick={handleApply}>
            {isSubmitting ? "מגיש..." : "הגש מועמדות"}
          </PrimaryButton>

          <div style={{ marginTop: '1rem' }}>
            <PrimaryButton onClick={handleAnalyze}>
              {isAnalyzing ? "מנתח..." : "נתח קורות חיים עם AI"}
            </PrimaryButton>
          </div>

          {/* <div style={{ marginTop: '1rem' }}>

            <PrimaryButton onClick={handleGenerateCoverLetter} >

              {isSubmittingCoverLetter ? "מייצר..." : "צור מכתב מקדים עם AI"}
            </PrimaryButton>
          </div> */}
          <button onClick={handleGenerateCoverLetter}> handleGenerateCoverLetter </button>
        </div>

        {analysisResult && (
          <div style={{ marginTop: '2rem', textAlign: 'right' }}>
            <h3>תוצאות ניתוח:</h3>
            <pre style={{ whiteSpace: "pre-wrap", textAlign: "right", direction: "rtl" }}>
              {analysisResult}
            </pre>
          </div>
        )}
      </Card>

      {isCoverLetterOpen && coverLetter && (
        <CoverLetterModal
          content={coverLetter}
          onClose={() => setIsCoverLetterOpen(false)}
          onChange={(newContent) => setCoverLetter(newContent)}
          jobTitle={job.title}
        />
      )}
    </Layout>
  );
};

export default JobDetails;
