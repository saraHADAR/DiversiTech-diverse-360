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

}