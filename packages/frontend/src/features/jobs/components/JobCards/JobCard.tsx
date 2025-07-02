import React from 'react';
import { JobCardProps } from '../../../../types/jobsTypes';
import { truncateText } from '../../../../utils/jobUtils';
import JobHeader from './JobHeader';
import JobDetails from './JobDetails';
import TechTags from './TechTags';
import JobActions from './JobActions';

const JobCard: React.FC<JobCardProps> = ({ job, onDetailsClick }) => {
  return (
    <div
      style={{
        backgroundColor: '#fff',
        borderRadius: '16px',
        boxShadow: '0 4px 14px rgba(0,0,0,0.06)',
        padding: '24px',
        border: '1px solid #e5e7eb',
        transition: 'all 0.3s ease',
        marginBottom: '24px',
        maxWidth: '800px',
        marginInline: 'auto',
      }}
    >
      <JobHeader job={job} />
      <p style={{ color: '#4b5563', fontSize: '14px', marginBottom: '16px', lineHeight: '1.6' }}>
        {truncateText(job.description)}
      </p>
      <JobDetails job={job} />
      <TechTags requirements={job.requirements} />
      <JobActions job={job} />
    </div>
  );
};

export default JobCard;
