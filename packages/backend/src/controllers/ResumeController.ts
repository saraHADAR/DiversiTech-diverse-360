import { Request, Response } from 'express';

import { handleUpload, handleDelete, handleDownload } from '../services/ResumeService';

export const handleFileUpload = async (req: Request, res: Response) => {
  try {
    const { file_path } = await handleUpload(req);    
    res.status(201).json({ success: true, file_path });
  }
  catch (err: any) {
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