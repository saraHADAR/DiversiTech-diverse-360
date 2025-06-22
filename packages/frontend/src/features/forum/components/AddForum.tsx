import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCreateForumMutation } from "../fourmApi";
import { Forum } from "../forumTypes";
import ForumPermissionsSelector from "./ForumPermissionsSelector";
import { jwtDecode } from "jwt-decode";
const token = localStorage.getItem("token");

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
type DecodedToken = {
  userId: string;
  role: string;
  [key: string]: any;
};


export default function CreateForumForm() {

  let userRole: string | null = null;
  let userId: string | null = null;

  if (token) {
    const decodedToken = jwtDecode<DecodedToken>(token);
    userRole = decodedToken.role;
    userId = decodedToken.userId;
  }

if (token) {
  const decodedToken = jwtDecode<DecodedToken>(token);
  userId = decodedToken.userId;
}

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
      created_by_user_id: userId!,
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
    <form
      onSubmit={handleSubmit(onSubmit)}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1.5rem",
        direction: "rtl",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <label style={{ fontWeight: "600", fontSize: "1.1rem" }}>
        שם הפורום:
        <input
          {...methods.register("title")}
          placeholder="הקלידי שם פורום..."
          style={{
            width: "100%",
            padding: "0.8rem",
            fontSize: "1rem",
            borderRadius: "8px",
            border: "1px solid #ccc",
            marginTop: "0.4rem",
            boxSizing: "border-box",
          }}
        />
      </label>

      <label style={{ fontWeight: "600", fontSize: "1.1rem" }}>
        תיאור:
        <textarea
          {...methods.register("description")}
          placeholder="תיאור הפורום"
          rows={4}
          style={{
            width: "100%",
            padding: "0.8rem",
            fontSize: "1rem",
            borderRadius: "8px",
            border: "1px solid #ccc",
            marginTop: "0.4rem",
            resize: "vertical",
            boxSizing: "border-box",
            fontFamily: "Arial, sans-serif",
          }}
        />
      </label>

      <ForumPermissionsSelector />

      <button
        type="submit"
        style={{
          padding: "0.9rem",
          fontSize: "1.1rem",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          transition: "background-color 0.3s ease",
        }}
        onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#0056b3")}
        onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#007bff")}
      >
        צור פורום
      </button>
    </form>
  </FormProvider>
);

}
