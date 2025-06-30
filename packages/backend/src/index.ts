// // index.ts
// import dotenv from "dotenv";

// import forumRoute from './routes/ForumRoute';
// import CourseRoute from '../src/routes/CourseRoute'; // 👈 תוודאי שזה השם הנכון
// dotenv.config();

// import express from 'express';
// import cors from 'cors';

// import jobRoutes from './routes/JobRoute';
// import userRouter from './routes/UserRoute';
// import coursesRouter from './routes/CourseRoute';
// import ResumeRoute from './routes/ResumeRoute';
// // import { databaseService } from './services/databaseService';
// import projectRoutes from './routes/ProjectItemRoute';

// // import courseRoutes from './routes/CourseRoute'; // אם מיותר, אפשר למחוק אותו
// import forumMessageRouter from './routes/ForumMessageRoute';
// import videoRouter from './routes/videoRoutes';

// import app from './app'; 

// const PORT = process.env.PORT || 3001;
// const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:3000';
// dotenv.config();

// app.use(cors({
//   origin: CORS_ORIGIN,
//   credentials: true
// }));
// app.use(express.json());

// app.use('/jobs', jobRoutes);
// app.use('/api/courses', coursesRouter);
// app.use('/courses', coursesRouter); 
// app.use('/files', ResumeRoute);
// app.use('/api/forums', forumRoute);
// app.use('/api/messages', forumMessageRouter);
// app.use('/api/users', userRouter);
// app.use('/courses', coursesRouter);
// app.use('/api/projects', projectRoutes);
// app.use('/resumes', ResumeRoute);
// app.use('/api/videos', videoRouter);

// app.get('/', (req, res) => {
//   res.send('🎉 השרת שלך פועל! ברוכה הבאה ל־backend של Diverse360');
// });

// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
// });







// import forumRoute from './routes/ForumRoute';
// import CourseRoute from '../src/routes/CourseRoute'; // 👈 תוודאי שזה השם הנכון
// dotenv.config();

// import dotenv from "dotenv";
// dotenv.config();
// import express from 'express';
// import cors from 'cors';
// import jobRoutes from './routes/JobRoute';
// import userRouter from './routes/UserRoute';
// import coursesRouter from './routes/CourseRoute';
// import ResumeRoute from './routes/ResumeRoute';
// // import { databaseService } from './services/databaseService';
// import projectRoutes from './routes/ProjectItemRoute';

// // import courseRoutes from './routes/CourseRoute'; // אם מיותר, אפשר למחוק אותו
// import forumMessageRouter from './routes/ForumMessageRoute';
// import videoRouter from './routes/videoRoutes';
// import commentsRoute from './routes/CommentRout'
// import app from './app'; 

// const PORT = process.env.PORT || 3001;
// const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:3000';
// app.use(cors({
//   origin: CORS_ORIGIN,
//   credentials: true
// }));
// app.use(express.json());
// app.use('/jobs', jobRoutes);
// app.use('/api/courses', coursesRouter);
// app.use('/courses', coursesRouter);
// app.use('/api/forums', forumRoute);
// app.use('/api/messages', forumMessageRouter);
// app.use('/api/users', userRouter);
// app.use('/courses', coursesRouter);
// app.use('/api/projects', projectRoutes);
// app.use('/resumes', ResumeRoute);
// app.use('/api/videos', videoRouter);
// app.use('/api/comments',commentsRoute)
// app.get('/', (req, res) => {
//   res.send(':tada: השרת שלך פועל! ברוכה הבאה ל־backend של Diverse360');
// });
// // :white_check_mark: זוהי השורה שהייתה חסרה:
// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
//   console.log(`:rocket: Server running on port ${PORT}`);
// });



import dotenv from "dotenv";
import forumRoute from './routes/ForumRoute';
import CourseRoute from '../src/routes/CourseRoute'; // :point_left: תוודאי שזה השם הנכון
dotenv.config();
import express from 'express';
import cors from 'cors';
import jobRoutes from './routes/JobRoute';
import userRouter from './routes/UserRoute';
import coursesRouter from './routes/CourseRoute';
// import ResumeRoute from './routes/ResumeRoute';
// import { databaseService } from './services/databaseService';
import projectRoutes from './routes/ProjectItemRoute';
// import courseRoutes from './routes/CourseRoute'; // אם מיותר, אפשר למחוק אותו
import forumMessageRouter from './routes/ForumMessageRoute';
import videoRouter from './routes/videoRoutes';
import commentsRoute from './routes/CommentRout';
import app from './app';

const PORT = process.env.PORT || 3001;
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:3000';

app.use(cors({
  origin: CORS_ORIGIN,
  credentials: true
}));
app.use(express.json());

app.use('/jobs', jobRoutes);
app.use('/api/courses', coursesRouter);
app.use('/courses', coursesRouter);
app.use('/api/forums', forumRoute);
app.use('/api/messages', forumMessageRouter);
app.use('/api/users', userRouter);
app.use('/courses', coursesRouter);
app.use('/api/projects', projectRoutes);
// app.use('/resumes', ResumeRoute);
app.use('/api/videos', videoRouter);
app.use('/api/comments', commentsRoute);

app.get('/', (req, res) => {
  res.send(':tada: השרת שלך פועל! ברוכה הבאה ל־backend של Diverse360');
});

// 🟢 שמירת השרת למשתנה
const server = app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

// 🔴 טיפול בסגירה נקייה של השרת
process.on('SIGINT', () => {
  server.close(() => {
    console.log('🛑 Server closed gracefully');
    process.exit(0);
  });
});
