
// import React, { useState } from 'react';
// import {
//   Dialog, DialogTitle, DialogContent, DialogActions,
//   TextField, Button, FormControlLabel, Checkbox, Snackbar, Alert
// } from '@mui/material';
// import { useDispatch } from 'react-redux';
// import { AppDispatch } from '../../../app/store';
// import { addProject } from './projectsSlice';
// import { supabase } from '../../../config/supabaseConfig';

// interface ProjectsCreateFormProps {
//   open: boolean;
//   onClose: () => void;
// }

// const isValidUrl = (value: string) => /^https?:\/\/.+\..+/.test(value);

// const ProjectsCreateForm: React.FC<ProjectsCreateFormProps> = ({ open, onClose }) => {
//   const dispatch = useDispatch<AppDispatch>();

//   const [title, setTitle] = useState('');
//   const [description, setDescription] = useState('');
//   const [imageFile, setImageFile] = useState<File | null>(null);
//   const [linkUrl, setLinkUrl] = useState('');
//   const [isActive, setIsActive] = useState(true);
//   const [uploading, setUploading] = useState(false);

//   // שדות שגיאה
//   const [errors, setErrors] = useState<{ [key: string]: string }>({});

//   const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setErrors(prev => ({ ...prev, imageFile: '' })); // לנקות שגיאה אם הייתה
//     const file = e.target.files?.[0];
//     if (file) {
//       setImageFile(file);
//     }
//   };

//   const validate = () => {
//     const newErrors: { [key: string]: string } = {};
//     if (!title.trim()) newErrors.title = 'יש למלא שם פרויקט';
//     if (!description.trim()) newErrors.description = 'יש למלא תיאור';
//     if (!imageFile) newErrors.imageFile = 'יש להעלות תמונה';
//     if (!linkUrl.trim() || !isValidUrl(linkUrl)) newErrors.linkUrl = 'כתובת קישור לא חוקית';
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!validate()) return;
//     if (!imageFile) {
//       alert('אנא בחרי תמונה להעלאה');
//       return;
//     }

//     const formData = new FormData();
//     formData.append('title', title);
//     formData.append('description', description);
//     formData.append('isActive', JSON.stringify(isActive));
//     formData.append('imageFile', imageFile);

//     setUploading(true);
//     try {
//       // העלאת התמונה ל-Supabase
//       const fileExt = imageFile!.name.split('.').pop();
//       const fileName = `${Date.now()}.${fileExt}`;
//       const filePath = `${fileName}`;

//       const { error: uploadError } = await supabase.storage
//         .from('images')
//         .upload(filePath, imageFile!);

//       if (uploadError) {
//         setErrors(prev => ({ ...prev, imageFile: 'שגיאה בהעלאת התמונה' }));
//         throw uploadError;
//       }

//       const { data } = supabase.storage.from('images').getPublicUrl(filePath);
//       const imageUrl = data.publicUrl;

//       const newProjectData = {
//         title,
//         description,
//         imageUrl,
//         linkUrl,
//         isActive,
//       };

//       await dispatch(addProject(newProjectData)).unwrap();
//       const res = await fetch('/api/projects', {
//         method: 'POST',
//         body: formData,
//       });

//       if (!res.ok) throw new Error('שגיאה בשרת');
//       const data = await res.json();
//       await dispatch(addProject(data)).unwrap();
//       onClose();

//       // ניקוי שדות לאחר הצלחה
//       setTitle('');
//       setDescription('');
//       setLinkUrl('');
//       setImageFile(null);
//       setErrors({});
//     } catch (err) {
//       console.error('שגיאה בהעלאה:', err);
//       // אפשר להראות טוסט או שגיאה כללית פה אם רוצים
//     } finally {
//       setUploading(false);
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
//               error={!!errors.title}
//               helperText={errors.title}
//             />
//             <TextField
//               label="תיאור"
//               value={description}
//               onChange={e => setDescription(e.target.value)}
//               fullWidth
//               multiline
//               required
//               error={!!errors.description}
//               helperText={errors.description}
//             />
//             <input
//               type="file"
//               accept="image/*"
//               onChange={handleImageChange}
//               required
//               style={{ marginTop: 8 }}
//             />
//             {errors.imageFile && (
//               <div style={{ color: 'red', fontSize: 12, marginTop: 4 }}>{errors.imageFile}</div>
//             )}
//             <TextField
//               label="קישור (URL)"
//               value={linkUrl}
//               onChange={e => setLinkUrl(e.target.value)}
//               error={!!errors.linkUrl}
//               helperText={errors.linkUrl}
//               fullWidth
//               required
//             />
//             <FormControlLabel
//               control={<Checkbox checked={isActive} onChange={e => setIsActive(e.target.checked)} />}
//               label="פעיל"
//             />
//           </DialogContent>
//           <DialogActions>
//             <Button onClick={onClose} color="secondary" disabled={uploading}>
//               ביטול
//             </Button>
//             <Button type="submit" variant="contained" color="primary" disabled={uploading}>
//               {uploading ? 'מעלה...' : 'שמירה'}
//             </Button>
//           </DialogActions>
//     <div style={{
//       position: 'fixed', top: 0, left: 0,
//       width: '100vw', height: '100vh',
//       backgroundColor: 'rgba(0,0,0,0.5)',
//       display: 'flex', justifyContent: 'center', alignItems: 'center',
//       zIndex: 1000
//     }} onClick={onClose}>
//       <div style={{
//         backgroundColor: 'white',
//         padding: 20,
//         borderRadius: 12,
//         width: 400,
//         display: 'flex',
//         flexDirection: 'column'
//       }} onClick={e => e.stopPropagation()}>
//         <h2>הוספת פרויקט חדש</h2>
//         <form onSubmit={handleSubmit}>
//           <label>שם הפרויקט:
//             <input value={title} onChange={e => setTitle(e.target.value)} required />
//           </label>
//           <label>תיאור:
//             <textarea value={description} onChange={e => setDescription(e.target.value)} required />
//           </label>
//           <label>תמונה:
//             <input
//               type="file"
//               accept="image/*"
//               onChange={e => setImageFile(e.target.files?.[0] || null)}
//               required
//             />
            
//           </label>
//           <label>קישור:
//             <input value={linkUrl} onChange={e => setLinkUrl(e.target.value)} required />
//           </label>
//           <label>
//             פעיל:
//             <input type="checkbox" checked={isActive} onChange={e => setIsActive(e.target.checked)} />
//           </label>
//           <div style={{ marginTop: 10 }}>
//             <button type="submit">שמירה</button>
//             <button type="button" onClick={onClose} style={{ marginRight: 10 }}>ביטול</button>
//           </div>
//         </form>
//       </Dialog>
//     </>
//   );
// };

// export default ProjectsCreateForm;



import React, { useState } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, FormControlLabel, Checkbox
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
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [linkUrl, setLinkUrl] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [uploading, setUploading] = useState(false);

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrors(prev => ({ ...prev, imageFile: '' }));
    const file = e.target.files?.[0];
    if (file) setImageFile(file);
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
    if (!imageFile) {
      alert('אנא בחרי תמונה להעלאה');
      return;
    }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('isActive', JSON.stringify(isActive));
    formData.append('imageFile', imageFile);

    setUploading(true);
    try {
      const fileExt = imageFile.name.split('.').pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage.from('images').upload(filePath, imageFile);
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

      const res = await fetch('/api/projects', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) throw new Error('שגיאה בשרת');

      const resData = await res.json();
      await dispatch(addProject(resData)).unwrap();

      onClose();

      setTitle('');
      setDescription('');
      setLinkUrl('');
      setImageFile(null);
      setErrors({});
    } catch (err) {
      console.error('שגיאה בהעלאה:', err);
    } finally {
      setUploading(false);
    }
  };

  return (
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
  );
};

export default ProjectsCreateForm;
