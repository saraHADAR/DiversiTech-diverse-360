import express, { Router } from 'express';
import multer from 'multer';
import { generateCoverLetterFromResume } from '../services/coverLetterService';
import { jobService } from '../services/JobService';

const router: Router = express.Router();
const upload = multer();

router.post('/', upload.single('file'), async (req, res) => {
  try {
    const { job_id } = req.body; // שימי לב לשם השדה - תתאימי לפי מה שאת שולחת בפרונט
    const file = req.file;

    if (!file || !job_id) {
      return res.status(400).json({ error: "חובה לצרף קובץ ומזהה משרה" });
    }

    const job = await jobService.getJobById(job_id);
    if (!job) {
      return res.status(404).json({ error: "משרה לא נמצאה" });
    }

    const coverLetter = await generateCoverLetterFromResume(file.buffer, job);

    return res.status(200).json({ content: coverLetter });
  } catch (err: any) {
    console.error('שגיאה ביצירת מכתב מקדים:', err);
    return res.status(500).json({ error: err.message || 'שגיאת שרת' });
  }
});

export default router;
