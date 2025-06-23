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
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [linkUrl, setLinkUrl] = useState('');
  const [isActive, setIsActive] = useState(true);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!imageFile) {
      alert('אנא בחרי תמונה להעלאה');
      return;
    }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('isActive', JSON.stringify(isActive));
    formData.append('imageFile', imageFile);
    formData.append('linkUrl', linkUrl);

    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) throw new Error('שגיאה בשרת');
      const data = await res.json();
      await dispatch(addProject(data)).unwrap();
      onClose();
    } catch (err) {
      console.error('שגיאה בשמירת פרויקט:', err);
    }
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0,
      width: '100vw', height: '100vh',
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      zIndex: 1000
    }} onClick={onClose}>
      <div style={{
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 12,
        width: 400,
        display: 'flex',
        flexDirection: 'column'
      }} onClick={e => e.stopPropagation()}>
        <h2>הוספת פרויקט חדש</h2>
        <form onSubmit={handleSubmit}>
          <label>שם הפרויקט:
            <input value={title} onChange={e => setTitle(e.target.value)} required />
          </label>
          <label>תיאור:
            <textarea value={description} onChange={e => setDescription(e.target.value)} required />
          </label>
          <label>תמונה:
            <input
              type="file"
              accept="image/*"
              onChange={e => setImageFile(e.target.files?.[0] || null)}
              required
            />
            
          </label>
          <label>קישור:
            <input value={linkUrl} onChange={e => setLinkUrl(e.target.value)} required />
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
