import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, Plus } from 'lucide-react';
import { Job } from '../../../../types/jobsTypes';

interface JobActionsProps {
  job: Job;
}

const JobActions: React.FC<JobActionsProps> = ({ job }) => {
  const navigate = useNavigate();

  const handleDetailsClick = () => {
    navigate(`/JobWebsite/${job.id}`);
  };

  const handleUploadClick = () => {
    navigate(`/JobUpload/${job.id}`);
  };


  return (
    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
      <button
        onClick={handleDetailsClick}
        style={{
          flex: 1,
          backgroundColor: '#2563eb',
          color: 'white',
          padding: '8px 16px',
          borderRadius: '6px',
          fontSize: '14px',
          fontWeight: '500',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          transition: 'background-color 0.2s'
        }}
        onMouseOver={e => (e.currentTarget.style.backgroundColor = '#1d4ed8')}
        onMouseOut={e => (e.currentTarget.style.backgroundColor = '#2563eb')}
      >
        <Plus width={16} height={16} />
        <span>לפרטים נוספים</span>
      </button>

      <button
        onClick={handleUploadClick}
        style={{
          flex: 1,
          backgroundColor: '#16a34a',
          color: 'white',
          padding: '8px 16px',
          borderRadius: '6px',
          fontSize: '14px',
          fontWeight: '500',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          transition: 'background-color 0.2s'
        }}
        onMouseOver={e => (e.currentTarget.style.backgroundColor = '#15803d')}
        onMouseOut={e => (e.currentTarget.style.backgroundColor = '#16a34a')}
      >
        <Upload width={16} height={16} />
        <span>להעלאת קורות חיים</span>
      </button>
    </div>
  );
};

export default JobActions;