// AddVideoToCourseForm.tsx - טופס חדש להוספת וידאו לקורס קיים
import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { useCreateVideoMutation } from "../../videosApiSlice";
import {
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  FormHelperText,
} from "@mui/material";

type Props = {
  course_id: string;
  courseName: string;
  onSuccess?: () => void;
  onCancel?: () => void;
};

interface VideoFormData {
  title: string;
  description?: string;
  videoFile: FileList;
}

const AddVideoToCourseForm: React.FC<Props> = ({ course_id, courseName, onSuccess, onCancel }) => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<VideoFormData>();

  const [createVideo, { isLoading }] = useCreateVideoMutation();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const onSubmit = async (data: VideoFormData) => {
    setSubmitError(null);
    setSubmitSuccess(false);

    if (!data.videoFile || data.videoFile.length === 0) {
      setSubmitError("נא לבחור קובץ וידאו");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("course_id", course_id);
      formData.append("title", data.title);
      formData.append("description", data.description || "");
      formData.append("video", data.videoFile[0]);
      await createVideo(formData).unwrap();
      reset();
      setSubmitSuccess(true);

      if (onSuccess) {
        setTimeout(() => onSuccess(), 1500); // נותן זמן להראות הודעת הצלחה
      }
    } catch (err: any) {
      console.error("שגיאה בהוספת וידאו:", err);
      setSubmitError(err?.data?.message || "שגיאה בהוספת וידאו. אנא נסה שוב.");
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{ maxWidth: 500, mx: "auto", display: "flex", flexDirection: "column", gap: 2 }}
      noValidate
    >
      <Typography variant="h5" textAlign="center" mb={1}>
        הוסף וידאו לקורס
      </Typography>
      <Typography variant="subtitle1" textAlign="center" color="text.secondary" mb={2}>
        {courseName}
      </Typography>

      <Controller
        name="title"
        control={control}
        rules={{ required: "נא להזין כותרת לוידאו" }}
        render={({ field }) => (
          <TextField
            {...field}
            label="כותרת הוידאו"
            error={!!errors.title}
            helperText={errors.title?.message}
            fullWidth
            required
          />
        )}
      />

      <Controller
        name="description"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="תיאור הוידאו"
            multiline
            rows={3}
            fullWidth
          />
        )}
      />

      <Box>
        <Typography variant="body1" gutterBottom>
          בחר קובץ וידאו:
        </Typography>
        <Controller
          name="videoFile"
          control={control}
          rules={{ required: "נא לבחור קובץ וידאו" }}
          render={({ field }) => (
            <input
              type="file"
              accept="video/*"
              onChange={(e) => field.onChange(e.target.files)}
              style={{ width: "100%" }}
            />
          )}
        />
        {errors.videoFile && (
          <Typography variant="body2" color="error" mt={1}>
            {errors.videoFile.message}
          </Typography>
        )}
      </Box>

      {submitError && <Alert severity="error">{submitError}</Alert>}
      {submitSuccess && <Alert severity="success">וידאו נוסף בהצלחה לקורס!</Alert>}

      <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2, mt: 2 }}>
        <Button variant="contained" type="submit" disabled={isLoading} sx={{ flex: 1 }}>
          {isLoading ? "מעלה..." : "הוסף וידאו"}
        </Button>
        {onCancel && (
          <Button variant="outlined" onClick={onCancel} sx={{ flex: 1 }}>
            ביטול
          </Button>
        )}
      </Box>
    </Box>
  );
};

export default AddVideoToCourseForm;