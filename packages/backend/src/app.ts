import express, { Express } from "express";
import cors from "cors";

import authRoutes from "./routes/authRoutes";
import jobRouter from './routes/JobRoute';
import forumRoute from './routes/ForumRoute';
import userRouter from './routes/UserRoute';
import coursesRouter from './routes/CourseRoute';
import forumMessageRouter from './routes/ForumMessageRoute';
import informationCarouselRoute from './routes/InfoCarouselRoute';
import projectCarouselRoute from './routes/ProjectCarouselRoute';
import ResumeUploadRoute from './routes/ResumeUploadRoute';
import ResumeAnalysisRoute from './routes/ResumeAnalysisRoute';


const app: Express = express();
const CORS_ORIGIN = process.env.CORS_ORIGIN ?? 'http://localhost:3000';

app.use(cors({
  origin: CORS_ORIGIN,
  credentials: true,
}));
app.use(express.json());

console.log("✅ Backend server initialized");


app.use("/api/auth", authRoutes);
app.use("/jobs", jobRouter);
app.use("/api/courses", coursesRouter);
app.use("/api/forums", forumRoute);
app.use("/api/messages", forumMessageRouter);
app.use("/api/users", userRouter);
app.use("/api/info-carousel", informationCarouselRoute);
app.use("/api/project-carousel", projectCarouselRoute);
app.use("/resumes", ResumeUploadRoute);
app.use("/analyze-resume", ResumeAnalysisRoute);

console.log('✅ Routes mounted successfully');

export default app;
