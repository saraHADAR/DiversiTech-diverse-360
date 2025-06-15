// import express from 'express';
// import { handleCreateCourse } from '../controllers/CourseController';

// const router = express.Router();

// router.post('/api', handleCreateCourse);

// export default router;

import express, { Router } from 'express';
import { handleCreateCourse } from '../controllers/CourseController';

const router: Router = express.Router();//?????

router.post('/api', handleCreateCourse);

export default router;