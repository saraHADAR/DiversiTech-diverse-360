import express, { Router } from 'express';
import { updateCourseController } from '../controllers/CourseController';

const router: Router = express.Router();

router.put('/course/:id', updateCourseController);

export default router;
