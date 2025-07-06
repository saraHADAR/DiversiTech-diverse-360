import { Router } from 'express'
import { JobController } from '../controllers/JobController'

const router = Router()
const jobController = new JobController()


router.get('/',       jobController.getAllJobs.bind(jobController))
router.post('/',      jobController.createJob.bind(jobController))
router.get('/:id',    jobController.getJobById.bind(jobController))
router.put('/:id',    jobController.updateJob.bind(jobController))
router.delete('/:id', jobController.deleteJob.bind(jobController))

export default router
