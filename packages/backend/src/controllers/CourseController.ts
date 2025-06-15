// import { Request, Response } from 'express'
// import { deleteCourse } from '../services/CourseService'

// export async function DeleteCourse(req: Request, res: Response) {
//   const { id } = req.params

//   try {
//     const success = await deleteCourse(id)
//     if (!success) {
//       return res.status(404).json({ error: 'Course not found' })
//     }
//     return res.status(200).json({ message: 'Course deleted successfully' })
//   } catch (error) {
//     return res.status(500).json({ error: 'Failed to delete course' })
//   }
// }


import { Request, Response } from 'express';
import { deleteCourse } from '../services/CourseService';

export async function DeleteCourse(req: Request, res: Response) {
  const { id } = req.params;

  try {
    // בדיקה אם קיבלת מזהה
    if (!id) {
      return res.status(400).json({ error: 'Missing course id in request params' });
    }

    const success = await deleteCourse(id);

    if (!success) {
      return res.status(404).json({ error: 'Course not found' });
    }

    return res.status(200).json({ message: 'Course deleted successfully' });
  } catch (error: any) {
    console.error('Error deleting course:', error);
    return res.status(500).json({ 
      error: 'Failed to delete course', 
      details: error.message || error.toString() 
    });
  }
}
