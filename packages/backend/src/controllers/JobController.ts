import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { supabase } from '../config/supabaseConfig';
import { Job } from '../models/JobModel';
import { jobService } from '../services/JobService';
import { z } from 'zod';

const jobSchema = z.object({
  title: z.string().min(2),
  description: z.string().min(10),
  location: z.string().min(2),
  requirements: z.string().min(5),
  workMode: z.enum(['מרחוק', 'היברידי', 'משרד']).optional(),
  isActive: z.boolean().optional(),
});

export class JobController {

  async getAllJobs(req: Request, res: Response): Promise<void> {
    try {
      const page = Number(req.query.page) || 0
      const jobs: Job[] = await jobService.getAllJobs(page)
      res.status(200).json(jobs)
    } catch (err: any) {
      console.error('Error fetching jobs with pagination:', err)
      res.status(500).json({ error: err.message || 'Internal server error' });
    }
  }

  async getJobById(req: Request, res: Response): Promise<void> {
    const { id } = req.params
    try {
      if (!id || typeof id !== 'string') {
        res.status(400).json({ message: 'Invalid job id' })
        return
      }
      const job: Job | null = await jobService.getJobById(id)
      if (!job) {
        res.status(404).json({ message: 'Job not found' })
        return
      }
      res.status(200).json(job)
    } catch (error: any) {
      console.error('Error fetching job by ID:', error)
      res.status(500).json({ message: error.message || 'Internal server error' })
    }
  }


  async createJob(req: Request, res: Response): Promise<void> {
    const parsed = jobSchema.safeParse(req.body)
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.errors })
      return
    }

    const { title, description, location, requirements, workMode = 'מרחוק', isActive = true } = parsed.data
    const id        = uuidv4()
    const createdAt = new Date()

    const newJob = { id, title, description, location, requirements, workMode, isActive, createdAt }
    const { data, error } = await supabase.from('jobs').insert([newJob]);

    if (error) {
      console.error('שגיאה ביצירת משרה:', error)
      res.status(500).json({ error: 'Error creating job', details: error.message })
      return;
    }
    res.status(201).json(data?.[0])
  }


  async updateJob(req: Request, res: Response): Promise<void> {
    const { id } = req.params
    const updatedData = req.body

    try {
      if (!id || typeof id !== 'string') {
        res.status(400).json({ message: 'Invalid job id' })
        return
      }
      const updatedJob: Job | null = await jobService.updateJob(id, updatedData)
      if (!updatedJob) {
        res.status(404).json({ message: `משרה עם מזהה ${id} לא נמצאה` })
        return
      }
      res.status(200).json({ message: 'המשרה עודכנה בהצלחה', data: updatedJob })
    } catch (error: any) {
      if (error.message?.includes('לא נמצאה')) {
        res.status(404).json({ message: error.message });
      } else {
        console.error('Error updating job:', error)
        res.status(500).json({ message: error.message || 'Internal server error' })
      }
    }
  }

  async deleteJob(req: Request, res: Response): Promise<void> {
    try {
      const id = req.params.id
      const success = await jobService.deleteJob(id)
      if (!success) {
        res.status(404).json({ success: false, message: 'job not found' })
        return;
      }
      res.json({ success: true, message: 'Job deleted' })
    } catch (error: unknown) {
      if (error instanceof Error) {
        res.status(500).json({ success: false, message: error.message })
      } else {
        res.status(500).json({ success: false, message: 'Unknown error' })
      }
    }
  }
}
