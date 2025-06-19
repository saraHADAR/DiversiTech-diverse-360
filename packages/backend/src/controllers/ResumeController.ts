import { Request, Response } from 'express';
import { uploadFile, deleteFile, downloadFile } from '../services/supabaseUploadIntoStorageService';

const BUCKET_NAME = 'user-files-uploads'; 

export const handleFileUpload = async (
  req: Request & { file?: Express.Multer.File },
  res: Response
) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    const filePath = `${req.file.originalname}`;
    const result = await uploadFile(
      BUCKET_NAME,
      filePath,
      req.file.buffer,
      req.file.mimetype
    );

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
    const filePath = `${decodedPath}.pdf`;
    const result = await deleteFile(BUCKET_NAME, filePath);

    return res.json({ success: true, data: result });
  } catch (err: any) {
    console.error('Delete error:', err);
    return res.status(500).json({ success: false, message: err.message || 'Delete failed' });
  }
};

export const handleFileDownload = async (req: Request, res: Response) => {
  try {
    const { path } = req.params;
    const decodedPath = decodeURIComponent(path);
    const filePath = `${decodedPath}.pdf`;

    const fileResponse = await downloadFile(BUCKET_NAME, filePath);
    const buffer = await fileResponse.arrayBuffer();

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${decodedPath}.pdf"`);
    res.send(Buffer.from(buffer));
  } catch (err: any) {
    console.error('Download error:', err);
    res.status(500).json({ success: false, message: err.message || 'Download failed' });
  }
};
