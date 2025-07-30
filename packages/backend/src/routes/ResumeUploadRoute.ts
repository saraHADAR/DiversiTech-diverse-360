// import express, { Router } from 'express';
// import multer from 'multer';
// import {
//   handleFileUpload,
//   handleFileDelete,
//   handleFileDownload,
//   getResumesForJob // ייבוא הפונקציה החדשה
// } from '../controllers/ResumeController';

// const router: Router = express.Router();
// const upload = multer();
// console.log('✅ ResumeUploadRoute initialized');
// router.post('/upload', upload.single('file'), handleFileUpload);
// router.delete('/:path', handleFileDelete);
// router.get('/:path', handleFileDownload);
// router.get('/job/:jobId', getResumesForJob); // <-- נתיב חדש לשליפת קורות חיים לפי job_id

// export default router;

// backend/src/routes/ResumeUploadRoute.ts
import { Router, Request, Response, NextFunction } from 'express';
import multer from 'multer';
import jwt from 'jsonwebtoken';
import {
  handleFileUpload,
  handleFileDelete,
  handleFileDownload,
  getResumesForJob,
  handleViewFile
} from '../controllers/ResumeController';

const router: Router = Router();
const upload = multer();
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret';

// פונקציית Middleware מקומית
const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Format: "Bearer TOKEN"

  if (token == null) {
    // אם אין טוקן, נמשיך כאורח.
    req.user = { id: undefined, email: undefined };
    return next();
  }

  jwt.verify(token, JWT_SECRET, (err: any, userPayload: any) => {
    if (err) {
      console.error("❌ JWT verification failed:", err);
      // הטוקן לא תקין, נמשיך כאורח.
      req.user = { id: undefined, email: undefined };
      return next();
    }
    // req.user = { id: userPayload.userId, email: userPayload.email };
        req.user = { id: userPayload.id, email: userPayload.email };
    next();
  });
};
console.log('✅ ResumeUploadRoute initialized');

// עדכון הנתיב הקיים של העלאת קורות חיים
router.post('/upload', authenticateToken, upload.single('file'), handleFileUpload);

router.delete('/:path', handleFileDelete);
router.get('/:path', handleFileDownload);
router.get('/job/:jobId', getResumesForJob);
router.get('/view/:path', handleViewFile); // <-- נתיב חדש לצפייה בדפדפן

export default router;