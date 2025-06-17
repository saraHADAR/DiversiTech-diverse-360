import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCreateForumMutation } from "../fourmApi";
import { Forum } from "../forumTypes";
import ForumPermissionsSelector from "./ForumPermissionsSelector";

// סכימה
const forumSchema = z.object({
  title: z.string().min(1, "יש להזין שם פורום"),
  description: z.string().optional(),
  isPublic: z.boolean(),
  allowedUserIds: z.array(z.string()),
  academicCycleId: z.string().optional(),
  accessType: z.enum(["public", "specificUsers", "academicCycle"]),
});

type ForumFormValues = z.infer<typeof forumSchema>;

export default function CreateForumForm() {
  const [createForum] = useCreateForumMutation();

  const methods = useForm<ForumFormValues>({
    resolver: zodResolver(forumSchema),
    defaultValues: {
      title: "",
      description: "",
      isPublic: true,
      allowedUserIds: [],
      academicCycleId: "",
      accessType: "public",
    },
  });

  const { handleSubmit, reset } = methods;

  const onSubmit = async (data: ForumFormValues) => {
    const newForum: Forum = {
      id: "",
      title: data.title,
      description: data.description ?? "",
      created_by_user_id: "", // תשלימי לפי ההתחברות
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      Forum_Permissions: {
        isPublic: data.isPublic,
        allowedUserIds: data.allowedUserIds,
        academicCycleId: data.accessType === "academicCycle" ? "משתמש_נוכחי_מחזור" : "",
      },
    };

    try {
      await createForum(newForum).unwrap();
      reset();
      alert("פורום נוצר בהצלחה!");
    } catch (e) {
      console.error(e);
      alert("שגיאה ביצירת הפורום.");
    }
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <label>
          שם הפורום:
          <input {...methods.register("title")} />
        </label>

        <label>
          תיאור:
          <input {...methods.register("description")} />
        </label>

        <ForumPermissionsSelector />

        <button type="submit">צור פורום</button>
      </form>
    </FormProvider>
  );
}
