import { Request, Response } from 'express';
import { handleUpload, handleDelete, handleDownload } from '../services/ResumeService';

export const handleFileUpload = async (req: Request, res: Response) => {
  try {
    const { file_path } = await handleUpload(req);
    console.log(file_path);
    
    res.status(201).json({ success: true, file_path });
  } catch (err: any) {
    console.error("שגיאה בהעלאת קובץ:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

export const handleFileDelete = async (req: Request, res: Response) => {
  try {
    const filePath = decodeURIComponent(req.params.path);
    await handleDelete(filePath);
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const handleFileDownload = async (req: Request, res: Response) => {
  try {
    const filePath = decodeURIComponent(req.params.path);
    const response = await handleDownload(filePath);

    if (!response) {
      return res.status(404).json({ success: false, message: 'הקובץ לא נמצא' });
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${filePath.split('/').pop()}"`);
    res.send(buffer);
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};






// import { Request, Response } from 'express';
// import { supabase } from '../config/supabaseConfig';
// import { v4 as uuidv4 } from 'uuid';
// import { uploadFile, deleteFile, downloadFile } from '../services/supabaseUploadIntoStorageService';

// const BUCKET_NAME = 'user-files-uploads'; 

// export const handleFileUpload = async (
//   req: Request & { file?: Express.Multer.File },
//   res: Response
// ) => {
//   try {
//     const { jobId } = req.body;

//     if (!req.file || !jobId) {
//       return res.status(400).json({ success: false, message: 'Missing file or jobId' });
//     }

//     // יצירת נתיב ייחודי לקובץ
//     const fileId = uuidv4();
//     const extension = req.file.originalname.split('.').pop();
//     const filePath = `resumes/${jobId}/${fileId}.${extension}`;

//     // העלאה ל-Supabase Storage
//     await uploadFile(BUCKET_NAME, filePath, req.file.buffer, req.file.mimetype);

//     // שמירת המידע במסד הנתונים
//     const { error } = await supabase.from('resumes').insert({
//       id: fileId,
//       job_id: jobId,
//       file_path: filePath,
//     });

//     if (error) throw error;

//     return res.status(200).json({ success: true, filePath });
//   } catch (err: any) {
//     console.error('Upload error:', err);
//     return res.status(500).json({ success: false, message: err.message || 'Upload failed' });
//   }
// };

// export const handleFileDelete = async (req: Request, res: Response) => {
//   try {
//     const { path } = req.params;
//     if (!path) {
//       return res.status(400).json({ success: false, message: 'File path is required' });
//     }

//     const decodedPath = decodeURIComponent(path);
//     const filePath = `resumes/${decodedPath}.pdf`;

//     const result = await deleteFile(BUCKET_NAME, filePath);
//     return res.json({ success: true, data: result });
//   } catch (err: any) {
//     console.error('Delete error:', err);
//     return res.status(500).json({ success: false, message: err.message || 'Delete failed' });
//   }
// };

// export const handleFileDownload = async (req: Request, res: Response) => {
//   try {
//     const { path } = req.params;
//     const decodedPath = decodeURIComponent(path);
//     const filePath = `resumes/${decodedPath}.pdf`;

//     const fileResponse = await downloadFile(BUCKET_NAME, filePath);
//     const buffer = await fileResponse.arrayBuffer();

//     res.setHeader('Content-Type', 'application/pdf');
//     res.setHeader('Content-Disposition', `attachment; filename="${decodedPath}.pdf"`);
//     res.send(Buffer.from(buffer));
//   } catch (err: any) {
//     console.error('Download error:', err);
//     res.status(500).json({ success: false, message: err.message || 'Download failed' });
//   }
// };
