import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Course } from "../../../courses/coursesTypes";
import { useUpdateCourseMutation } from "../../../courses/coursesApi";
import { courseSchema, CourseSchemaType } from "../../../courses/courseSchema";

type Props = {
  editCourse: Course;
  setEditCourse: React.Dispatch<React.SetStateAction<Course | null>>;
};

const EditCourseForm: React.FC<Props> = ({ editCourse, setEditCourse }) => {
  const [updateCourse, { isLoading }] = useUpdateCourseMutation();
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CourseSchemaType>({
    resolver: zodResolver(courseSchema),
    defaultValues: {
      ...editCourse,
      uploadedAt: editCourse.uploadedAt
        ? new Date(editCourse.uploadedAt).toISOString().substring(0, 10)
        : "",
    },
  });

  const onSubmit = async (data: CourseSchemaType) => {
    setApiError(null);
    try {
      await updateCourse({
        ...editCourse,
        ...data,
        uploadedAt: new Date(data.uploadedAt),
      }).unwrap();
      setEditCourse(null);
    } catch (err: any) {
      if (err?.data?.message) {
        setApiError(err.data.message);
      } else if (err.message) {
        setApiError(err.message);
      } else {
        setApiError("שגיאה לא ידועה בעדכון הקורס");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h3>עריכת קורס</h3>

      <input {...register("title")} placeholder="שם הקורס" />
      {errors.title && <p>{errors.title.message}</p>}

      <input {...register("description")} placeholder="תיאור קצר" />
      {errors.description && <p>{errors.description.message}</p>}

      <input type="date" {...register("uploadedAt")} required />
      {errors.uploadedAt && <p>{errors.uploadedAt.message}</p>}

      <input {...register("videoUrl")} placeholder="קישור וידאו" />
      {errors.videoUrl && <p>{errors.videoUrl.message}</p>}

      <input {...register("subject")} placeholder="נושא הקורס" />
      {errors.subject && <p>{errors.subject.message}</p>}

      <input {...register("lecturer")} placeholder="שם המרצה" />
      {errors.lecturer && <p>{errors.lecturer.message}</p>}

      <label>
        פעיל:
        <input type="checkbox" {...register("isActive")} />
      </label>

      <button type="submit" disabled={isLoading}>
        {isLoading ? "שומר..." : "שמור שינויים"}
      </button>

      <button type="button" onClick={() => setEditCourse(null)}>
        ביטול
      </button>

      {apiError && <p>{apiError}</p>}
    </form>
  );
};

export default EditCourseForm;
