import { z } from "zod";

const jobsModel = z.object({
    title: z.string(),
    description: z.string(),
    location: z.string(),
    requirements: z.string(),
    createdAt: z.date(),
    isActive: z.boolean(),
});

export type FormValues = z.infer<typeof jobsModel>;

export default jobsModel;