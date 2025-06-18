import React from "react";
import { useForm, FormProvider } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Forum } from "../forumTypes";
import { useUpdateForumMutation } from "../fourmApi";
import ForumPermissionsSelector from "./ForumPermissionsSelector";

const forumEditSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  isPublic: z.boolean(),
  allowedUserIds: z.array(z.string()),
  academicCycleId: z.string().optional(),
  accessType: z.enum(["public", "specificUsers", "academicCycle"]),
});

type ForumEditFormValues = z.infer<typeof forumEditSchema>;

interface EditForumProps {
  forum: Forum;
  onCancel: () => void;
  onSave: () => void;
}

const EditForum: React.FC<EditForumProps> = ({ forum, onCancel, onSave }) => {
  const [updateForum, { isLoading, error }] = useUpdateForumMutation();

  const accessType = forum.Forum_Permissions.isPublic
    ? "public"
    : forum.Forum_Permissions.academicCycleId
      ? "academicCycle"
      : "specificUsers";

  const methods = useForm<ForumEditFormValues>({
    resolver: zodResolver(forumEditSchema),
    defaultValues: {
      title: forum.title,
      description: forum.description,
      isPublic: forum.Forum_Permissions.isPublic,
      allowedUserIds: forum.Forum_Permissions.allowedUserIds,
      academicCycleId: forum.Forum_Permissions.academicCycleId,
      accessType,
    },
  });

  const onSubmit = async (data: ForumEditFormValues) => {
    try {
      await updateForum({
        id: forum.id,
        title: data.title,
        description: data.description ?? "",
        created_by_user_id: forum.created_by_user_id,
        created_at: forum.created_at,
        updated_at: new Date().toISOString(),
        Forum_Permissions: {
          isPublic: data.isPublic,
          allowedUserIds: data.allowedUserIds,
          academicCycleId: data.accessType === "academicCycle" ? data.academicCycleId ?? "" : ""
        },
      }).unwrap();

      onSave();
    } catch (e) {
      console.error("Error updating forum:", e);
    }
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <label>
          שם פורום:
          <input {...methods.register("title")} />
        </label>

        <label>
          תיאור:
          <textarea {...methods.register("description")} rows={3} />
        </label>

        <ForumPermissionsSelector />

        <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
          <button type="submit" disabled={isLoading}>
            {isLoading ? "שומר..." : "שמור"}
          </button>
          <button type="button" onClick={onCancel}>
            בטל
          </button>
        </div>

        {error && <p style={{ color: "red" }}>שגיאה בעדכון הפורום</p>}
      </form>
    </FormProvider>
  );
};

export default EditForum;
