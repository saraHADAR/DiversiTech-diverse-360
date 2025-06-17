const express = require("express");
const router = express.Router();
export const {
  getJobById,
  getAllJobs,
   createJob,
  updateJob,
  deleteJob,
  getAll,
} = require("../controllers/JobController");

 router.post('/', createJob);
 router.get('/', getAllJobs);
 router.get('/:id', getJobById);
 router.put('/:id', updateJob)
 router.delete('/:id', deleteJob)
export default router;

