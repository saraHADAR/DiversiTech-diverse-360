import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Course, CourseVideo } from "../../../../types/coursesTypes";
import { useUpdateCourseMutation } from "../../../courses/coursesApi";
import { useUpdateVideoMutation } from "../../videosApiSlice"; // נוספה קריאה לוידאו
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
  videos: CourseVideo[];
  setEditCourse: React.Dispatch<React.SetStateAction<Course | null>>;
  onSuccess?: () => void;
};

const EditCourseForm: React.FC<Props> = ({
  editCourse,
  videos,
  setEditCourse,
  onSuccess,
}) => {
  const [updateCourse, { isLoading }] = useUpdateCourseMutation();
  const [updateVideo] = useUpdateVideoMutation(); // hook לעדכון וידאו
  const [apiError, setApiError] = useState<string | null>(null);
  const [selectedVideoFiles, setSelectedVideoFiles] = useState<Record<string, File | null>>({});

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CourseSchemaType>({
    resolver: zodResolver(courseFormSchema),
    defaultValues: {
      ...editCourse,
      uploadedAt: editCourse.uploadedAt
        ? new Date(editCourse.uploadedAt).toISOString().substring(0, 10)
        : "",
    },
  });

  const handleVideoFileChange = (videoId: string, file: File | null) => {
    setSelectedVideoFiles((prev) => ({ ...prev, [videoId]: file }));
  };

  const onSubmit = async (data: CourseSchemaType) => {
    setApiError(null);
    try {
      // עדכון פרטי הקורס (ללא וידאו)
      const formData = new FormData();
      formData.append("id", editCourse.id);
      formData.append("title", data.title);
      formData.append("description", data.description || "");
      formData.append("uploadedAt", data.uploadedAt);
      formData.append("subject", data.subject);
      formData.append("lecturer", data.lecturer);
      formData.append("isActive", String(data.isActive));

      const updatedCourse = await updateCourse(formData).unwrap();

      // עדכון וידאוים בנפרד (אם יש שינויים)
      await Promise.all(
        videos.map(async (video) => {
          const file = selectedVideoFiles[video.id];
          if (file) {
            const videoFormData = new FormData();
            videoFormData.append("video", file);
            videoFormData.append("title", video.title);
            videoFormData.append("description", video.description || "");
            videoFormData.append("course_id", editCourse.id);

            const updatedVideo = await updateVideo({ id: video.id, formData: videoFormData }).unwrap();
            console.log("Updated video response:", updatedVideo);

          }
        })
      );

      // עדכון הסטייט רק עם הקורס (ללא שינוי בוידאוים)
      setEditCourse(updatedCourse);

      if (onSuccess) onSuccess();
    } catch (err: any) {
      if (err?.data?.message) setApiError(err.data.message);
      else if (err.message) setApiError(err.message);
      else setApiError("שגיאה לא ידועה בעדכון הקורס");
    }
  };


  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{
        maxWidth: 600,
        mx: "auto",
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      <Typography variant="h5">עריכת קורס</Typography>

      <TextField
        label="שם הקורס"
        {...register("title")}
        error={!!errors.title}
        helperText={errors.title?.message}
      />

      <TextField
        label="תיאור קצר"
        {...register("description")}
        error={!!errors.description}
        helperText={errors.description?.message}
        multiline
        minRows={2}
      />

      <TextField
        label="תאריך"
        type="date"
        {...register("uploadedAt")}
        InputLabelProps={{ shrink: true }}
      />

      <TextField
        label="נושא הקורס"
        {...register("subject")}
        error={!!errors.subject}
      />

      <TextField
        label="שם המרצה"
        {...register("lecturer")}
        error={!!errors.lecturer}
      />

      <FormControlLabel
        control={
          <Checkbox
            {...register("isActive")}
            defaultChecked={editCourse.isActive}
          />
        }
        label="פעיל"
      />

      <Typography variant="h6">סרטונים קיימים:</Typography>
      {videos.map((video) => (
        <Box key={video.id} sx={{ border: "1px solid #ddd", p: 2, mb: 2 }}>
          <Typography>כותרת: {video.title}</Typography>
          <Typography>תיאור: {video.description}</Typography>
          <video width="100%" controls src={video.video_url}></video>
          <Box mt={1}>
            <Typography>החלף סרטון זה:</Typography>
            <input
              type="file"
              accept="video/*"
              onChange={(e) => {
                const file = e.target.files?.[0] || null;
                handleVideoFileChange(video.id, file);
              }}
            />
          </Box>
        </Box>
      ))}

      {apiError && <Alert severity="error">{apiError}</Alert>}

      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Button type="submit" variant="contained" disabled={isLoading}>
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
