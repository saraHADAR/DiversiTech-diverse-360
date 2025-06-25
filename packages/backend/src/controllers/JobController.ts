import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { supabase } from '../config/supabaseConfig';
import { Job } from '../models/JobModel';
import { jobService } from "../services/JobService";
import { z } from "zod";


export const jobSchema = z.object({
  title: z.string().min(2),
  description: z.string().min(10),
  location: z.string().min(2),
  requirements: z.string().min(5),
});

export class JobController {

    // שליפת כל המשרות
    async getAllJobs(req: Request, res: Response): Promise<void> {
        try {
            const jobs: Job[] = await jobService.getAllJobs();
            res.status(200).json(jobs);
        } catch (err: any) {
            console.error("Error fetching all jobs:", err);
            res.status(500).json({ error: err.message || "Internal server error" });
        }
    }

    // עדכון משרה לפי ID
     async updateJob(req: Request, res: Response): Promise<void> {
        const { id } = req.params;
        const updatedData = req.body;

        try {
            if (!id || typeof id !== 'string') {
                res.status(400).json({ message: 'Invalid job id' });
                return;
            }
            if ('isActive' in updatedData) {
                updatedData.is_active = updatedData.isActive;
                delete updatedData.isActive;
            }
        const updatedJob: Job = await jobService.updateJob(id, updatedData);

res.status(200).json({
    message: 'המשרה עודכנה בהצלחה',
    data: updatedJob
});


            if (!updatedJob || updatedJob== null) {
                res.status(404).json({ message: `משרה עם מזהה ${id} לא נמצאה` });
                return;
            }

            // res.status(200).json({
            //     message: 'המשרה עודכנה בהצלחה',
            //     data: updatedJob
            // });
        } catch (error: any) {
            if (error.message && error.message.includes('לא נמצאה')) {
                res.status(404).json({ message: error.message });
            } else {
                console.error('Error updating job:', error);
                res.status(500).json({ message: error.message || 'Internal server error' });
            }
        }
    }
//  יצירת משרה חדשה
async createJob (req: Request, res: Response): Promise<void> {
  const parsed = jobSchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.errors });
    return;
  }

  const { title, description, location, requirements } = parsed.data;

  const id = uuidv4();
  const newJob = {
    id,
    title,
    description,
    location,
    requirements,
    created_at: new Date(),
    is_active: true,
  };

  const { data, error } = await supabase.from('jobs').insert([newJob]);

  if (error) {
    console.error('שגיאה ביצירת משרה:', error);
    res.status(500).json({ error: 'Error creating job', details: error.message });
    return;
  }

  res.status(201).json(data?.[0]);
}
// מחיקת משרה לפי ID
 async deleteJob(req: Request, res: Response) {
    try {
      const id = req.params.id;
      const success = await jobService.deleteJob(id);
      if (!success)
        return res.status(404).json({ success: false, message: "job not found" });
      res.json({ success: true, message: "User deleted" });
    } catch (error: unknown) {
      if (error instanceof Error) {
        res.status(500).json({ success: false, message: error.message });
      } else {
        res.status(500).json({ success: false, message: "Unknown error" });
      }
    }
  }
// שליפת משרה לפי Id
async getJobById(req: Request, res: Response): Promise<void> {
    const { id } = req.params;

    try {
        if (!id || typeof id !== 'string') {
            res.status(400).json({ message: 'Invalid job id' });
            return;
        }

        const job: Job | null = await jobService.getJobById(id);
        if (!job) {
            res.status(404).json({ message: 'Job not found' });
            return;
        }

        res.status(200).json(job);
    } catch (error: any) {
        console.error('Error fetching job by ID:', error);
        res.status(500).json({ message: error.message || 'Internal server error' });
    }
}
}


