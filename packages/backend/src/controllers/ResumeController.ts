import { Request, Response } from 'express';
import { uploadFile, deleteFile, downloadFile } from '../services/supabaseFileService';

export const handleFileUpload = async (
  req: Request & { file?: Express.Multer.File },
  res: Response
) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }
    const filePath = `public/${req.file.originalname}`;
    const result = await uploadFile(filePath, req.file.buffer);
    return res.json({ success: true, data: result });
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
    const filePath = `public/${decodedPath}.pdf`;
    const result = await deleteFile(filePath);
    return res.json({ success: true, data: result });
  } catch (err: any) {
    console.error('Delete error:', err);
    return res.status(500).json({ success: false, message: err.message || 'Delete failed' });
  }
};
// export const handleFileDownload = async (req: Request, res: Response) => {
//   try {
//     const { path } = req.params;
//     const decodedPath = decodeURIComponent(path);
//     const filePath = `public/${decodedPath}.pdf`;

//     const fileBuffer = await downloadFile(filePath);

//     res.setHeader('Content-Type', 'application/octet-stream');
//     res.setHeader('Content-Disposition', `attachment; filename="${decodedPath}"`);
//     res.send(fileBuffer);
//   } catch (err: any) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };