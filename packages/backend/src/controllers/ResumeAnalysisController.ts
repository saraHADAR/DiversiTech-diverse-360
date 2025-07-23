import { Request, Response } from 'express';
import { parseResumeText } from '../services/resumeParserService';
import { analyzeResume } from '../services/resumeAnalysisService';

export const handleResumeAnalysis = async (req: Request, res: Response) => {
  if (!req.file) return res.status(400).json({ message: "חסר קובץ" });

  try {
    const text = await parseResumeText(req.file.buffer);

    const feedback = await analyzeResume(text);
    res.json({ success: true, analysis: feedback });

  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};
