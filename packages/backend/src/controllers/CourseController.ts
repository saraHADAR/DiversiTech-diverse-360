<<<<<<< deleate-course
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
=======

import { Request, Response } from "express";
import { courseService } from "../services/CourseService";
import { Course } from "../models/CourseModel";

export class CourseController {
  
  async getCourseByCategory(req: Request, res: Response): Promise<void> {
    try {
      const category = req.params.category;
      if (!category) {
        res.status(400).json({ error: "Category is required" });
        return;
      }
      const courses: Course[] = await courseService.getCoursesByCategory(category);
      res.status(200).json(courses);
    } catch (err: any) {
      console.error("Error fetching courses by category:", err);
      res.status(500).json({ error: err.message || "Internal server error" });
    }
  }
  async getCoursesBySubject(req: Request, res: Response){
        try {
        const subject = req.params.subject;
        const courses = await courseService.getCoursesBySubject(subject);
        return res.status(200).json(courses);
        } catch (error) {
        console.error("Error fetching courses by subject:", error);
        return res.status(500).json({ message: "Internal server error" });
        }
    }
 async getCoursesByLecturer(req: Request, res: Response): Promise<void> {
    try {
      const lecturer = req.params.lecturer;

      if (!lecturer) {
        res.status(400).json({ error: "Lecturer name is required" });
        return;
      }

      const courses: Course[] = await courseService.getCoursesByLecturer(lecturer);
      res.status(200).json(courses);
    } catch (err: any) {
      console.error("Error fetching courses by lecturer:", err);
      res.status(500).json({ error: err.message || "Internal server error" });
    }
}
async getCourseBtTitle(req: Request, res: Response): Promise<void>{
    try {
        const title=req.params.title
        
      if (!title) {
        res.status(400).json({ error: "title is required" });
        return;
      }
      const courses: Course[] = await courseService.getCoursesByLecturer(title);
      res.status(200).json(courses);
    } catch (error: any) {
        console.error("Error fetching courses by lecturer:", error);
      res.status(500).json({ error: error.message || "Internal server error" });
    }
}
async getAllCourses(req: Request, res: Response): Promise<void>{
            try {
            const courses: Course[] = await courseService.getAllCourses();
            res.status(200).json(courses);
        } catch (err: any) {
            console.error("Error fetching all courses:", err);
            res.status(500).json({ error: err.message || "Internal server error" });
        }
}
  async updateCourseController(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    const updatedData = req.body;

    try {
        if (!id || typeof id !== 'string') {
            res.status(400).json({ message: 'Invalid course id' });
            return;
        }

        const updatedCourse: Course[] = await courseService.updateCourse(id, updatedData);
        res.status(200).json(updatedCourse);
    } catch (error: any) {
        console.error('Error updating course:', error);
        res.status(500).json({ message: error.message || 'Internal server error' });
    }
}
async CreateCourse(req: Request, res: Response): Promise<void> {
    try {
      const courseData = req.body;
      const result = await courseService.createCourse(courseData);
      res.status(201).json({ message: 'קורס נוצר בהצלחה', data: result });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

}

>>>>>>> main
