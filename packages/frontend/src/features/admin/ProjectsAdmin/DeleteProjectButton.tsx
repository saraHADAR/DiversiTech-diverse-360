import React, { useState } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../../app/store";
import { removeProject } from "./projectsSlice";
import {
  Button,
  CircularProgress,
  Typography,
  Box,
  Fade,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

interface Props {
  id: string;
}

const DeleteProjectButton: React.FC<Props> = ({ id }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleted, setDeleted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false); // עבור הדיאלוג

  const handleDelete = async () => {
    setError(null);
    setIsDeleting(true);

    try {
      await dispatch(removeProject(id)).unwrap();
      setDeleted(true);
      setConfirmOpen(false);
    } catch (err: any) {
      console.error("שגיאה במחיקה:", err);
      setError(err?.message || "שגיאה לא ידועה");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <Box sx={{ position: "absolute", top: 10, left: 10 }}>
        {deleted ? (
          <Button size="small" variant="outlined" color="success" disabled>
            ✅ נמחק
          </Button>
        ) : (
          <Button
            onClick={() => setConfirmOpen(true)}
            disabled={isDeleting}
            size="small"
            variant="contained"
            color="error"
            startIcon={
              isDeleting ? (
                <CircularProgress size={16} color="inherit" />
              ) : (
                <DeleteIcon />
              )
            }
            sx={{
              fontSize: "0.75rem",
              padding: "4px 10px",
              textTransform: "none",
            }}
          >
            {isDeleting ? "מוחק..." : "מחק"}
          </Button>
        )}
      </Box>

      {/* דיאלוג אישור מחיקה */}
      <Dialog
        open={confirmOpen}
        onClose={() => !isDeleting && setConfirmOpen(false)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>אישור מחיקה</DialogTitle>
        <DialogContent>
          <Typography>האם את בטוחה שברצונך למחוק את הפרויקט?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)} disabled={isDeleting}>
            ביטול
          </Button>
          <Button
            onClick={handleDelete}
            color="error"
            variant="contained"
            disabled={isDeleting}
          >
            {isDeleting ? "מוחק..." : "מחק"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* הודעת שגיאה במרכז הדף */}
      {error && (
        <Fade in>
          <Box
            sx={{
              position: "fixed",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              zIndex: 1300,
            }}
          >
            <Paper
              elevation={6}
              sx={{
                px: 4,
                py: 3,
                bgcolor: "#fff0f0",
                border: "1px solid #f44336",
                borderRadius: 2,
                minWidth: 300,
                textAlign: "center",
              }}
            >
              <Typography variant="h6" color="error" fontWeight="bold">
                ⚠ שגיאה במחיקת הפרויקט
              </Typography>
              <Typography variant="body1" color="error" mt={1}>
                {error}
              </Typography>
              <Button
                onClick={() => setError(null)}
                variant="outlined"
                color="error"
                sx={{ mt: 2 }}
              >
                סגור
              </Button>
            </Paper>
          </Box>
        </Fade>
      )}
    </>
  );
};

export default DeleteProjectButton;
