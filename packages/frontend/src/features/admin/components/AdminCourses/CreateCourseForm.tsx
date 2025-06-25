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
  ThemeProvider,
} from "@mui/material";
import { createTheme } from "@mui/material/styles";

const adminFormTheme = createTheme({
  palette: {
    primary: { main: "#ff4e8e" },
    secondary: { main: "#18181b" },
  },
});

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
    <ThemeProvider theme={adminFormTheme}>
      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        sx={{
          maxWidth: 500,
          mx: "auto",
          my: 6,
          p: { xs: 2, sm: 4 },
          background: "#fff", // clean white background
          borderRadius: 8,
          border: "3.5px solid #18181b", // thick black border
          boxShadow: "0 2px 16px 0 #e0e0e055",
          display: "flex",
          flexDirection: "column",
          gap: 2,
          alignItems: 'center',
        }}
        noValidate
      >
        <Typography
          variant="h5"
          textAlign="center"
          mb={2}
          sx={{
            color: "#222",
            fontWeight: 800,
            letterSpacing: 0.5,
            textShadow: "none",
          }}
        >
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
              variant="outlined"
              sx={{
                mb: 1.5,
                input: { color: '#222', fontWeight: 500 },
                label: { color: '#444', fontWeight: 600 },
                '& .MuiOutlinedInput-root': {
                  background: '#fafbfc',
                  borderRadius: 2,
                  '& fieldset': { borderColor: '#e0e0e0' },
                  '&:hover fieldset': { borderColor: '#ff4e8e' },
                  '&.Mui-focused fieldset': { borderColor: '#ff4e8e', borderWidth: 2 },
                },
                '& .MuiFormHelperText-root': { color: '#ff4e8e', fontWeight: 500 },
              }}
              InputLabelProps={{ style: { color: '#444', fontWeight: 600 } }}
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
              variant="outlined"
              sx={{
                mb: 1.5,
                input: { color: '#222', fontWeight: 500 },
                label: { color: '#444', fontWeight: 600 },
                '& .MuiOutlinedInput-root': {
                  background: '#fafbfc',
                  borderRadius: 2,
                  '& fieldset': { borderColor: '#e0e0e0' },
                  '&:hover fieldset': { borderColor: '#ff4e8e' },
                  '&.Mui-focused fieldset': { borderColor: '#ff4e8e', borderWidth: 2 },
                },
                '& .MuiFormHelperText-root': { color: '#ff4e8e', fontWeight: 500 },
              }}
              InputLabelProps={{ style: { color: '#444', fontWeight: 600 } }}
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
              InputLabelProps={{ shrink: true, style: { color: '#444', fontWeight: 600 } }}
              fullWidth
              required
              variant="outlined"
              sx={{
                mb: 1.5,
                input: { color: '#222', fontWeight: 500 },
                label: { color: '#444', fontWeight: 600 },
                '& .MuiOutlinedInput-root': {
                  background: '#fafbfc',
                  borderRadius: 2,
                  '& fieldset': { borderColor: '#e0e0e0' },
                  '&:hover fieldset': { borderColor: '#ff4e8e' },
                  '&.Mui-focused fieldset': { borderColor: '#ff4e8e', borderWidth: 2 },
                },
                '& .MuiFormHelperText-root': { color: '#ff4e8e', fontWeight: 500 },
              }}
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
              variant="outlined"
              sx={{
                mb: 1.5,
                input: { color: '#222', fontWeight: 500 },
                label: { color: '#444', fontWeight: 600 },
                '& .MuiOutlinedInput-root': {
                  background: '#fafbfc',
                  borderRadius: 2,
                  '& fieldset': { borderColor: '#e0e0e0' },
                  '&:hover fieldset': { borderColor: '#ff4e8e' },
                  '&.Mui-focused fieldset': { borderColor: '#ff4e8e', borderWidth: 2 },
                },
                '& .MuiFormHelperText-root': { color: '#ff4e8e', fontWeight: 500 },
              }}
              InputLabelProps={{ style: { color: '#444', fontWeight: 600 } }}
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
              variant="outlined"
              sx={{
                mb: 1.5,
                input: { color: '#222', fontWeight: 500 },
                label: { color: '#444', fontWeight: 600 },
                '& .MuiOutlinedInput-root': {
                  background: '#fafbfc',
                  borderRadius: 2,
                  '& fieldset': { borderColor: '#e0e0e0' },
                  '&:hover fieldset': { borderColor: '#ff4e8e' },
                  '&.Mui-focused fieldset': { borderColor: '#ff4e8e', borderWidth: 2 },
                },
                '& .MuiFormHelperText-root': { color: '#ff4e8e', fontWeight: 500 },
              }}
              InputLabelProps={{ style: { color: '#444', fontWeight: 600 } }}
            />
          )}
        />

        <Controller
          name="isActive"
          control={control}
          render={({ field }) => (
            <FormControlLabel
              control={<Checkbox {...field} checked={field.value} sx={{ color: '#ff4e8e' }} />}
              label={<span style={{ color: '#444', fontWeight: 600 }}>פעיל</span>}
            />
          )}
        />

        {submitError && <Alert severity="error">{submitError}</Alert>}
        {submitSuccess && <Alert severity="success">קורס נוצר בהצלחה!</Alert>}

        <Button
          variant="contained"
          type="submit"
          disabled={isLoading}
          sx={{
            background: "#ff4e8e",
            color: "#fff",
            fontWeight: 700,
            borderRadius: 2,
            px: 4,
            py: 1.2,
            fontSize: 18,
            boxShadow: "none",
            mt: 2,
            '&:hover': {
              background: "#fff",
              color: "#ff4e8e",
              border: "2px solid #ff4e8e",
              boxShadow: "none",
              transform: "none",
            },
          }}
        >
          {isLoading ? "שולח..." : "צור קורס"}
        </Button>
      </Box>
    </ThemeProvider>
  );
};

export default CreateCourseForm;
