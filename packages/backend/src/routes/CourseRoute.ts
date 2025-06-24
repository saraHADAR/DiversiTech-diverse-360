import { Router } from "express"
import { CourseController } from "../controllers/CourseController"
import multer from "multer";

// const router: Router = express.Router();//?????
const router: Router = Router()
console.log("-------------------");
const storage = multer.memoryStorage();
const upload = multer({ storage });
const courseController = new CourseController(); 
router.get('/', courseController.getAllCourses)
router.get('/subject/:subject',courseController.getCoursesBySubject )
router.get('/lecturer/:lecturer', courseController.getCoursesByLecturer)
router.get('/:title', courseController.getCourseBtTitle)
router.put('/:id', upload.single('video'), courseController.updateCourseController);
router.post('/', upload.single('video'), courseController.CreateCourse);
router.delete('/:id', courseController.DeleteCourse)

export default router


