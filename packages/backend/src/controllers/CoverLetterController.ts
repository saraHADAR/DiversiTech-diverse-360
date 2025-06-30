import { Request, Response } from "express";
import { jobService } from "../services/JobService";
import { generateCoverLetterFromResume } from "../services/coverLetterService";

export const generateCoverLetter = async (
  req: Request & { file?: Express.Multer.File },
  res: Response
) => {
  try {
    const { jobId } = req.body;
    const file = req.file;

    if (!file || !jobId) {
      return res.status(400).json({ error: "חובה לצרף קובץ וקוד משרה" });
    }

    const job = await jobService.getJobById(jobId);
    if (!job) {
      return res.status(404).json({ error: "משרה לא נמצאה" });
    }

    const result = await generateCoverLetterFromResume(file.buffer, job);
    return res.status(200).json({ content: result });
  } catch (err: any) {
    console.error("שגיאה ביצירת מכתב מקדים:", err);
    return res.status(500).json({ error: err.message || "שגיאת שרת" });
  }
};
