import dotenv from "dotenv";
dotenv.config();
import express from 'express';
import cors from 'cors';
import jobRoutes from './routes/JobRoute';
import forumRoute from './routes/ForumRoute';
import userRouter from './routes/UserRoute';
import coursesRouter from './routes/CourseRoute';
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
