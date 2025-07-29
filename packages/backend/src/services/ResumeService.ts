import { Request } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { supabase } from '../config/supabaseConfig';
import { uploadFile, deleteFile, downloadFile } from './supabaseUploadIntoStorageService';
import { Resume } from '../models/ResumeModel'; // כאן מוגדר הטייפ
import { log } from 'node:console';

const BUCKET_NAME = 'user-files-uploads';

export const handleUpload = async (req: Request) => {
  console.log("----------- Starting file upload -----------");
  const file = req.file;
  const jobId = req.body.job_id;
  const userName = req.body.user_name || 'Anonymous'; // הוספנו לקבל שם משתמש
  const userEmail = req.body.user_email || 'anonymous@example.com'; // הוספנו לקבל אימייל משתמש

  if (!file || !jobId) {
    throw new Error("חסר קובץ או מזהה משרה");
  }

  const fileId = uuidv4();
  const extension = file.originalname.split('.').pop();
  const filePath = `resumes/${jobId}/${fileId}.${extension}`;
try {
  console.log("📥 Uploading file to Supabase:", filePath);
  await uploadFile(BUCKET_NAME, filePath, file.buffer, file.mimetype);
  console.log("----------- File uploaded successfully -----------");
} catch (e) {
  console.error("❌ Error in uploadFile:", e);
}

  // יצירת רשומה בהתאם לטיפוס Resume, כולל שם ואימייל
  const newResume: Resume = {
    id: fileId,
    job_id: jobId,
    file_path: filePath,
    uploaded_at: new Date().toISOString(),
    user_name: userName, // שמירת שם המשתמש
    user_email: userEmail, // שמירת אימייל המשתמש
  };

  try {
  const { error } = await supabase.from('resumes').insert([newResume]);
  if (error) throw error;
  console.log("✅ Resume inserted into DB");
} catch (e) {
  console.error("❌ Error inserting resume:", e);
}
  return { file_path: filePath };
};

export const handleDelete = async (filePath: string) => {
  if (!filePath) throw new Error("לא נשלח path");
  await deleteFile(BUCKET_NAME, filePath);
};

export const handleDownload = async (filePath: string) => {
  if (!filePath) throw new Error("לא נשלח path");
  return await downloadFile(BUCKET_NAME, filePath);
};

// --- פונקציה חדשה לשליפת קורות חיים לפי job_id ---
export const getResumesByJobId = async (jobId: string): Promise<Resume[]> => {
  console.log(`Fetching resumes for job ID: ${jobId}`);
  const { data, error } = await supabase
    .from('resumes')
    .select('*')
    .eq('job_id', jobId);

  if (error) {
    console.error(`Error fetching resumes for job ${jobId}:`, error);
    throw new Error(`Error fetching resumes: ${error.message}`);
  }
  console.log(`Found ${data ? data.length : 0} resumes for job ID: ${jobId}`);
  return data as Resume[];
};