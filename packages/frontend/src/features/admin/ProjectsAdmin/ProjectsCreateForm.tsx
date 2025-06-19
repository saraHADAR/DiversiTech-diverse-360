import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

type Project = {
  id: string;
  imageUrl: string;
  title: string;
  description: string;
  linkUrl: string;
  createdAt: Date;
  isActive: boolean;
};

const ProjectsCreateForm: React.FC = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [isActive, setIsActive] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // יצירת אובייקט פרויקט חדש (id ו-createdAt בדוגמא - אפשר להחליף בהמשך)
    const newProject: Project = {
      id: Date.now().toString(),
      title,
      description,
      imageUrl,
      linkUrl,
      createdAt: new Date(),
      isActive,
    };

    console.log('פרויקט חדש:', newProject);
    // פה תוכל להוסיף קריאה ל-API או Redux, כרגע רק הדפסה לקונסול

    // לאחר הוספה נווט חזרה למסך ניהול הפרויקטים
    navigate('/projects');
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
            type="url"
            value={imageUrl}
            onChange={e => setImageUrl(e.target.value)}
            required
          />
        </label>

        <label>
          קישור לפרויקט:
          <input
            type="url"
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
