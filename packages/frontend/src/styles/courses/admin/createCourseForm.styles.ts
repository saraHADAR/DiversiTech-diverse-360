// CreateCourseForm.styles.ts
import { SxProps, Theme } from "@mui/material";

export const createCourseFormStyles: Record<string, SxProps<Theme>> = {
  formWrapper: {
    maxWidth: 500,
    mx: "auto",
    my: 6,
    p: { xs: 2, sm: 4 },
    background: "#fff",
    borderRadius: 8,
    border: "3.5px solid #18181b",
    boxShadow: "0 2px 16px 0 #e0e0e055",
    display: "flex",
    flexDirection: "column",
    gap: 2,
    alignItems: "center",
  },

  title: {
    color: "#222",
    fontWeight: 'bold',
    letterSpacing: 0.5,
    textShadow: "none",
    mb: 2,
    textAlign: "center",
  },

  textField: {
    mb: 1.5,
    input: { color: "#222", fontWeight: 500 },
    label: { color: "#444", fontWeight: 600 },
    "& .MuiOutlinedInput-root": {
      background: "#fafbfc",
      borderRadius: 2,
      "& fieldset": { borderColor: "#e0e0e0" },
      "&:hover fieldset": { borderColor: "#ff4e8e" },
      "&.Mui-focused fieldset": {
        borderColor: "#ff4e8e",
        borderWidth: 2,
      },
    },
    "& .MuiFormHelperText-root": {
      color: "#ff4e8e",
      fontWeight: 500,
    },
  },

  checkbox: {
    color: "#ff4e8e",
  },

  checkboxLabel: {
    color: "#444",
    fontWeight: 600,
  },

  submitButton: {
    background: "#ff4e8e",
    color: "#fff",
    fontWeight: 700,
    borderRadius: 2,
    px: 4,
    py: 1.2,
    fontSize: 18,
    boxShadow: "none",
    mt: 2,
    "&:hover": {
      background: "#fff",
      color: "#ff4e8e",
      border: "2px solid #ff4e8e",
      boxShadow: "none",
      transform: "none",
    },
  },
};
