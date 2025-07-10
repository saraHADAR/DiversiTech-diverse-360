import React, { useState, useRef, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
  useUploadResumeMutation,
  useAnalyzeResumeMutation,
  useGenerateCoverLetterMutation,
  ResumeAnalysisResult, // ייבוא ה-interface החדש
} from '../resumeApi';

import { useGetJobByIdQuery } from '../jobsApi';
import CoverLetterModal from './CoverLetterModal';
import { Job } from '../../../types/jobsTypes'; // ** ייבוא Job interface מכאן **

type JobWebsiteProps = {
  id: string;
};

// ** הסרנו את interface JobOffer מכאן **
// מעכשיו נשתמש ב-Job interface המיובא מ-../../types/jobsTypes

const JobWebsite = ({ id }: JobWebsiteProps) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [analyzeSuccess, setAnalyzeSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<ResumeAnalysisResult | null>(null); 
  const resultRef = useRef<HTMLDivElement>(null);
  const [generatingCoverLetter, setGeneratingCoverLetter] = useState(false);
  const [coverLetter, setCoverLetter] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  // שינוי כאן: matchedJobs יהיה כעת מערך של Job
  const [matchedJobs, setMatchedJobs] = useState<Job[]>([]); 

  const [uploadResume] = useUploadResumeMutation();
  const [analyzeResume] = useAnalyzeResumeMutation();
  const [generateCoverLetter] = useGenerateCoverLetterMutation();

  const {
    data: job,
    isLoading,
    isError,
  } = useGetJobByIdQuery(id!, { skip: !id });

  useEffect(() => {
    if (analyzeSuccess && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [analyzeSuccess]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setUploadSuccess(false);
      setAnalyzeSuccess(false);
      setError(null);
      setAnalysisResult(null); 
      setCoverLetter(null);
      setMatchedJobs([]); 
    }
  };

  const handleAnalyzeAndMatch = async () => {
    if (!selectedFile) {
      setError('נא לבחור קובץ');
      return;
    }

    setUploading(true); 
    setAnalyzing(true); 
    setError(null);
    setUploadSuccess(false);
    setAnalyzeSuccess(false);
    setMatchedJobs([]); 
    setAnalysisResult(null);

    try {
      // שלב 1: העלאת הקובץ ל-Supabase וקבלת ה-resumeId
      const uploadFormData = new FormData();
      uploadFormData.append('file', selectedFile);
      // אם את רוצה לקשר את קורות החיים למשרה ספציפית כבר בהעלאה, שלחי גם את job_id
      // uploadFormData.append('job_id', id); // אם ה-uploadResume שלך דורש job_id

      const uploadRes = await uploadResume(uploadFormData).unwrap();
      setUploadSuccess(true);
      console.log('File uploaded successfully:', uploadRes.file_path);

      // חילוץ ה-resumeId מתוך ה-file_path
      // ה-file_path הוא בפורמט: resumes/{jobId}/{fileId}.{extension}
      // אז ה-fileId הוא ה-resumeId
      const pathParts = uploadRes.file_path.split('/');
      const fileNameWithExtension = pathParts[pathParts.length - 1];
      const resumeId = fileNameWithExtension.split('.')[0];
      
      if (!resumeId) {
          throw new Error("לא ניתן לחלץ מזהה קורות חיים מהנתיב.");
      }
      console.log('Extracted Resume ID:', resumeId);

      // שלב 2: שליחת הקובץ לניתוח יחד עם ה-resumeId
      const analyzeFormData = new FormData();
      analyzeFormData.append('file', selectedFile);
      analyzeFormData.append('resumeId', resumeId); // שליחת ה-resumeId לבקאנד
      // אם יש לך user_id, שלחי גם אותו:
      // analyzeFormData.append('userId', currentUser.id); // דוגמה: אם יש לך משתמש מחובר

      const analysisRes = await analyzeResume(analyzeFormData).unwrap();
      setAnalysisResult(analysisRes.analysis); 
      setMatchedJobs(analysisRes.matchedJobs); // קבלת המשרות המותאמות מהבקאנד
      setAnalyzeSuccess(true);

    } catch (err) {
      console.error(err);
      setError('שגיאה בתהליך הניתוח וההתאמה. אנא וודא שהקובץ תקין.');
      // אם השגיאה מגיעה מ-RTK Query, היא עשויה להיות עם originalStatus ו-data
      if ((err as any).originalStatus) {
          setError(`שגיאה: ${(err as any).originalStatus} - ${(err as any).data?.message || JSON.stringify((err as any).data)}`);
      }
    }

    setUploading(false);
    setAnalyzing(false);
  };

  const handleUploadOnly = async () => { // פונקציה זו היא כפתור "שלח קובץ למשרה" המקורי
    if (!selectedFile || !id) {
      setError('יש לבחור קובץ וקיים מזהה משרה');
      return;
    }

    setUploading(true);
    setError(null);
    setUploadSuccess(false);

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('job_id', id);

      await uploadResume(formData).unwrap();
      setUploadSuccess(true);
    } catch (err) {
      console.error(err);
      setError('שגיאה בהעלאת הקובץ');
    }

    setUploading(false);
  };


  const handleGenerateCoverLetter = async () => {
    if (!selectedFile || !id) {
      setError('נא לבחור קובץ ומשרה.');
      return;
    }
    setGeneratingCoverLetter(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('job_id', id);

      const res = await generateCoverLetter(formData).unwrap();
      setCoverLetter(res.content);
      setIsModalOpen(true);
    } catch (err) {
      console.error(err);
      setError('שגיאה ביצירת מכתב מקדים');
    }

    setGeneratingCoverLetter(false);
  };

  return (
    <div style={{ padding: '1rem', maxWidth: '800px', margin: '0 auto', textAlign: 'center', direction: 'rtl' }}>
      <h2 style={{ color: '#d0006f' }}>פרטי משרה</h2>
      {isLoading && <p>טוען פרטי משרה...</p>}
      {isError && <p style={{ color: 'red' }}>שגיאה בטעינת פרטי המשרה</p>}
      {job && (
        <div style={{ marginBottom: '2rem', textAlign: 'right' }}>
          <h3>{job.title}</h3>
          <p><strong>מיקום:</strong> {job.location}</p>
          <p><strong>דרישות:</strong> {job.requirements}</p>
        </div>
      )}

      <div style={{ marginBottom: '1rem' }}>
        <h4>העלאת קובץ קורות חיים</h4>
        <input 
          type="file" 
          accept=".pdf,.doc,.docx"
          onChange={handleFileChange}
        />
      </div>

      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1rem', flexWrap: 'wrap' }}>
        <button
          onClick={handleAnalyzeAndMatch} // כפתור זה יבצע את כל התהליך
          disabled={analyzing || uploading || !selectedFile}
          style={{
            backgroundColor: '#d0006f',
            color: 'white',
            padding: '0.6rem 1.2rem',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            flexGrow: 1,
            minWidth: '150px'
          }}
        >
          {(analyzing || uploading) ? 'מנתח ומחפש...' : 'נתח קובץ והתאם משרות'}
        </button>

        <button
          onClick={handleGenerateCoverLetter}
          disabled={generatingCoverLetter || !selectedFile}
          style={{
            backgroundColor: '#d0006f',
            color: 'white',
            padding: '0.6rem 1.2rem',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            flexGrow: 1,
            minWidth: '150px'
          }}
        >
          {generatingCoverLetter ? 'מייצר...' : 'צור מכתב מקדים עם AI'}
        </button>

        <button
          onClick={handleUploadOnly} // הכפתור המקורי של העלאה בלבד
          disabled={uploading || !selectedFile}
          style={{
            backgroundColor: '#d0006f',
            color: 'white',
            padding: '0.6rem 1.2rem',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            flexGrow: 1,
            minWidth: '150px'
          }}
        >
          {uploading ? 'מעלה...' : 'שלח קובץ למשרה'}
        </button>
      </div>

      {analyzeSuccess && (
        <p style={{ color: '#d0006f', marginTop: '1rem' }}>
          הניתוח וההתאמה הסתיימו בהצלחה!
        </p>
      )}

      {uploadSuccess && (
        <p style={{ color: '#d0006f', marginTop: '1rem' }}>
          הקובץ הועלה בהצלחה!
        </p>
      )}

      {error && (
        <p style={{ color: 'red', marginTop: '1rem' }}>{error}</p>
      )}

      {/* הצגת תוצאות הניתוח מה-AI */}
      {analysisResult && (
        <div
          ref={resultRef}
          style={{
            marginTop: '2rem',
            textAlign: 'right',
            background: '#f5f5f5',
            padding: '1rem',
            borderRadius: '8px',
            direction: 'rtl',
            fontFamily: 'Arial, sans-serif',
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
            border: '1px solid #ddd'
          }}
        >
          <h4 style={{ marginBottom: '1rem', color: '#333' }}>תוצאה מפורטת מה-AI:</h4>
          {/* מציג את אובייקט ה-JSON בפורמט קריא */}
          <pre style={{ textAlign: 'left', direction: 'ltr', overflowX: 'auto' }}>
            {JSON.stringify(analysisResult, null, 2)}
          </pre>
          
          {/* דוגמה להצגת נתונים ספציפיים מתוך ה-JSON */}
          <h5 style={{ marginTop: '1.5rem', color: '#555' }}>כישורים טכניים שזוהו:</h5>
          <p>{analysisResult.skills?.technical?.join(', ') || 'לא זוהו'}</p>
          
          <h5 style={{ marginTop: '1rem', color: '#555' }}>פידבק כללי:</h5>
          <p>{analysisResult.overall_feedback?.structure_clarity || 'אין פידבק מבנה'}</p>
          <p><strong>התאמה לפיתוח תוכנה:</strong> {analysisResult.overall_feedback?.suitability_for_software_dev || 'לא צוין'}</p>
        </div>
      )}

      {/* הצגת משרות מותאמות */}
      {matchedJobs.length > 0 && (
        <div style={{ marginTop: '2rem', textAlign: 'right', borderTop: '1px solid #eee', paddingTop: '2rem' }}>
          <h3 style={{ color: '#d0006f' }}>משרות מומלצות עבורך:</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {matchedJobs.map(job => (
              <li key={job.id} style={{ 
                background: '#fff', 
                border: '1px solid #ddd', 
                borderRadius: '8px', 
                marginBottom: '1rem', 
                padding: '1rem', 
                textAlign: 'right' 
              }}>
                <h4 style={{ color: '#333', marginBottom: '0.5rem' }}>{job.title}</h4>
                <p><strong>מיקום:</strong> {job.location}</p>
                <p><strong>תיאור:</strong> {job.description}</p>
                <p><strong>כישורים נדרשים:</strong> {job.skills_required?.join(', ') || 'לא צוינו'}</p>
                <p><strong>רמת ניסיון:</strong> {job.experience_level || 'לא צוינה'}</p>
                <a 
                  href={job.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  style={{ 
                    display: 'inline-block', 
                    marginTop: '1rem', 
                    backgroundColor: '#d0006f', 
                    color: 'white', 
                    padding: '0.5rem 1rem', 
                    borderRadius: '4px', 
                    textDecoration: 'none' 
                  }}
                >
                  הגש מועמדות
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {matchedJobs.length === 0 && analysisResult && analyzeSuccess && (
        <div style={{ marginTop: '2rem', textAlign: 'center', color: '#555' }}>
          <p>לא נמצאו משרות מתאימות על בסיס הניתוח.</p>
        </div>
      )}

      {isModalOpen && coverLetter && (
        <CoverLetterModal
          content={coverLetter}
          onClose={() => setIsModalOpen(false)}
          onChange={(newContent) => setCoverLetter(newContent)}
          jobTitle="מכתב מקדים"
        />
      )}
    </div>
  );
};

export default JobWebsite;
