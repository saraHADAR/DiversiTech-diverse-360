
// import React, { useState } from 'react';
// import { Project } from './projectTypes';
// import { useDispatch } from 'react-redux';
// import { AppDispatch } from '../../../app/store';
// import { updateProject } from './projectsSlice';

// interface Props {
//   open: boolean;
//   project: Project;
//   onClose: () => void;
// }

// const ProjectEditForm: React.FC<Props> = ({ open, project, onClose }) => {
//   const dispatch = useDispatch<AppDispatch>();

//   const [title, setTitle] = useState(project.title);
//   const [description, setDescription] = useState(project.description);
//   const [imageUrl, setImageUrl] = useState(project.imageUrl);
//   const [linkUrl, setLinkUrl] = useState(project.linkUrl);
//   const [isActive, setIsActive] = useState(project.isActive);

//   if (!open) return null;

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     const updatedData = { title, description, imageUrl, linkUrl, isActive };

//     try {
//       await dispatch(updateProject({ id: project.id, updatedData })).unwrap();
//       onClose();
//     } catch (err) {
//       console.error('שגיאה בעדכון פרויקט:', err);
//     }
//   };

//   const modalStyle: React.CSSProperties = {
//     position: 'fixed',
//     top: 0, left: 0,
//     width: '100vw', height: '100vh',
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     display: 'flex',
//     justifyContent: 'center',
//     alignItems: 'center',
//     zIndex: 1000,
//   };

//   const formStyle: React.CSSProperties = {
//     backgroundColor: 'white',
//     padding: '24px',
//     borderRadius: '12px',
//     width: '400px',
//     display: 'flex',
//     flexDirection: 'column',
//   };

//   return (
//     <div style={modalStyle} onClick={onClose}>
//       <div style={formStyle} onClick={e => e.stopPropagation()}>
//         <h3>עריכת פרויקט</h3>
//         <form onSubmit={handleSubmit}>
//           <label>
//             שם הפרויקט:
//             <input value={title} onChange={e => setTitle(e.target.value)} required />
//           </label>
//           <label>
//             תיאור:
//             <textarea value={description} onChange={e => setDescription(e.target.value)} required />
//           </label>
//           <label>
//             תמונה:
//             <input type="text" value={imageUrl} onChange={e => setImageUrl(e.target.value)} required />
//           </label>
//           <label>
//             קישור:
//             <input type="text" value={linkUrl} onChange={e => setLinkUrl(e.target.value)} required />
//           </label>
//           <label>
//             פעיל:
//             <input type="checkbox" checked={isActive} onChange={e => setIsActive(e.target.checked)} />
//           </label>

//           <div style={{ marginTop: 16 }}>
//             <button type="submit">שמירה</button>
//             <button type="button" onClick={onClose} style={{ marginRight: 10 }}>ביטול</button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default ProjectEditForm;

import React, { useState } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, Checkbox, FormControlLabel, Snackbar, Alert
} from '@mui/material';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../../app/store';
import { Project } from './projectTypes';
import { updateProject } from './projectsSlice';

interface Props {
  open: boolean;
  project: Project;
  onClose: () => void;
}

const isValidUrl = (value: string) =>
  /^https?:\/\/.+\..+/.test(value);

const ProjectEditForm: React.FC<Props> = ({ open, project, onClose }) => {
  const dispatch = useDispatch<AppDispatch>();

  const [title, setTitle] = useState(project.title);
  const [description, setDescription] = useState(project.description);
  const [imageUrl, setImageUrl] = useState(project.imageUrl);
  const [linkUrl, setLinkUrl] = useState(project.linkUrl);
  const [isActive, setIsActive] = useState(project.isActive);

  const [successOpen, setSuccessOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isValidUrl(linkUrl) || !isValidUrl(imageUrl)) {
      return;
    }

    const updatedData = { title, description, imageUrl, linkUrl, isActive };

    try {
      await dispatch(updateProject({ id: project.id, updatedData })).unwrap();
      setSuccessOpen(true);
      onClose();
    } catch (err) {
      console.error('שגיאה בעדכון פרויקט:', err);
    }
  };

  return (
    <>
      <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
        <DialogTitle>עריכת פרויקט</DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              label="שם הפרויקט"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              fullWidth
              required
            />
            <TextField
              label="תיאור"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              fullWidth
              multiline
              required
            />
            <TextField
              label="קישור לתמונה (URL)"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              error={imageUrl !== '' && !isValidUrl(imageUrl)}
              helperText={imageUrl !== '' && !isValidUrl(imageUrl) ? 'קישור לתמונה לא חוקי' : ''}
              fullWidth
              required
            />
            <TextField
              label="קישור לפרויקט (URL)"
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              error={linkUrl !== '' && !isValidUrl(linkUrl)}
              helperText={linkUrl !== '' && !isValidUrl(linkUrl) ? 'כתובת לא חוקית' : ''}
              fullWidth
              required
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                />
              }
              label="פעיל"
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={onClose} color="secondary">ביטול</Button>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={!isValidUrl(linkUrl) || !isValidUrl(imageUrl)}
            >
              שמירה
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <Snackbar
        open={successOpen}
        autoHideDuration={3000}
        onClose={() => setSuccessOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" onClose={() => setSuccessOpen(false)} sx={{ width: '100%' }}>
          הפרויקט עודכן בהצלחה!
        </Alert>
      </Snackbar>
    </>
  );
};

export default ProjectEditForm;
