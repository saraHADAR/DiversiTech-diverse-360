import express, { Router } from 'express';
import multer from 'multer';
import {
  handleFileUpload,
  handleFileDelete,
  handleFileDownload 
} from '../controllers/ResumeController';

const router: Router = express.Router();
const upload = multer();

// העלאת קובץ
router.post('/upload', upload.single('file'), handleFileUpload);

// מחיקת קובץ
router.delete('/:path', handleFileDelete);

// הורדת קובץ
router.get('/:path', handleFileDownload);

export default router;
