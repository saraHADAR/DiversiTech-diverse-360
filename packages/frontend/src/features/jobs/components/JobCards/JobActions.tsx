import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { Job } from '../../../../types/jobsTypes';
import Modal from '../../../../globalComponents/ui/Modal';
import JobWebsite from '../JobWebsite';
import SaveJobButton from '../addJobFicher/SaveJobButton';

interface JobActionsProps {
  job: Job;
}

const JobActions: React.FC<JobActionsProps> = ({ job }) => {
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const handleDetailsClick = () => {
    setShowDetailsModal(true);
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px' }}>
      {/* כפתור פרטים נוספים בצד ימין */}
      <div
        onClick={handleDetailsClick}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          cursor: 'pointer',
          color: '#442063', // 💜 סגול כהה - לפי הבקשה שלך
          fontSize: '14px',
          fontWeight: '500',
        }}
      >
        <Plus width={16} height={16} />
        <span>פרטים נוספים</span>
      </div>

      {/* כפתור הלב בצד שמאל */}
      <SaveJobButton job={job} size="small" />

      {/* Modal לפרטי משרה */}
      <Modal
        title="פרטי משרה וניתוח קורות חיים"
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
      >
        <JobWebsite id={job.id} />
      </Modal>
    </div>
  );
};

export default JobActions;
