import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateForumMutation } from "../fourmApi";
import { ForumPermissions } from "../forumTypes";
import { useState } from "react";

// סכימת ולידציה
const forumSchema = z.object({
  title: z.string().min(1, "יש להזין שם פורום"),
  description: z.string().min(1, "יש להזין תיאור"),
  isPublic: z.boolean(),
  allowedUserIds: z.array(z.string()).optional(),
  academicCycleId: z.string().min(1, "יש לבחור מחזור לימודים"),
});

type ForumFormData = z.infer<typeof forumSchema>;

export default function CreateForumForm() {
  const [createForum, { isLoading, isError, error }] = useCreateForumMutation();
  const {
    register,
    control,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ForumFormData>({
    resolver: zodResolver(forumSchema),
    defaultValues: {
      title: "",
      description: "",
      isPublic: true,
      allowedUserIds: [],
      academicCycleId: "",
    },
  });

  const isPublic = watch("isPublic");

  const onSubmit = async (data: ForumFormData) => {
    const permissions: ForumPermissions = {
      isPublic: data.isPublic,
      allowedUserIds: data.isPublic ? [] : data.allowedUserIds || [],
      academicCycleId: data.academicCycleId,
    };

    await createForum({
      title: data.title,
      description: data.description,
      createdByUserId: "CURRENT_USER_ID", // יש להחליף במזהה המשתמש הנוכחי
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      permissions,
      id: crypto.randomUUID(), // יצירת מזהה רנדומלי, אפשר לשנות בהתאם ל־Backend
    });

    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label>שם פורום</label>
        <input {...register("title")} />
        {errors.title && <p>{errors.title.message}</p>}
      </div>

      <div>
        <label>תיאור</label>
        <textarea {...register("description")} />
        {errors.description && <p>{errors.description.message}</p>}
      </div>

      <div>
        <label>
          <input type="checkbox" {...register("isPublic")} />
          פורום ציבורי
        </label>
      </div>

      {!isPublic && (
        <div>
          <label>משתמשים מורשים (IDs)</label>
          <input
            {...register("allowedUserIds")}
            placeholder="הפרד עם פסיקים"
            onChange={(e) =>
              setValue("allowedUserIds", e.target.value.split(",").map(s => s.trim()))
            }
          />
        </div>
      )}

      <div>
        <label>מחזור לימודים</label>
        <select {...register("academicCycleId")}>
          <option value="">בחר מחזור</option>
          <option value="cycle1">מחזור א</option>
          <option value="cycle2">מחזור ב</option>
        </select>
        {errors.academicCycleId && <p>{errors.academicCycleId.message}</p>}
      </div>

      <button type="submit" disabled={isLoading}>
        {isLoading ? "שולח..." : "צור פורום"}
      </button>

      {isError && <p>שגיאה בשליחה: {(error as any).data?.message || "לא ידועה"}</p>}
    </form>
  );
}

