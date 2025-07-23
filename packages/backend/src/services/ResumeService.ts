import { Request } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { supabase } from '../config/supabaseConfig';
import { uploadFile, downloadFile, deleteFile } from './supabaseUploadIntoStorageService';
import { Resume } from '../models/ResumeModel';

const BUCKET_NAME = 'user-files-uploads';

const validateUploadRequest = (req: Request) => {
  const file = req.file;
  const jobId = req.body.job_id;
  if (!file || !jobId) {
    throw new Error("חסר קובץ או מזהה משרה");
  }
  return { file, jobId };
};

const generateResumeMetadata = (file: Express.Multer.File, jobId: string) => {
  const fileId = uuidv4();
  const extension = file.originalname.split('.').pop();
  const filePath = `resumes/${jobId}/${fileId}.${extension}`;
  return { fileId, filePath };
};

const saveResumeToDatabase = async (resume: Resume) => {
  const { error } = await supabase.from('resumes').insert([resume]);
  if (error) {
    console.error("❌ שגיאה בהכנסת הנתונים לטבלה:", error);
    throw new Error("שמירת פרטי הקובץ נכשלה");
  }
};

export const handleUpload = async (req: Request) => {

  const { file, jobId } = validateUploadRequest(req);
  const { fileId, filePath } = generateResumeMetadata(file, jobId);

  try {
    await uploadFile(BUCKET_NAME, filePath, file.buffer, file.mimetype);
  } 
  catch (e) {
    console.error("❌ שגיאה בהעלאת הקובץ ל־Storage:", e);
    throw new Error("העלאת הקובץ נכשלה");
  }

  const newResume: Resume = {
    id: fileId,
    job_id: jobId,
    file_path: filePath,
    uploaded_at: new Date().toISOString(),
  };

  await saveResumeToDatabase(newResume);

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