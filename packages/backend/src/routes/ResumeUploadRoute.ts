import express, { Router } from 'express';
import multer from 'multer';
import {
  handleFileUpload,
  handleFileDelete,
  handleFileDownload
} from '../controllers/ResumeController';


const router: Router = express.Router();

const upload = multer();
console.log('✅ ResumeUploadRoute initialized');


router.post('/upload', upload.single('file'), handleFileUpload);
router.delete('/:path', handleFileDelete);
router.get('/:path', handleFileDownload);

// יצירת מכתב מקדים


export default router;
