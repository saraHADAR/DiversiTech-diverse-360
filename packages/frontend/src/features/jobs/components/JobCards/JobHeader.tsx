// אחראית על הצגת הכותרת הראשית של הש המשרה
// וכן הסטטוס שלה - אם פעילה או לא

import React from 'react';
import { Job } from '../../../../types/jobsTypes';


interface JobHeaderProps {
  job: Job;
}

const JobHeader: React.FC<JobHeaderProps> = ({ job }) => {
  return (
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
  <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1F2937', flex: 1, lineHeight: '1.25' }}>
    {job.title}
  </h3>

  {job.isActive === true ? (
    <span style={{
      backgroundColor: '#D1FAE5',
      color: '#047857',
      fontSize: '12px',
      padding: '4px 8px',
      borderRadius: '9999px',
      fontWeight: '500'
    }}>
      פעילה
    </span>
  ) : (
    <span style={{
      backgroundColor: '#F3F4F6',
      color: '#6B7280',
      fontSize: '12px',
      padding: '4px 8px',
      borderRadius: '9999px',
      fontWeight: '500'
    }}>
      לא פעילה
    </span>
  )}
</div>
    );
    }


export default JobHeader;