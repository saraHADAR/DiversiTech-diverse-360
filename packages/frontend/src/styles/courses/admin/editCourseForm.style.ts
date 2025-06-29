import { SxProps, Theme } from "@mui/material";

export const styles = {
  formContainer: {
    maxWidth: 600,
    mx: "auto",
    my: 4,
    p: 3,
    background: "#fff",
    borderRadius: 3,
    border: "3.5px solid #18181b",
    boxShadow: "0 2px 16px 0 #e0e0e055",
    display: "flex",
    flexDirection: "column",
    gap: 2,
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  } as SxProps<Theme>,

  title: {
    color: "#222",
    fontWeight: 'bolder',
    letterSpacing: 0.5,
    mb: 2,
  } as SxProps<Theme>,

  textField: {
    input: { color: "#222", fontWeight: 500 },
    label: { color: "#444", fontWeight: 600 },
    "& .MuiOutlinedInput-root": {
      background: "#fafbfc",
      borderRadius: 2,
      "& fieldset": { borderColor: "#e0e0e0" },
      "&:hover fieldset": { borderColor: "#ff4e8e" },
      "&.Mui-focused fieldset": { borderColor: "#ff4e8e", borderWidth: 2 },
    },
    "& .MuiFormHelperText-root": { color: "#ff4e8e", fontWeight: 500 },
  } as SxProps<Theme>,

  checkbox: {
    color: "#ff4e8e",
  } as SxProps<Theme>,

  checkboxLabel: {
    color: "#444",
    fontWeight: 600,
  } as SxProps<Theme>,

  videoBox: {
    border: "1.5px solid #e0e0e0",
    borderRadius: 2,
    p: 2,
    mb: 2,
    background: "#fafbfc",
  } as SxProps<Theme>,

  videoTitle: {
    fontWeight: 700,
    mb: 0.5,
  } as SxProps<Theme>,

  videoDesc: {
    mb: 1,
    color: "#666",
  } as SxProps<Theme>,

  buttonsBox: {
    display: "flex",
    justifyContent: "space-between",
    mt: 2,
  } as SxProps<Theme>,

  submitBtn: {
    backgroundColor: "#ff4e8e",
    color: "#fff",
    fontWeight: 700,
    borderRadius: 2,
    px: 4,
    py: 1.2,
    fontSize: 16,
    "&:hover": {
      backgroundColor: "#fff",
      color: "#ff4e8e",
      border: "2px solid #ff4e8e",
      boxShadow: "none",
      transform: "none",
    },
  } as SxProps<Theme>,

  cancelBtn: {
    borderColor: "#ff4e8e",
    color: "#ff4e8e",
    fontWeight: 600,
    px: 4,
    py: 1.2,
    "&:hover": {
      backgroundColor: "#ff4e8e",
      color: "#fff",
      borderColor: "#ff4e8e",
      boxShadow: "none",
      transform: "none",
    },
  } as SxProps<Theme>,
};
