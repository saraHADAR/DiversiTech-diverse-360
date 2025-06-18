// import { z } from 'zod';

// export const ProjectSchema = z.object({
//   id: z.string().optional(), // בעת יצירה אין צורך, אך בעדכון כן
//   title: z.string().min(1, 'Title is required'),
//   description: z.string().min(1, 'Description is required'),
//   imageUrl: z.string().url('Image URL must be a valid URL'),
//   linkUrl: z.string().url('Link URL must be a valid URL'),
//   isActive: z.boolean(),
//   createdAt: z.string().datetime('createdAt must be a valid ISO datetime'), // אם מגיע מהקליינט
// });

import { z } from "zod";

export const projectSchema = z.object({
  title: z.string().min(2, "הכותרת קצרה מדי"),
  description: z.string().min(5, "תיאור קצר מדי"),
  linkUrl: z.string().url("קישור לא תקין"),
  imageUrl: z.string().url("קישור לתמונה לא תקין"),
  isActive: z.boolean(),
});
