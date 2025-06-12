import express from 'express';
import multer from 'multer';
import { handleFileDelete, handleFileUpload } from '../controllers/ResumeController';
const router = express.Router();
const upload = multer();
router.post('/', upload.single('file'), handleFileUpload);
router.delete('/:path', handleFileDelete);
// router.get('/:path', handleFileDownload);
export default router;