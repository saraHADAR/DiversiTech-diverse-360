import { SxProps, Theme } from "@mui/material";

export const courseRowStyles: Record<string, SxProps<Theme>> = {
  card: {
    background: "#18181b",
    border: "2.5px solid #ff4e8e",
    borderRadius: 16,
    boxShadow: "0 0 32px 0 #ff4e8e55, 0 2px 16px #18181b99",
    color: "#18181b",
    minHeight: 480,
    minWidth: 280,
    maxWidth: 360,
    p: { xs: 2, sm: 4, md: 5 },
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    transition: "transform 0.18s cubic-bezier(.4,2,.6,1), box-shadow 0.18s cubic-bezier(.4,2,.6,1)",
    position: "relative",
    overflow: "hidden",
    "&:hover": {
      transform: "scale(1.035)",
      boxShadow: "0 0 64px 0 #ff4e8e99, 0 4px 32px #18181bcc",
      borderColor: "#fff",
    },
    "&:before": {
      content: '""',
      position: "absolute",
      inset: 0,
      zIndex: 0,
      background: "none",
      pointerEvents: "none",
    },
  },

  chipBox: {
    position: "absolute",
    top: 12,
    right: 12,
    zIndex: 2,
  },

  chip: {
    fontWeight: 700,
    position: "relative",
    top: 8,
    right: 8,
    fontSize: "clamp(0.8rem, 1.2vw, 1.1rem)",
    px: 1.5,
    py: 0.5,
  },

  cardContent: {
    position: "relative",
    zIndex: 1,
  },

  title: {
    color: "#ff4e8e",
    mb: 2,
    letterSpacing: 1,
    textAlign: "center",
    textShadow: "0 0 12px #ff4e8e99",
    fontWeight: 900,
    fontSize: "clamp(1.7rem, 3vw, 2.7rem)",
  },

  description: {
    mb: 2,
    color: "#18181b",
    opacity: 0.85,
    textAlign: "center",
    fontSize: "clamp(1.1rem, 2vw, 1.5rem)",
  },

  stackRow: {
    mb: 2,
    justifyContent: "center",
  },

  dateText: {
    color: "#ff4e8e",
    fontSize: "clamp(0.9rem, 1.5vw, 1.25rem)",
  },

  subjectLecturer: {
    color: "#ffb6d1",
    fontWeight: 500,
    textAlign: "center",
    fontSize: "clamp(0.95rem, 1.5vw, 1.25rem)",
  },

  cardActions: {
    justifyContent: "space-between",
    px: 2,
    pb: 2,
    zIndex: 1,
  },

  iconButton: {
    color: "#ff4e8e",
    background: "#fff1",
    fontSize: "clamp(1.2rem, 2vw, 2rem)",
    p: { xs: 1, sm: 1.5 },
    "& svg": { fontSize: "clamp(1.2rem, 2vw, 2rem)" },
    "&:hover": { background: "#ff4e8e", color: "#18181b" },
  },

  deleteButton: {
    color: "#fff",
    background: "#fff1",
    fontSize: "clamp(1.2rem, 2vw, 2rem)",
    p: { xs: 1, sm: 1.5 },
    "& svg": { fontSize: "clamp(1.2rem, 2vw, 2rem)" },
    "&:hover": { background: "#ff4e8e", color: "#18181b" },
  },

  manageVideosButton: {
    background: "#ff4e8e",
    color: "#18181b",
    fontWeight: 700,
    borderRadius: 2,
    px: 2.5,
    fontSize: "clamp(1.1rem, 2vw, 1.4rem)",
    boxShadow: "0 2px 8px #ff4e8e55",
    "&:hover": {
      background: "#18181b",
      color: "#ff4e8e",
      border: "2px solid #ff4e8e",
    },
  },
};
