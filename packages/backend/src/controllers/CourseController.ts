import { Request, Response } from "express";
import { courseService } from "../services/CourseService";
import { Course } from "../models/CourseModel";
import multer from "multer";

const upload = multer({ storage: multer.memoryStorage() });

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
      const title = req.params.title;
      if (!title) {
        res.status(400).json({ error: "title is required" });
        return;
      }
      const course = await courseService.getCourseByName(title);
      if (!course) {
        res.status(404).json({ error: "Course not found" });
        return;
      }
      res.status(200).json(course);
    } catch (error: any) {
      console.error("Error fetching course by title:", error);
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
    console.log("req.file:", req.file);

    try {
      if (!id || typeof id !== 'string') {
        res.status(400).json({ message: 'Invalid course id' });
        return;
      }

      const updatedData = {
        ...req.body,
        isActive: req.body.isActive === 'true',
        uploadedAt: req.body.uploadedAt ? new Date(req.body.uploadedAt) : undefined,
      };

      let newVideoBuffer: Buffer | undefined = undefined;
      let originalFileName: string | undefined = undefined;

      if (req.file) {
        newVideoBuffer = req.file.buffer;
        originalFileName = req.file.originalname;
      }

      const updatedCourse: Course[] = await courseService.updateCourse(
        id,
        updatedData,
        newVideoBuffer,
        originalFileName
      );

      res.status(200).json(updatedCourse);
    } catch (error: any) {
      console.error('❌ Error updating course:', error);
      res.status(500).json({ message: error.message || 'Internal server error' });
    }
  }

  async CreateCourse(req: Request, res: Response): Promise<void> {
    try {
      console.log("hii");
      const courseData = {
        ...req.body,
        isActive: req.body.isActive === 'true',
        uploadedAt: req.body.uploadedAt ? new Date(req.body.uploadedAt) : undefined,
      };
      const videoFile = req.file?.buffer;
      const originalFileName = req.file?.originalname;

      const result = await courseService.createCourse(courseData, videoFile, originalFileName);

      res.status(201).json({ message: 'קורס נוצר בהצלחה', data: result });
    } catch (error: any) {
      console.error('Error creating course:', error);
      res.status(500).json({ error: error.message || 'Internal server error' });
    }
  }

  async DeleteCourse(req: Request, res: Response) {
    const { id } = req.params;
    try {
      if (!id) {
        return res.status(400).json({ error: 'Missing course id in request params' });
      }
      const success = await courseService.deleteCourse(id);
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
}
