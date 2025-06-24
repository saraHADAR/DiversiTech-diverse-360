import { Router } from "express";
import { VideoController } from "../controllers/VideoController";
import multer from "multer";
import path from "path";

const videoRouter: Router = Router();
const videoController = new VideoController();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/videos/");
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage }); // 👈 כאן הבעיה תוקנה

videoRouter.get('/by-course/:course_id', videoController.getVideosByCourseId);
videoRouter.post('/', upload.single('video'), videoController.createVideo);
videoRouter.put('/:id', videoController.updateVideo);
videoRouter.delete('/:id', videoController.deleteVideo);

export default videoRouter;
