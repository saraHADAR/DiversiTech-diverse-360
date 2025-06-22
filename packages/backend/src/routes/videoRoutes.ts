import { Router } from "express";
import { VideoController } from "../controllers/VideoController";

const videoRouter: Router = Router();
const videoController = new VideoController();

videoRouter.get('/by-course/:course_id', videoController.getVideosByCourseId);
videoRouter.post('/', videoController.createVideo);
videoRouter.put('/:id', videoController.updateVideo);
videoRouter.delete('/:id', videoController.deleteVideo);

export default videoRouter;
