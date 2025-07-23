import { Request } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { supabase } from '../config/supabaseConfig';
import { uploadFile, deleteFile, downloadFile } from './supabaseUploadIntoStorageService';
import { Resume } from '../models/ResumeModel'; // כאן מוגדר הטייפ
import { log } from 'node:console';

const BUCKET_NAME = 'user-files-uploads';

export const handleUpload = async (req: Request) => {
  const file = req.file;
  const jobId = req.body.job_id;
  if (!file || !jobId) {
    throw new Error("חסר קובץ או מזהה משרה");
  }
  const fileId = uuidv4();
  const extension = file.originalname.split('.').pop();
  const filePath = `resumes/${jobId}/${fileId}.${extension}`;
try {
  await uploadFile(BUCKET_NAME, filePath, file.buffer, file.mimetype);
} catch (e) {
  console.error("❌ Error in uploadFile:", e);
}
  const newResume: Resume = {
    id: fileId,
    job_id: jobId,
    file_path: filePath,
    uploaded_at: new Date().toISOString(),
  };
  try {
  const { error } = await supabase.from('resumes').insert([newResume]);
  if (error) throw error;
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
