import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../../app/store'; // עדכני לפי המיקום בפועל
import { addProject } from './projectsSlice';

const ProjectsCreateForm: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [isActive, setIsActive] = useState(true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newProjectData = {
      title,
      description,
      imageUrl,
      linkUrl,
      isActive,
    };

    try {
      await dispatch(addProject(newProjectData)).unwrap(); // שולח לשרת דרך Redux thunk
      navigate('/projects'); // מעבר לדף ניהול פרויקטים לאחר שמירה
    } catch (err) {
      console.error('שגיאה בשמירת פרויקט:', err);
    }
  };

  return (
    <div>
      <h2>הוספת פרויקט חדש</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', maxWidth: 400 }}>
        <label>
          שם הפרויקט:
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
          />
        </label>

        <label>
          תיאור:
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            required
          />
        </label>

        <label>
          כתובת תמונה מייצגת:
          <input
            type="text"
            value={imageUrl}
            onChange={e => setImageUrl(e.target.value)}
            required
          />
        </label>

        <label>
          קישור לפרויקט:
          <input
            type="text"
            value={linkUrl}
            onChange={e => setLinkUrl(e.target.value)}
            required
          />
        </label>

        <label>
          פעיל:
          <input
            type="checkbox"
            checked={isActive}
            onChange={e => setIsActive(e.target.checked)}
          />
        </label>

        <button type="submit" style={{ marginTop: 10 }}>שמירה</button>
      </form>
    </div>
  );
};

export default ProjectsCreateForm;
