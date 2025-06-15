import { Request, Response } from 'express';
import { createCourse } from '../services/CourseService';

export async function handleCreateCourse(req: Request, res: Response): Promise<void> {
  try {
    const courseData = req.body;
    const result = await createCourse(courseData);
    res.status(201).json({ message: 'קורס נוצר בהצלחה', data: result });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}
