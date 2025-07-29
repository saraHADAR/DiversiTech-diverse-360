import { Request } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { supabase } from '../config/supabaseConfig';
import { uploadFile, deleteFile, downloadFile } from './supabaseUploadIntoStorageService';
import { Resume } from '../models/ResumeModel';
import { log } from 'node:console';
import { generateEmbedding } from "../services/embeddingService";
import { parseResumeText } from './resumeParserService';
import { OpenAI } from "openai";
const BUCKET_NAME = 'user-files-uploads';
const openai = new OpenAI({
  apiKey: process.env.OPENAI_KEY,
});
function isNumberArray(arr: any): arr is number[] {
  return Array.isArray(arr) && arr.every(num => typeof num === 'number');
}
export const handleUpload = async (req: Request) => {
  const file = req.file;
  const jobId = req.body.job_id;
  if (!file || !jobId) {
    throw new Error("חסר קובץ או מזהה משרה");
  }
  const fileId = uuidv4();
  const extension = file.originalname.split('.').pop();
  const filePath = `resumes/${jobId}/${fileId}.${extension}`;
  // העלאה ל-storage
  await uploadFile(BUCKET_NAME, filePath, file.buffer, file.mimetype);
  // ניתוח הטקסט מתוך הקובץ
  if (!file.mimetype) {
  throw new Error("File mimetype is missing");
}
  const text = await parseResumeText(file.buffer, file.mimetype);
  // יצירת embedding
  const embeddingRaw = await generateEmbedding(text);
  // לוג ראשון לפני המרה
  log("Raw embedding from generateEmbedding:", embeddingRaw);
  // המרה אם צריך (מחרוזת JSON => מערך)
  const embedding = typeof embeddingRaw === 'string' ? JSON.parse(embeddingRaw) : embeddingRaw;
  // בדיקת טיפוס מערך מספרים
  if (!isNumberArray(embedding)) {
    throw new Error('Embedding חייב להיות מערך של מספרים בלבד');
  }
  log("Validated embedding length:", embedding.length);
  const newResume: Resume = {
    id: fileId,
    job_id: jobId,
    file_path: filePath,
    uploaded_at: new Date().toISOString(),
    embedding,
  };
  const { error } = await supabase.from('resumes').insert([newResume]);
  if (error) throw error;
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