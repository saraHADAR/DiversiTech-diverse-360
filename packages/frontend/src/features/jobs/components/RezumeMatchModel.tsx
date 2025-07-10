import React, { useState, useRef, useEffect } from 'react';
import {
  useUploadResumeMutation,
  useAnalyzeResumeMutation,
  ResumeAnalysisResult,
} from '../resumeApi';
import { Job } from '../../../types/jobsTypes';

interface ResumeMatchModalProps {
  onClose: () => void;
  onJobsSuggested: (jobs: Job[]) => void;
}

const ResumeMatchModal: React.FC<ResumeMatchModalProps> = ({ onClose, onJobsSuggested }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [analyzeSuccess, setAnalyzeSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<ResumeAnalysisResult | null>(null); 
  const resultRef = useRef<HTMLDivElement>(null);
  const [matchedJobs, setMatchedJobs] = useState<Job[]>([]); 

  const [uploadResume] = useUploadResumeMutation();
  const [analyzeResume] = useAnalyzeResumeMutation();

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
      const uploadFormData = new FormData();
      uploadFormData.append('file', selectedFile);
      const genericJobId = "00000000-0000-0000-0000-000000000000"; 
      uploadFormData.append('job_id', genericJobId); 

      const uploadRes = await uploadResume(uploadFormData).unwrap();
      setUploadSuccess(true);
      console.log('File uploaded successfully:', uploadRes.file_path);

      const pathParts = uploadRes.file_path.split('/');
      const fileNameWithExtension = pathParts[pathParts.length - 1];
      const resumeId = fileNameWithExtension.split('.')[0];
      
      if (!resumeId) {
          throw new Error("לא ניתן לחלץ מזהה קורות חיים מהנתיב.");
      }
      console.log('Extracted Resume ID:', resumeId);

      const analyzeFormData = new FormData();
      analyzeFormData.append('file', selectedFile);
      analyzeFormData.append('resumeId', resumeId); 

      const analysisRes = await analyzeResume(analyzeFormData).unwrap();
      setAnalysisResult(analysisRes.analysis); 
      setMatchedJobs(analysisRes.matchedJobs); 
      setAnalyzeSuccess(true);

      onJobsSuggested(analysisRes.matchedJobs);

    } catch (err) {
      console.error(err);
      setError('שגיאה בתהליך הניתוח וההתאמה. אנא וודא שהקובץ תקין.');
      if ((err as any).originalStatus) {
          setError(`שגיאה: ${(err as any).originalStatus} - ${(err as any).data?.message || JSON.stringify((err as any).data)}`);
      }
    }

    setUploading(false);
    setAnalyzing(false);
  };

  const handleUploadOnly = async () => { 
    if (!selectedFile) {
      setError('יש לבחור קובץ');
      return;
    }

    setUploading(true);
    setError(null);
    setUploadSuccess(false);

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      const genericJobId = "00000000-0000-0000-0000-000000000000"; 
      formData.append('job_id', genericJobId); 

      await uploadResume(formData).unwrap();
      setUploadSuccess(true);
    } catch (err) {
      console.error(err);
      setError('שגיאה בהעלאת הקובץ');
    }

    setUploading(false);
  };

  return (
    <div style={{ 
      padding: '1.5rem', 
      maxWidth: '700px', 
      margin: '0 auto', 
      textAlign: 'center', 
      direction: 'rtl',
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 8px 30px rgba(0,0,0,0.1)',
      position: 'relative'
    }}>
      <button 
        onClick={onClose} 
        style={{ 
          position: 'absolute', 
          top: '15px', 
          right: '15px', 
          background: 'none', 
          border: 'none', 
          fontSize: '1.5rem', 
          cursor: 'pointer',
          color: '#555'
        }}
      >
        &times;
      </button>
      <h2 style={{ color: '#d0006f', marginBottom: '1.5rem' }}>התאמת משרות לפי קורות חיים</h2>

      <div style={{ marginBottom: '1.5rem', border: '1px dashed #ccc', padding: '1rem', borderRadius: '8px' }}>
        <h4>העלה את קורות החיים שלך (PDF/DOCX)</h4>
        <input 
          type="file" 
          accept=".pdf,.doc,.docx"
          onChange={handleFileChange}
          style={{ display: 'block', margin: '1rem auto' }}
        />
        <button
          onClick={handleAnalyzeAndMatch}
          disabled={analyzing || uploading || !selectedFile}
          style={{
            backgroundColor: '#d0006f',
            color: 'white',
            padding: '0.8rem 1.5rem',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: 'bold',
            transition: 'background-color 0.3s ease'
          }}
        >
          {(analyzing || uploading) ? 'מנתח ומחפש...' : 'נתח והתאם משרות'}
        </button>
      </div>

      {error && (
        <p style={{ color: 'red', marginTop: '1rem' }}>{error}</p>
      )}

      {(analyzing || uploading) && (
        <p style={{ color: '#555', marginTop: '1rem' }}>
          אנא המתן, המערכת מנתחת את קורות החיים שלך ומחפשת משרות מתאימות...
        </p>
      )}

      {analyzeSuccess && (
        <p style={{ color: '#d0006f', marginTop: '1rem', fontWeight: 'bold' }}>
          הניתוח וההתאמה הסתיימו בהצלחה!
        </p>
      )}

      {analysisResult && (
        <div
          ref={resultRef}
          style={{
            marginTop: '2rem',
            textAlign: 'right',
            background: '#fcfcfc',
            padding: '1rem',
            borderRadius: '8px',
            direction: 'rtl',
            fontFamily: 'Arial, sans-serif',
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
            border: '1px solid #eee'
          }}
        >
          <h4 style={{ marginBottom: '1rem', color: '#333' }}>תוצאה מפורטת מה-AI:</h4>
          <pre style={{ textAlign: 'left', direction: 'ltr', overflowX: 'auto', fontSize: '0.85rem', color: '#444' }}>
            {JSON.stringify(analysisResult, null, 2)}
          </pre>
          
          <h5 style={{ marginTop: '1.5rem', color: '#555' }}>כישורים טכניים שזוהו:</h5>
          <p style={{ fontSize: '0.9rem', color: '#666' }}>{analysisResult.skills?.technical?.join(', ') || 'לא זוהו'}</p>
          
          <h5 style={{ marginTop: '1rem', color: '#555' }}>פידבק כללי:</h5>
          <p style={{ fontSize: '0.9rem', color: '#666' }}>{analysisResult.overall_feedback?.structure_clarity || 'אין פידבק מבנה'}</p>
          <p style={{ fontSize: '0.9rem', color: '#666' }}><strong>התאמה לפיתוח תוכנה:</strong> {analysisResult.overall_feedback?.suitability_for_software_dev || 'לא צוין'}</p>
        </div>
      )}

      {analyzeSuccess && matchedJobs.length > 0 && (
        <p style={{ color: '#d0006f', marginTop: '1.5rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
          נמצאו {matchedJobs.length} משרות מתאימות! הן מוצגות כעת בלוח המשרות.
        </p>
      )}

      {analyzeSuccess && matchedJobs.length === 0 && (
        <p style={{ color: '#555', marginTop: '1.5rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
          לא נמצאו משרות מתאימות על בסיס הניתוח. נסי לשנות את קורות החיים או לבדוק משרות אחרות.
        </p>
      )}
    </div>
  );
};

export default ResumeMatchModal;
