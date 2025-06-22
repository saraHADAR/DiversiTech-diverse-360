import { Request, Response } from 'express';
import { uploadFile, deleteFile } from '../services/supabaseFileService';
import { supabase } from '../config/supabaseConfig';
import { v4 as uuidv4 } from 'uuid';

export const handleFileUpload = async (
  req: Request & { file?: Express.Multer.File },
  res: Response
) => {
  try {
    const { jobId } = req.body;

    if (!req.file || !jobId) {
      return res.status(400).json({ success: false, message: 'Missing file or jobId' });
    }

    // יצירת נתיב ייחודי לקובץ
    const fileId = uuidv4();
    const extension = req.file.originalname.split('.').pop();
    const filePath = `resumes/${jobId}/${fileId}.${extension}`;

    // העלאה ל-Supabase Storage
    await uploadFile(filePath, req.file.buffer);

    // שמירת המידע במסד הנתונים
    const { error } = await supabase.from('resumes').insert({
      id: fileId,
      job_id: jobId,
      file_path: filePath,
    });

    if (error) throw error;

    return res.status(200).json({ success: true, filePath });
  } catch (err: any) {
    console.error('Upload error:', err);
    return res.status(500).json({ success: false, message: err.message || 'Upload failed' });
  }
};

export const handleFileDelete = async (req: Request, res: Response) => {
  try {
    const { path } = req.params;
    if (!path) {
      return res.status(400).json({ success: false, message: 'File path is required' });
    }

    const decodedPath = decodeURIComponent(path);
    const filePath = `resumes/${decodedPath}.pdf`;

    // מחיקת הקובץ מהאחסון
    const result = await deleteFile(filePath);

    // אפשרות נוספת: למחוק גם מהרשומה במסד הנתונים אם צריך

    return res.json({ success: true, data: result });
  } catch (err: any) {
    console.error('Delete error:', err);
    return res.status(500).json({ success: false, message: err.message || 'Delete failed' });
  }
};
