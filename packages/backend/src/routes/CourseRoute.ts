const express = require('express')
import { DeleteCourse } from '../controllers/CourseController'

const router = express.Router()

    router.delete('/:id', DeleteCourse)

export default router
