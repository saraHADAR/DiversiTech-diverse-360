import express, { Router } from 'express';
import multer from 'multer';
import { parseResumeText } from '../services/resumeParserService';
import { analyzeResume } from '../services/resumeAnalysisService';

const router: Router = express.Router();
const upload = multer();

router.post('/', upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ message: "חסר קובץ" });

  try {
    console.log('file:', req.file);
    console.log('body:', req.body);
    console.log('----------- Starting resume analysis -----------');
    const text = await parseResumeText(req.file.buffer);
    console.log('Parsed resume text:', text);
    const feedback = await analyzeResume(text);
    res.json({ success: true, analysis: feedback });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;