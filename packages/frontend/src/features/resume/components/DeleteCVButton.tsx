import { useState } from "react";
import { Button, Dialog, DialogTitle, DialogContent, DialogActions, DialogContentText } from "@mui/material";
import resumeApi from "../resumeApi";

export default function CVCard() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleOpenDialog = () => setIsDialogOpen(true);
  const handleCloseDialog = () => setIsDialogOpen(false);

  const handleDeleteCV = async () => {
    try {
      // await resumeApi.delete("/cv");
      await resumeApi.delete("/my-cv");
      console.log("קורות חיים נמחקו בהצלחה");

      setIsDialogOpen(false);
    } catch (error) {
      console.error("שגיאה", error);
    }
  };

  return (

    <div>

      {/* כפתור מחיקה */}
      <Button variant="outlined" color="error" onClick={handleOpenDialog}>
        מחק קורות חיים
      </Button>

      {/* דיאלוג אישור */}
      <Dialog open={isDialogOpen} onClose={handleCloseDialog}>
        <DialogTitle>אישור מחיקה</DialogTitle>
        <DialogContent>
          <DialogContentText>
            האם את בטוחה שברצונך למחוק את קובץ קורות החיים?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>ביטול</Button>
          <Button onClick={handleDeleteCV} color="error">מחק</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
