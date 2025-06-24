// CreateCourseForm.tsx - טופס יצירת קורס משופר (ללא וידאו חובה)
import React from "react";
import { useForm, Controller } from "react-hook-form";
import { useCreateCourseMutation } from "../../../courses/coursesApi";
import { zodResolver } from "@hookform/resolvers/zod";
import { courseFormSchema, CourseSchemaType } from "../../../../schemas/courseSchema";
import {
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Typography,
  Box,
  Alert,
  FormHelperText,
} from "@mui/material";

type Props = {
  onSuccess?: () => void;
};

const CreateCourseForm: React.FC<Props> = ({ onSuccess }) => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CourseSchemaType>({
    resolver: zodResolver(courseFormSchema),
    defaultValues: {
      isActive: true,
    },
  });

  const [createCourse, { isLoading }] = useCreateCourseMutation();
  const [submitError, setSubmitError] = React.useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = React.useState(false);

  const onSubmit = async (data: CourseSchemaType) => {
    setSubmitError(null);
    setSubmitSuccess(false);
    try {
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("description", data.description || "");
      formData.append("uploadedAt", data.uploadedAt);
      formData.append("subject", data.subject);
      formData.append("lecturer", data.lecturer);
      formData.append("isActive", String(data.isActive));
      
      // וידאו הוא אופציונלי כעת
      if (data.videoFile && data.videoFile.length > 0) {
        formData.append("video", data.videoFile[0]);
      }

      await createCourse(formData).unwrap();
      reset();
      setSubmitSuccess(true);

      if (onSuccess) {
        onSuccess();
      }
    } catch (err) {
      console.error("שגיאה ביצירת קורס:", err);
      setSubmitError("שגיאה ביצירת קורס. אנא נסה שוב.");
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{ maxWidth: 500, mx: "auto", display: "flex", flexDirection: "column", gap: 2 }}
      noValidate
    >
      <Typography variant="h5" textAlign="center" mb={2}>
        צור קורס חדש
      </Typography>

      <Controller
        name="title"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="שם הקורס"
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
            label="תיאור הקורס"
            multiline
            rows={3}
            fullWidth
          />
        )}
      />

      <Controller
        name="uploadedAt"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="תאריך"
            type="date"
            error={!!errors.uploadedAt}
            helperText={errors.uploadedAt?.message}
            InputLabelProps={{ shrink: true }}
            fullWidth
            required
          />
        )}
      />

      <Controller
        name="subject"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="נושא הקורס"
            error={!!errors.subject}
            helperText={errors.subject?.message}
            fullWidth
            required
          />
        )}
      />

      <Controller
        name="lecturer"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="שם המרצה"
            error={!!errors.lecturer}
            helperText={errors.lecturer?.message}
            fullWidth
            required
          />
        )}
      />

      <Controller
        name="isActive"
        control={control}
        render={({ field }) => (
          <FormControlLabel
            control={<Checkbox {...field} checked={field.value} />}
            label="פעיל"
          />
        )}
      />

      <Box>
        <Typography variant="body1" gutterBottom>
          וידאו (אופציונלי):
        </Typography>
        <Controller
          name="videoFile"
          control={control}
          render={({ field }) => (
            <input
              type="file"
              accept="video/*"
              onChange={(e) => field.onChange(e.target.files)}
            />
          )}
        />
        <FormHelperText>
          ניתן להוסיף וידאו גם לאחר יצירת הקורס
        </FormHelperText>
        {errors.videoFile && (
          <Typography variant="body2" color="error">
            {(errors.videoFile as any)?.message}
          </Typography>
        )}
      </Box>

      {submitError && <Alert severity="error">{submitError}</Alert>}
      {submitSuccess && <Alert severity="success">קורס נוצר בהצלחה!</Alert>}

      <Button variant="contained" type="submit" disabled={isLoading}>
        {isLoading ? "שולח..." : "צור קורס"}
      </Button>
    </Box>
  );
};

export default CreateCourseForm;
