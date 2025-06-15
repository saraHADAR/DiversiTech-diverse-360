import { Request, Response } from 'express';
import { updateCourse } from '../services/CourseService';

export const updateCourseController = async (req: Request, res: Response) => {
  const { id } = req.params;
  const updatedData = req.body;

  try {
    if (!id || typeof id !== 'string') {
      return res.status(400).json({ message: 'Invalid course id' });
    }

    const updatedCourse = await updateCourse(id, updatedData); // אין המרה ל־number
    res.status(200).json(updatedCourse);
  } catch (error) {
    console.error('שגיאה ב-controller:', error);
    res.status(500).json({ message: 'שגיאה בעדכון הקורס', error });
  }
};
