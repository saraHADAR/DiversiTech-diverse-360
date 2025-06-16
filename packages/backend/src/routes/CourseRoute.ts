import express, { Router } from 'express';
import { CourseController } from "../controllers/CourseController"

// const router: Router = express.Router();//?????

const router: Router = Router()
console.log("-------------------");

const courseController = new CourseController(); 
router.get('/', courseController.getAllCourses)
router.get('/subject/:subject',courseController.getCoursesBySubject )
router.get('/lecturer/:lecturer', courseController.getCoursesByLecturer)
router.get('/:title', courseController.getCourseBtTitle)
router.put('/course/:id', courseController.updateCourseController);
router.post('/api', courseController.CreateCourse);

export default router

