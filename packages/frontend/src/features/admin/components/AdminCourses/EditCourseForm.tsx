import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Course } from "../../../../types/coursesTypes";
import { useUpdateCourseMutation } from "../../../courses/coursesApi";
import {
  courseFormSchema,
  CourseSchemaType,
} from "../../../../schemas/courseSchema";

import {
  TextField,
  Checkbox,
  FormControlLabel,
  Button,
  Typography,
  Box,
  Alert,
} from "@mui/material";

type Props = {
  editCourse: Course;
  setEditCourse: React.Dispatch<React.SetStateAction<Course | null>>;
};

const EditCourseForm: React.FC<Props> = ({ editCourse, setEditCourse }) => {
  const [updateCourse, { isLoading }] = useUpdateCourseMutation();
  const [apiError, setApiError] = useState<string | null>(null);
  const [selectedVideoFile, setSelectedVideoFile] = useState<File | null>(null);

  const {
    control,
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<CourseSchemaType>({
    resolver: zodResolver(courseFormSchema),
    defaultValues: {
      ...editCourse,
      uploadedAt: editCourse.uploadedAt
        ? new Date(editCourse.uploadedAt).toISOString().substring(0, 10)
        : "",
      videoFile: undefined,
    },
  });

  const onSubmit = async (data: CourseSchemaType) => {
    setApiError(null);
    try {
      const formData = new FormData();
      formData.append("id", editCourse.id);
      formData.append("title", data.title);
      formData.append("description", data.description || "");
      formData.append("uploadedAt", data.uploadedAt);
      formData.append("subject", data.subject);
      formData.append("lecturer", data.lecturer);
      formData.append("isActive", String(data.isActive));

      if (selectedVideoFile) {
        formData.append("video", selectedVideoFile);
      } else if (editCourse.videoPath) {
        formData.append("videoPath", editCourse.videoPath);
      }

      const updatedCourse = await updateCourse(formData).unwrap();
      setEditCourse(updatedCourse);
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
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{ maxWidth: 500, mx: "auto", display: "flex", flexDirection: "column", gap: 2 }}
    >
      <Typography variant="h5" component="h3" mb={1}>
        עריכת קורס
      </Typography>

      <TextField
        label="שם הקורס"
        {...register("title")}
        error={!!errors.title}
        helperText={errors.title?.message}
        fullWidth
      />

      <TextField
        label="תיאור קצר"
        {...register("description")}
        error={!!errors.description}
        helperText={errors.description?.message}
        fullWidth
        multiline
        minRows={2}
      />

      <TextField
        label="תאריך"
        type="date"
        {...register("uploadedAt")}
        error={!!errors.uploadedAt}
        helperText={errors.uploadedAt?.message}
        InputLabelProps={{ shrink: true }}
        fullWidth
      />

      <TextField
        label="נושא הקורס"
        {...register("subject")}
        error={!!errors.subject}
        helperText={errors.subject?.message}
        fullWidth
      />

      <TextField
        label="שם המרצה"
        {...register("lecturer")}
        error={!!errors.lecturer}
        helperText={errors.lecturer?.message}
        fullWidth
      />

      <FormControlLabel
        control={<Checkbox {...register("isActive")} defaultChecked={editCourse.isActive} />}
        label="פעיל"
      />

      <Box>
        <Typography variant="body1" gutterBottom>
          שינוי סרטון:
        </Typography>
        <input
          type="file"
          accept="video/*"
          onChange={(e) => {
            const file = e.target.files?.[0] || null;
            setSelectedVideoFile(file);
            setValue("videoFile", file as any);
          }}
        />
        {errors.videoFile && (
          <Typography color="error" variant="body2">
            {(errors.videoFile as any)?.message}
          </Typography>
        )}
        <Typography variant="body2" mt={1}>
          הסרטון הנוכחי: {editCourse.videoUrl}
        </Typography>
      </Box>

      {apiError && (
        <Alert severity="error" sx={{ mt: 1 }}>
          {apiError}
        </Alert>
      )}

      <Box sx={{ display: "flex", justifyContent: "space-between", mt: 2 }}>
        <Button variant="contained" type="submit" disabled={isLoading}>
          {isLoading ? "שומר..." : "שמור שינויים"}
        </Button>
        <Button variant="outlined" onClick={() => setEditCourse(null)}>
          ביטול
        </Button>
      </Box>
    </Box>
  );
};

export default EditCourseForm;
