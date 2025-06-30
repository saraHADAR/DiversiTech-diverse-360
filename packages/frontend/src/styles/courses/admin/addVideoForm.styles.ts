import { SxProps, Theme } from "@mui/material";

export const styles = {
  formContainer: {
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
  } as SxProps<Theme>,

  textField: {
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
  } as SxProps<Theme>,

  fileButton: {
    color: "#ff4e8e",
    borderColor: "#ff4e8e",
    fontWeight: 700,
    borderRadius: 2,
    width: "100%",
    py: 1.5,
    "&:hover": {
      background: "#ffecf3",
      borderColor: "#ff4e8e",
    },
  } as SxProps<Theme>,

  buttonContainer: {
    display: "flex",
    justifyContent: "space-between",
    gap: 2,
    width: "100%",
    mt: 2,
  } as SxProps<Theme>,

  submitButton: {
    background: "#ff4e8e",
    color: "#fff",
    fontWeight: 700,
    borderRadius: 2,
    px: 3,
    py: 1,
    flex: 1,
    "&:hover": {
      background: "#fff",
      color: "#ff4e8e",
      border: "2px solid #ff4e8e",
      boxShadow: "none",
    },
  } as SxProps<Theme>,

  cancelButton: {
    color: "#ff4e8e",
    borderColor: "#ff4e8e",
    fontWeight: 700,
    borderRadius: 2,
    flex: 1,
    "&:hover": {
      background: "#ffecf3",
    },
  } as SxProps<Theme>,
};
