

// import React, { useState } from "react";
// import { useUpdateJobMutation } from "./adminJobsApi";
// import type { Job, FormValues } from "../../../schemas/jobsModel";

// interface EditJobModalProps {
//   job: Job;            // כולל id ו־createdAt
//   onCancel: () => void;
//   onSave: () => void;
// }

// const EditJobModal: React.FC<EditJobModalProps> = ({ job, onCancel, onSave }) => {
//   // מצב מקומי לשדות העריכה, רק מה שיש ב־FormValues
//   const [formValues, setFormValues] = useState<FormValues>({
//     title: job.title,
//     description: job.description,
//     location: job.location,
//     requirements: job.requirements,
//     isActive: job.isActive?? true,
//   });

//   const [updateJob, { isLoading, error }] = useUpdateJobMutation();

//   const handleChange = (field: keyof FormValues, value: string | boolean) => {
//     setFormValues(prev => ({ ...prev, [field]: value }));
//   };

//   const handleSave = async () => {
//     try {
//       await updateJob({ id: job.id, updatedData: formValues }).unwrap();
//       onSave();
//     } catch (e) {
//       console.error("Error updating job:", e);
//     }
//   };

//   return (
//     <div style={{ border: "1px solid #ccc", padding: 10, marginTop: 10 }}>
//       <h3>עריכת משרה</h3>

//       <div>
//         <label>כותרת:</label>
//         <input
//           type="text"
//           value={formValues.title}
//           onChange={e => handleChange("title", e.target.value)}
//         />
//       </div>

//       <div>
//         <label>תיאור:</label>
//         <textarea
//           value={formValues.description}
//           onChange={e => handleChange("description", e.target.value)}
//         />
//       </div>

//       <div>
//         <label>מיקום:</label>
//         <input
//           type="text"
//           value={formValues.location}
//           onChange={e => handleChange("location", e.target.value)}
//         />
//       </div>

//       <div>
//         <label>דרישות:</label>
//         <textarea
//           value={formValues.requirements}
//           onChange={e => handleChange("requirements", e.target.value)}
//         />
//       </div>

//       <div>
//         <label>
//           פעילה:
//           <input
//             type="checkbox"
//             checked={formValues.isActive}
//             onChange={e => handleChange("isActive", e.target.checked)}
//           />
//         </label>
//       </div>

//       <div style={{ marginTop: 10 }}>
//         <button onClick={handleSave} disabled={isLoading}>
//           {isLoading ? "שומר..." : "שמור"}
//         </button>
//         <button onClick={onCancel} style={{ marginLeft: 10 }}>
//           בטל
//         </button>
//       </div>

//       {error && <p style={{ color: "red" }}>שגיאה בעדכון המשרה</p>}
//     </div>
//   );
// };

// export default EditJobModal;

import React, { useState } from "react";
import { useUpdateJobMutation } from "./adminJobsApi";
import type { Job, FormValues } from "../../../schemas/jobsModel";

import {
  Box,
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  TextField,
  Typography,
  CircularProgress,
} from "@mui/material";

interface EditJobModalProps {
  job: Job;
  open: boolean;            // האם הפופאפ פתוח
  onCancel: () => void;
  onSave: () => void;
}

const EditJobModal: React.FC<EditJobModalProps> = ({ job, open, onCancel, onSave }) => {
  const [formValues, setFormValues] = useState<FormValues>({
    title: job.title,
    description: job.description,
    location: job.location,
    requirements: job.requirements,
    isActive: job.isActive ?? true,
  });

  const [updateJob, { isLoading, error }] = useUpdateJobMutation();

  const handleChange = (field: keyof FormValues, value: string | boolean) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    try {
      const dataToSend = {
        ...formValues,
        is_active: formValues.isActive,
      };
      delete (dataToSend as any).isActive;

      await updateJob({ id: job.id, updatedData: dataToSend }).unwrap();
      onSave();
    } catch (e) {
      console.error("Error updating job:", e);
    }
  };

  return (
    <Dialog open={open} onClose={onCancel} maxWidth="sm" fullWidth>
      <DialogTitle>עריכת משרה</DialogTitle>
      <DialogContent dividers>
        <Box component="form" noValidate autoComplete="off" sx={{ mt: 1 }}>
          <TextField
            label="כותרת"
            fullWidth
            margin="normal"
            value={formValues.title}
            onChange={(e) => handleChange("title", e.target.value)}
          />

          <TextField
            label="תיאור"
            fullWidth
            margin="normal"
            multiline
            minRows={3}
            value={formValues.description}
            onChange={(e) => handleChange("description", e.target.value)}
          />

          <TextField
            label="מיקום"
            fullWidth
            margin="normal"
            value={formValues.location}
            onChange={(e) => handleChange("location", e.target.value)}
          />

          <TextField
            label="דרישות"
            fullWidth
            margin="normal"
            multiline
            minRows={3}
            value={formValues.requirements}
            onChange={(e) => handleChange("requirements", e.target.value)}
          />

          <FormControlLabel
            control={
              <Checkbox
                checked={formValues.isActive}
                onChange={(e) => handleChange("isActive", e.target.checked)}
              />
            }
            label="פעילה"
          />

          {error && (
            <Typography color="error" mt={2}>
              שגיאה בעדכון המשרה
            </Typography>
          )}
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onCancel} disabled={isLoading}>בטל</Button>
        <Button onClick={handleSave} variant="contained" disabled={isLoading}>
          {isLoading ? <CircularProgress size={24} color="inherit" /> : "שמור"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditJobModal;
