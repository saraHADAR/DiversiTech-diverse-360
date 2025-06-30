import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateJobMutation } from "../../../features/jobs/jobsApi";
import { Job } from "../../../types/jobsTypes";

const jobSchema = z.object({
  title: z.string().min(2, "חובה להזין שם משרה"),
  description: z.string().min(10, "נא להזין תיאור משמעותי"),
  location: z.string().min(2, "יש להזין מיקום"),
  requirements: z.string().min(5, "נא לפרט דרישות"),
});

type JobFormData = z.infer<typeof jobSchema>;

interface CreateJobModalProps {
  onClose?: () => void;
  onJobCreated?: (newJob: Job) => void; // ← חדש
}

const CreateJobModal: React.FC<CreateJobModalProps> = ({ onClose,onJobCreated  }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<JobFormData>({
    resolver: zodResolver(jobSchema),
  });

  const [createJob, { isLoading }] = useCreateJobMutation();

  const onSubmit = async (data: JobFormData) => {
    try {
      const newJob = await createJob(data).unwrap(); // ← מחזיר את המשרה שנוצרה
      onJobCreated?.(newJob); // ← שולח למעלה
      alert("המשרה נוספה בהצלחה!");
      reset();
      onClose?.();
    } catch (error) {
      console.error("שגיאה בהוספת משרה:", error);
      alert("אירעה שגיאה בעת שליחת הטופס");
    }
  };
  

  return (
    <div
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "8px",
          width: "90%",
          maxWidth: "500px",
          position: "relative",
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 10,
            left: 10,
            fontSize: "18px",
            background: "transparent",
            border: "none",
            cursor: "pointer",
          }}
        >
          ✖
        </button>

        <form onSubmit={handleSubmit(onSubmit)} style={{ direction: "rtl" }}>
          <h2>הוספת משרה חדשה</h2>

          <label>שם משרה:</label>
          <input {...register("title")} />
          <p>{errors.title?.message}</p>

          <label>תיאור:</label>
          <textarea {...register("description")} />
          <p>{errors.description?.message}</p>

          <label>מיקום:</label>
          <input {...register("location")} />
          <p>{errors.location?.message}</p>

          <label>דרישות:</label>
          <textarea {...register("requirements")} />
          <p>{errors.requirements?.message}</p>

          <button type="submit" disabled={isLoading}>
            {isLoading ? "שולח..." : "הוסף משרה"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateJobModal;
