import { z } from "zod";

export const courseSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, "חובה להזין שם קורס"),
  description: z.string().optional(),
  uploadedAt: z.date(),
  videoUrl: z.string().url("יש להזין כתובת וידאו תקינה"),
  isActive: z.boolean(),
  subject: z.string().min(1, "חובה להזין נושא קורס"),
  lecturer: z.string().min(1, "חובה להזין שם מרצה"),
});

export type CourseSchemaType = z.infer<typeof courseSchema>;
