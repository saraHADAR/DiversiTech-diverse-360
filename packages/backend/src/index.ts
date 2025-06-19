// 📦 טעינת משתני סביבה
import dotenv from 'dotenv';
dotenv.config();

// 📚 ייבוא ספריות חיצוניות
import express from 'express';
import cors from 'cors';

// 🛣️ ייבוא ראוטים פנימיים
import jobRoutes from './routes/JobRoute';
import forumRoute from './routes/ForumRoute';
import userRouter from './routes/UserRoute';
import coursesRouter from './routes/CourseRoute';
import ResumeRoute from './routes/ResumeRoute';
import forumMessageRouter from './routes/ForumMessageRoute';

// 🗄️ שירותי דאטאבייס (אופציונלי)
import { databaseService } from './services/databaseService';

// ⚙️ יצירת אפליקציה
const app = express();

// 🌍 הגדרות כלליות
const PORT = process.env.PORT || 3001;
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:3000';

// 🔐 Middleware
app.use(cors({
  origin: CORS_ORIGIN,
  credentials: true
}));
app.use(express.json());

// 🛣️ הגדרת ראוטים
app.use('/jobs', jobRoutes);
app.use('/api/courses', coursesRouter);
app.use('/courses', coursesRouter); // אם את משתמשת בזה – אחרת אפשר למחוק
app.use('/files', ResumeRoute);
app.use('/api/forums', forumRoute);
app.use('/api/messages', forumMessageRouter);
app.use('/api/users', userRouter);

// 👋 ראוט ברירת מחדל – כדי לבדוק שהשרת עובד
app.get('/', (req, res) => {
  res.send('🎉 השרת שלך פועל! ברוכה הבאה ל־backend של Diverse360');
});

// 🚀 הפעלת השרת
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🌐 CORS enabled for: ${CORS_ORIGIN}`);

  // 🧪 בדיקת התחברות לבסיס נתונים (אם קיים)
  if (process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY) {
    console.log('🗄️ Initializing database...');
    try {
      databaseService.canInitialize();
      console.log('✅ Database initialized successfully');
    } catch (error) {
      console.error('❌ Database initialization failed');
    }
  } else {
    console.log('📝 Using mock data - Supabase not configured');
  }
});
