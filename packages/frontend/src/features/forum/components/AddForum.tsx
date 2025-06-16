import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCreateForumMutation } from "../fourmApi";
import { Forum } from "../forumTypes";
import { useState } from "react";

// סכימת ולידציה עם Zod
const forumSchema = z.object({
  title: z.string().min(1, "יש להזין שם פורום"),
  description: z.string().optional(),
  isPublic: z.boolean(),
  allowedUserIds: z.array(z.string()),
  academicCycleId: z.string().min(1, "יש לבחור מחזור לימודים"),
});

type ForumFormValues = z.infer<typeof forumSchema>;

export default function CreateForumForm() {
  const [createForum] = useCreateForumMutation();
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ForumFormValues>({
    resolver: zodResolver(forumSchema),
    defaultValues: {
      title: "",
      description: "",
      isPublic: true,
      allowedUserIds: [],
      academicCycleId: "",
    },
  });

  const onSubmit = async (data: ForumFormValues) => {
    const newForum: Forum = {
      id: "", // ייווצר בשרת
      title: data.title,
      description: data.description ?? "",
      created_by_user_id: "", // תוסיפי לפי מערכת ההרשאות שלך
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      Forum_Permissions: {
        isPublic: data.isPublic,
        allowedUserIds: data.allowedUserIds,
        academicCycleId: data.academicCycleId,
      },
    };

    try {
      await createForum(newForum).unwrap();
      reset();
      alert("הפורום נוצר בהצלחה!");
    } catch (e) {
      console.error(e);
      alert("אירעה שגיאה ביצירת הפורום.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <label>
        שם הצ'אט:
        <input {...register("title")} />
        {errors.title && <span>{errors.title.message}</span>}
      </label>

      <label>
        תיאור:
        <input {...register("description")} />
      </label>

      <label>
        ציבורי?
        <input type="checkbox" {...register("isPublic")} />
      </label>

      <label>
        משתמשים מורשים (IDs מופרדים בפסיקים):
        <input
          {...register("allowedUserIds", {
            setValueAs: (value) =>
              typeof value === "string" ? value.split(",").map((s) => s.trim()) : [],
          })}
        />
      </label>

      <label>
        מחזור לימודים:
        <input {...register("academicCycleId")} placeholder="הזיני מזהה מחזור" />
        {errors.academicCycleId && <span>{errors.academicCycleId.message}</span>}
      </label>

      <button type="submit">צור פורום</button>
    </form>
  );
}
