import express, { Router } from 'express';
import multer from 'multer';
import {
  handleFileUpload,
  handleFileDelete,
  handleFileDownload,
  getResumesForJob // ייבוא הפונקציה החדשה
} from '../controllers/ResumeController';

const router: Router = express.Router();
const upload = multer();
console.log('✅ ResumeUploadRoute initialized');
router.post('/upload', upload.single('file'), handleFileUpload);
router.delete('/:path', handleFileDelete);
router.get('/:path', handleFileDownload);
router.get('/job/:jobId', getResumesForJob); // <-- נתיב חדש לשליפת קורות חיים לפי job_id

export default router;
