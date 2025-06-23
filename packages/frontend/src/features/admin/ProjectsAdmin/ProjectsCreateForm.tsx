// import React, { useState } from 'react';
// import {
//   Dialog, DialogTitle, DialogContent, DialogActions,
//   TextField, Button, FormControlLabel, Checkbox
// } from '@mui/material';
// import { useDispatch } from 'react-redux';
// import { AppDispatch } from '../../../app/store';
// import { addProject } from './projectsSlice';

// interface ProjectsCreateFormProps {
//   open: boolean;
//   onClose: () => void;
// }

// const ProjectsCreateForm: React.FC<ProjectsCreateFormProps> = ({ open, onClose }) => {
//   const dispatch = useDispatch<AppDispatch>();

//   const [title, setTitle] = useState('');
//   const [description, setDescription] = useState('');
//   const [imageUrl, setImageUrl] = useState('');
//   const [linkUrl, setLinkUrl] = useState('');
//   const [isActive, setIsActive] = useState(true);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     const newProjectData = { title, description, imageUrl, linkUrl, isActive };

//     try {
//       await dispatch(addProject(newProjectData)).unwrap();
//       onClose();
//     } catch (err) {
//       console.error('שגיאה בשמירת פרויקט:', err);
//     }
//   };

//   return (
//     <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
//       <DialogTitle>הוספת פרויקט חדש</DialogTitle>
//       <form onSubmit={handleSubmit}>
//         <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//           <TextField
//             label="שם הפרויקט"
//             value={title}
//             onChange={e => setTitle(e.target.value)}
//             fullWidth
//             required
//           />
//           <TextField
//             label="תיאור"
//             value={description}
//             onChange={e => setDescription(e.target.value)}
//             fullWidth
//             multiline
//             required
//           />
//           <TextField
//             label="תמונה (URL)"
//             value={imageUrl}
//             onChange={e => setImageUrl(e.target.value)}
//             fullWidth
//             required
//           />
//           <TextField
//             label="קישור (URL)"
//             value={linkUrl}
//             onChange={e => setLinkUrl(e.target.value)}
//             fullWidth
//             required
//           />
//           <FormControlLabel
//             control={<Checkbox checked={isActive} onChange={e => setIsActive(e.target.checked)} />}
//             label="פעיל"
//           />
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={onClose} color="secondary">ביטול</Button>
//           <Button type="submit" variant="contained" color="primary">שמירה</Button>
//         </DialogActions>
//       </form>
//     </Dialog>
//   );
// };

// export default ProjectsCreateForm;






// import React, { useState } from 'react';
// import {
//   Dialog, DialogTitle, DialogContent, DialogActions,
//   TextField, Button, FormControlLabel, Checkbox, Snackbar, Alert
// } from '@mui/material';
// import { useDispatch } from 'react-redux';
// import { AppDispatch } from '../../../app/store';
// import { addProject } from './projectsSlice';

// interface ProjectsCreateFormProps {
//   open: boolean;
//   onClose: () => void;
// }

// const isValidUrl = (value: string) =>
//   /^https?:\/\/.+\..+/.test(value);

// const ProjectsCreateForm: React.FC<ProjectsCreateFormProps> = ({ open, onClose }) => {
//   const dispatch = useDispatch<AppDispatch>();

//   const [title, setTitle] = useState('');
//   const [description, setDescription] = useState('');
//   const [imageUrl, setImageUrl] = useState('');
//   const [linkUrl, setLinkUrl] = useState('');
//   const [isActive, setIsActive] = useState(true);
//   const [showError, setShowError] = useState(false);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!isValidUrl(linkUrl) || !isValidUrl(imageUrl)) {
//       setShowError(true);
//       return;
//     }

//     const newProjectData = { title, description, imageUrl, linkUrl, isActive };

//     try {
//       await dispatch(addProject(newProjectData)).unwrap();
//       onClose();
//     } catch (err) {
//       console.error('שגיאה בשמירת פרויקט:', err);
//     }
//   };

//   return (
//     <>
//       <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
//         <DialogTitle>הוספת פרויקט חדש</DialogTitle>
//         <form onSubmit={handleSubmit}>
//           <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//             <TextField
//               label="שם הפרויקט"
//               value={title}
//               onChange={e => setTitle(e.target.value)}
//               fullWidth
//               required
//             />
//             <TextField
//               label="תיאור"
//               value={description}
//               onChange={e => setDescription(e.target.value)}
//               fullWidth
//               multiline
//               required
//             />
//             <TextField
//               label="תמונה (URL)"
//               value={imageUrl}
//               onChange={e => setImageUrl(e.target.value)}
//               error={imageUrl !== '' && !isValidUrl(imageUrl)}
//               helperText={imageUrl !== '' && !isValidUrl(imageUrl) ? 'קישור לתמונה לא חוקי' : ''}
//               fullWidth
//               required
//             />
//             <TextField
//               label="קישור (URL)"
//               value={linkUrl}
//               onChange={e => setLinkUrl(e.target.value)}
//               error={linkUrl !== '' && !isValidUrl(linkUrl)}
//               helperText={linkUrl !== '' && !isValidUrl(linkUrl) ? 'כתובת קישור לא חוקית' : ''}
//               fullWidth
//               required
//             />
//             <FormControlLabel
//               control={<Checkbox checked={isActive} onChange={e => setIsActive(e.target.checked)} />}
//               label="פעיל"
//             />
//           </DialogContent>
//           <DialogActions>
//             <Button onClick={onClose} color="secondary">ביטול</Button>
//             <Button type="submit" variant="contained" color="primary">שמירה</Button>
//           </DialogActions>
//         </form>
//       </Dialog>

//       {/* טוסט שגיאה כללי */}
//       <Snackbar
//         open={showError}
//         autoHideDuration={4000}
//         onClose={() => setShowError(false)}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
//       >
//         <Alert severity="error" onClose={() => setShowError(false)} sx={{ width: '100%' }}>
//           יש שדות עם ערכים לא תקינים, נא לתקן לפני שמירה.
//         </Alert>
//       </Snackbar>
//     </>
//   );
// };

// export default ProjectsCreateForm;







import React, { useState } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, FormControlLabel, Checkbox, Snackbar, Alert
} from '@mui/material';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../../app/store';
import { addProject } from './projectsSlice';
import { supabase } from '../../../config/supabaseConfig';

interface ProjectsCreateFormProps {
  open: boolean;
  onClose: () => void;
}

const isValidUrl = (value: string) => /^https?:\/\/.+\..+/.test(value);

const ProjectsCreateForm: React.FC<ProjectsCreateFormProps> = ({ open, onClose }) => {
  const dispatch = useDispatch<AppDispatch>();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  // שדות שגיאה
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrors(prev => ({ ...prev, imageFile: '' })); // לנקות שגיאה אם הייתה
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
    }
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!title.trim()) newErrors.title = 'יש למלא שם פרויקט';
    if (!description.trim()) newErrors.description = 'יש למלא תיאור';
    if (!imageFile) newErrors.imageFile = 'יש להעלות תמונה';
    if (!linkUrl.trim() || !isValidUrl(linkUrl)) newErrors.linkUrl = 'כתובת קישור לא חוקית';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setUploading(true);
    try {
      // העלאת התמונה ל-Supabase
      const fileExt = imageFile!.name.split('.').pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('images')
        .upload(filePath, imageFile!);

      if (uploadError) {
        setErrors(prev => ({ ...prev, imageFile: 'שגיאה בהעלאת התמונה' }));
        throw uploadError;
      }

      const { data } = supabase.storage.from('images').getPublicUrl(filePath);
      const imageUrl = data.publicUrl;

      const newProjectData = {
        title,
        description,
        imageUrl,
        linkUrl,
        isActive,
      };

      await dispatch(addProject(newProjectData)).unwrap();
      onClose();

      // ניקוי שדות לאחר הצלחה
      setTitle('');
      setDescription('');
      setLinkUrl('');
      setImageFile(null);
      setErrors({});
    } catch (err) {
      console.error('שגיאה בהעלאה:', err);
      // אפשר להראות טוסט או שגיאה כללית פה אם רוצים
    } finally {
      setUploading(false);
    }
  };

  return (
    <>
      <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
        <DialogTitle>הוספת פרויקט חדש</DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              label="שם הפרויקט"
              value={title}
              onChange={e => setTitle(e.target.value)}
              fullWidth
              required
              error={!!errors.title}
              helperText={errors.title}
            />
            <TextField
              label="תיאור"
              value={description}
              onChange={e => setDescription(e.target.value)}
              fullWidth
              multiline
              required
              error={!!errors.description}
              helperText={errors.description}
            />
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              required
              style={{ marginTop: 8 }}
            />
            {errors.imageFile && (
              <div style={{ color: 'red', fontSize: 12, marginTop: 4 }}>{errors.imageFile}</div>
            )}
            <TextField
              label="קישור (URL)"
              value={linkUrl}
              onChange={e => setLinkUrl(e.target.value)}
              error={!!errors.linkUrl}
              helperText={errors.linkUrl}
              fullWidth
              required
            />
            <FormControlLabel
              control={<Checkbox checked={isActive} onChange={e => setIsActive(e.target.checked)} />}
              label="פעיל"
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={onClose} color="secondary" disabled={uploading}>
              ביטול
            </Button>
            <Button type="submit" variant="contained" color="primary" disabled={uploading}>
              {uploading ? 'מעלה...' : 'שמירה'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </>
  );
};

export default ProjectsCreateForm;
