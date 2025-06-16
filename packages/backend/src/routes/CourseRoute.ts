


import { Router } from "express"
import { CourseController } from "../controllers/CourseController"
import { updateCourseController } from '../controllers/CourseController';
const router: Router = Router()
console.log("-------------------");

const courseController = new CourseController(); 
router.get('/', courseController.getAllCourses)
router.get('/subject/:subject',courseController.getCoursesBySubject )
router.get('/lecturer/:lecturer', courseController.getCoursesByLecturer)
router.get('/:title', courseController.getCourseBtTitle)
router.put('/course/:id', updateCourseController);

export default router

