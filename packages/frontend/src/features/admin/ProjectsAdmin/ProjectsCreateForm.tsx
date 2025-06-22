// import React, { useState } from 'react';
// import { useDispatch } from 'react-redux';
// import { AppDispatch } from '../../../app/store';
// import { addProject } from './projectsSlice';

// interface ProjectsCreateFormProps {
//   onClose: () => void;
// }

// const ProjectsCreateForm: React.FC<ProjectsCreateFormProps> = ({ onClose }) => {
//   const dispatch = useDispatch<AppDispatch>();

//   const [title, setTitle] = useState('');
//   const [description, setDescription] = useState('');
//   const [imageUrl, setImageUrl] = useState('');
//   const [linkUrl, setLinkUrl] = useState('');
//   const [isActive, setIsActive] = useState(true);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     const newProjectData = {
//       title,
//       description,
//       imageUrl,
//       linkUrl,
//       isActive,
//     };

//     try {
//       await dispatch(addProject(newProjectData)).unwrap();
//       onClose(); // סגירת הפופאפ לאחר שמירה
//     } catch (err) {
//       console.error('שגיאה בשמירת פרויקט:', err);
//     }
//   };

//   const modalStyle: React.CSSProperties = {
//     position: 'fixed',
//     top: 0,
//     left: 0,
//     width: '100vw',
//     height: '100vh',
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     display: 'flex',
//     justifyContent: 'center',
//     alignItems: 'center',
//     zIndex: 1000,
//   };

//   const formStyle: React.CSSProperties = {
//     backgroundColor: 'white',
//     padding: 20,
//     borderRadius: 12,
//     width: 400,
//     display: 'flex',
//     flexDirection: 'column',
//   };

//   return (
//     <div style={modalStyle} onClick={onClose}>
//       <div style={formStyle} onClick={(e) => e.stopPropagation()}>
//         <h2>הוספת פרויקט חדש</h2>
//         <form onSubmit={handleSubmit}>
//           <label>שם הפרויקט:
//             <input value={title} onChange={e => setTitle(e.target.value)} required />
//           </label>
//           <label>תיאור:
//             <textarea value={description} onChange={e => setDescription(e.target.value)} required />
//           </label>
//           <label>תמונה:
//             <input type="text" value={imageUrl} onChange={e => setImageUrl(e.target.value)} required />
//           </label>
//           <label>קישור:
//             <input type="text" value={linkUrl} onChange={e => setLinkUrl(e.target.value)} required />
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
//       </div>
//     </div>
//   );
// };

// export default ProjectsCreateForm;

import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../../app/store';
import { addProject } from './projectsSlice';

interface ProjectsCreateFormProps {
  open: boolean;
  onClose: () => void;
}

const ProjectsCreateForm: React.FC<ProjectsCreateFormProps> = ({ open, onClose }) => {
  const dispatch = useDispatch<AppDispatch>();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [isActive, setIsActive] = useState(true);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newProjectData = { title, description, imageUrl, linkUrl, isActive };

    try {
      await dispatch(addProject(newProjectData)).unwrap();
      onClose();
    } catch (err) {
      console.error('שגיאה בשמירת פרויקט:', err);
    }
  };

  // עיצוב פופאפ עם שקיפות מאחור
  const modalStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0, left: 0,
    width: '100vw', height: '100vh',
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  };

  const formStyle: React.CSSProperties = {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    width: 400,
    display: 'flex',
    flexDirection: 'column',
  };

  return (
    <div style={modalStyle} onClick={onClose}>
      <div style={formStyle} onClick={e => e.stopPropagation()}>
        <h2>הוספת פרויקט חדש</h2>
        <form onSubmit={handleSubmit}>
          <label>שם הפרויקט:
            <input value={title} onChange={e => setTitle(e.target.value)} required />
          </label>
          <label>תיאור:
            <textarea value={description} onChange={e => setDescription(e.target.value)} required />
          </label>
          <label>תמונה:
            <input type="text" value={imageUrl} onChange={e => setImageUrl(e.target.value)} required />
          </label>
          <label>קישור:
            <input type="text" value={linkUrl} onChange={e => setLinkUrl(e.target.value)} required />
          </label>
          <label>
            פעיל:
            <input type="checkbox" checked={isActive} onChange={e => setIsActive(e.target.checked)} />
          </label>
          <div style={{ marginTop: 10 }}>
            <button type="submit">שמירה</button>
            <button type="button" onClick={onClose} style={{ marginRight: 10 }}>ביטול</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProjectsCreateForm;
