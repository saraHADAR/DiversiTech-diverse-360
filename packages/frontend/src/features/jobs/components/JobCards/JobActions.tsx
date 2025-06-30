import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, Plus } from 'lucide-react';
import { Job } from '../../../../types/jobsTypes';
import SaveJobButton from '../addJobFicher/SaveJobButton';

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
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <button
          onClick={handleUploadClick}
          style={{
            backgroundColor: '#22c55e',
            color: 'white',
            padding: '8px 16px',
            borderRadius: '20px',
            fontSize: '14px',
            fontWeight: '500',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'background-color 0.2s'
          }}
        >
          <Send width={14} height={14} />
          <span>שלח/י קורות חיים</span>
        </button>
        
        {/* כפתור שמירה חדש */}
        <SaveJobButton job={job} size="small" />
      </div>

      <div 
        onClick={handleDetailsClick}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          cursor: 'pointer',
          color: '#f97316',
          fontSize: '14px',
          fontWeight: '500'
        }}
      >
        <Plus width={16} height={16} />
        <span>פרטים נוספים</span>
      </div>
    </div>
  );
};

export default JobActions;