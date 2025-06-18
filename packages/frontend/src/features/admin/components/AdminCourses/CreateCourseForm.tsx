
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateCourseMutation } from "../../../courses/coursesApi";
import { courseSchema, CourseSchemaType } from "../../../courses/courseSchema";

const CreateCourseForm: React.FC = () => {
  const [createCourse, { isLoading, error }] = useCreateCourseMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CourseSchemaType>({
    resolver: zodResolver(courseSchema),
    defaultValues: {
      title: "",
      description: "",
      uploadedAt: new Date().toISOString().substring(0, 10), // YYYY-MM-DD
      videoUrl: "",
      isActive: false,
      subject: "",
      lecturer: "",
    },
  });

  const onSubmit = async (data: CourseSchemaType) => {
    try {
      await createCourse({
        ...data,
        uploadedAt: new Date(data.uploadedAt),
      }).unwrap();
      reset(); 
    } catch {
      // טיפול בשגיאות אם צריך
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ maxWidth: 400 }}>
      <h3>הוספת קורס חדש</h3>

      <input {...register("title")} placeholder="שם" />
      {errors.title && <p>{errors.title.message}</p>}

      <input {...register("description")} placeholder="תיאור" />
      {errors.description && <p>{errors.description.message}</p>}

      <input {...register("uploadedAt")} type="date" />
      {errors.uploadedAt && <p>{errors.uploadedAt.message}</p>}

      <input {...register("videoUrl")} placeholder="וידאו" />
      {errors.videoUrl && <p>{errors.videoUrl.message}</p>}

      <input {...register("subject")} placeholder="נושא" />
      {errors.subject && <p>{errors.subject.message}</p>}

      <input {...register("lecturer")} placeholder="מרצה" />
      {errors.lecturer && <p>{errors.lecturer.message}</p>}

      <label>
        פעיל:
        <input {...register("isActive")} type="checkbox" />
      </label>

      <button type="submit" disabled={isLoading}>
        {isLoading ? "שומר..." : "הוסף קורס"}
      </button>

      {error && <p style={{ color: "red" }}>שגיאה ביצירת הקורס</p>}
    </form>
  );
};

export default CreateCourseForm;
