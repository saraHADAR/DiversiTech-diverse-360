
import { z } from "zod";

export const courseSchema = z.object({
  title: z.string().min(1, "שם הקורס חובה"),
  description: z.string().optional(),
  uploadedAt: z.string().min(1, "תאריך חובה"), 
  videoUrl: z.string().url("קישור וידאו לא תקין"),
  subject: z.string().min(1, "נושא הקורס חובה"),
  lecturer: z.string().min(1, "שם המרצה חובה"),
  isActive: z.boolean(),
});

export type CourseSchemaType = z.infer<typeof courseSchema>;
