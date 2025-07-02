

// import React, { useState } from 'react';
// import { IconButton, Tooltip } from '@mui/material';
// import EditIcon from '@mui/icons-material/Edit';
// import DeleteIcon from '@mui/icons-material/Delete';
// import VisibilityIcon from '@mui/icons-material/Visibility';

// import { useGetJobsQuery } from './adminJobsApi';
// import { Job } from '../../../types/jobsTypes';
// import EditJobModal from './EditJobModal';
// import Card from '../../../globalComponents/ui/Card';
// import DeleteJobDialog from './DeleteJobDialog';

// const JobsAdminCards: React.FC = () => {
//   const {
//     data: jobs = [],
//     isLoading,
//     error
//   } = useGetJobsQuery(undefined, {
//     refetchOnMountOrArgChange: true,
//     refetchOnReconnect: true,
//     pollingInterval: 3000
//   });

//   const [editingJob, setEditingJob] = useState<Job | null>(null);
//   const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
//   const [jobIdToDelete, setJobIdToDelete] = useState<string | null>(null);

//   const handleOpenDeleteDialog = (jobId: string) => {
//     setJobIdToDelete(jobId);
//     setDeleteDialogOpen(true);
//   };

//   const handleCloseDeleteDialog = () => {
//     setJobIdToDelete(null);
//     setDeleteDialogOpen(false);
//   };

//   if (isLoading) return <p>טוען משרות...</p>;
//   if (error) return <p>שגיאה בטעינת המשרות</p>;

//   return (
//     <>
//       <div style={{
//         display: 'flex',
//         flexWrap: 'wrap',
//         gap: '16px',
//         marginTop: '24px',
//         justifyContent: 'center'
//       }}>
//         {jobs.map((job: Job) => (
//         <div
//   key={job.id}
//   style={{
//     flex: '1 1 300px',
//     maxWidth: '350px',
//     display: 'flex',
//     flexDirection: 'column',
//     boxShadow: '0 6px 16px rgba(0,0,0,0.1)',
//     borderRadius: 'var(--border-radius)',
//     backgroundColor: 'white',
//     transition: 'transform 0.2s ease, box-shadow 0.2s ease',
//    height: '320px', 
//   }}
//             onMouseEnter={e => {
//               (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)';
//               (e.currentTarget as HTMLDivElement).style.boxShadow = '0 10px 20px rgba(0,0,0,0.15)';
//             }}
//             onMouseLeave={e => {
//               (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
//               (e.currentTarget as HTMLDivElement).style.boxShadow = '0 6px 16px rgba(0,0,0,0.1)';
//             }}
//           >
//             <div style={{
//               display: 'flex',
//               flexDirection: 'column',
             
//               flexGrow: 1
//             }}>
              
//               <Card title={job.title} description={``}>
//                 <div style={{ flexGrow: 1 ,padding: '10px'}}>
//                   <p style={{ color: 'var(--color-text)', margin: '8px 0' }}>
//                     <strong>מיקום:</strong> {job.location?.slice(0, 50)}
//                   </p>
//                   <p style={{ color: 'var(--color-text)', margin: '8px 0' }}>
//                     <strong>תיאור:</strong> {job.description?.slice(0, 50)}...
//                   </p>
//                   <p style={{ color: 'var(--color-text)', margin: '8px 0' }}>
//                     <strong>דרישות:</strong> {job.requirements?.slice(0, 50)}...
//                   </p>
//                 </div>

//                 <div style={{
//                   borderTop: '1px solid #e0e0e0',
//                   marginTop: 'auto',
//                   paddingTop: '2px',

//                   display: 'flex',
//                   justifyContent: 'space-between',
//                   maxHeight:'320px'
              
                  
//                 }}>
//                   <Tooltip title="עריכה">
//                     <IconButton
//                       onClick={() => setEditingJob(job)}
//                       style={{
//                         color: '#6c757d',
//                         backgroundColor: '#f8f9fa',
//                         borderRadius: '8px'
//                       }}
//                     >
//                       <EditIcon />
//                     </IconButton>
//                   </Tooltip>
//                   <Tooltip title="מחיקה">
//                     <IconButton
//                       onClick={() => handleOpenDeleteDialog(job.id)}
//                       style={{
//                         color: '#6c757d',
//                         backgroundColor: '#f8f9fa',
//                         borderRadius: '8px'
//                       }}
//                     >
//                       <DeleteIcon />
//                     </IconButton>
//                   </Tooltip>
//                   <Tooltip title="צפייה במועמדות">
//                     <IconButton
//                       onClick={() => console.log('צפייה במועמדות', job.id)}
//                       style={{
//                         color: '#6c757d',
//                         backgroundColor: '#f8f9fa',
//                         borderRadius: '8px'
//                       }}
//                     >
//                       <VisibilityIcon />
//                     </IconButton>
//                   </Tooltip>
//                 </div>
//               </Card>
//             </div>
//           </div>
//         ))}
//       </div>

//       {editingJob && (
//         <EditJobModal
//           open={true}
//           job={editingJob}
//           onCancel={() => setEditingJob(null)}
//           onSave={() => setEditingJob(null)}
//         />
//       )}

//       <DeleteJobDialog
//         open={deleteDialogOpen}
//         jobId={jobIdToDelete}
//         onClose={handleCloseDeleteDialog}
//         afterDelete={() => {
   
//         }}
//       />
//     </>
//   );
// };

// export default JobsAdminCards;
import React, { useState } from 'react';
import { IconButton, Tooltip } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';

import { useGetJobsQuery } from './adminJobsApi';
import { Job } from '../../../types/jobsTypes';
import EditJobModal from './EditJobModal';
import Card from '../../../globalComponents/ui/Card';
import DeleteJobDialog from './DeleteJobDialog';

const JobsAdminCards: React.FC = () => {
  const {
    data: jobs = [],
    isLoading,
    error
  } = useGetJobsQuery(undefined, {
    refetchOnMountOrArgChange: true,
    refetchOnReconnect: true,
    pollingInterval: 3000
  });

  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [jobIdToDelete, setJobIdToDelete] = useState<string | null>(null);

  const handleOpenDeleteDialog = (jobId: string) => {
    setJobIdToDelete(jobId);
    setDeleteDialogOpen(true);
  };

  const handleCloseDeleteDialog = () => {
    setJobIdToDelete(null);
    setDeleteDialogOpen(false);
  };

  if (isLoading) return <p>טוען משרות...</p>;
  if (error) return <p>שגיאה בטעינת המשרות</p>;

  return (
    <>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '16px',
          marginTop: '24px',
          justifyContent: 'center'
        }}
      >
        {jobs.map((job: Job) => (
          <div
            key={job.id}
            style={{
              flex: '1 1 300px',
              maxWidth: '350px',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 6px 16px rgba(0,0,0,0.1)',
              borderRadius: 'var(--border-radius)',
              backgroundColor: 'white',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              height: '350px',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)';
              (e.currentTarget as HTMLDivElement).style.boxShadow = '0 10px 20px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
              (e.currentTarget as HTMLDivElement).style.boxShadow = '0 6px 16px rgba(0,0,0,0.1)';
            }}
          >
            <Card
              title={job.title}
              description={``}
              style={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
              }}
            >
              <div
                style={{
                  flexGrow: 1,
                  padding: '10px',
                }}
              >
                <p style={{ color: 'var(--color-text)', margin: '8px 0' }}>
                  <strong>מיקום:</strong> {job.location?.slice(0, 50)}
                </p>
                <p style={{ color: 'var(--color-text)', margin: '8px 0' }}>
                  <strong>תיאור:</strong> {job.description?.slice(0, 50)}...
                </p>
                <p style={{ color: 'var(--color-text)', margin: '8px 0' }}>
                  <strong>דרישות:</strong> {job.requirements?.slice(0, 50)}...
                </p>
              </div>

              <div
                style={{
                  borderTop: '1px solid #e0e0e0',
                  paddingTop: '10px',
                  display: 'flex',
                  justifyContent: 'space-between',
                }}
              >
                <Tooltip title="עריכה">
                  <IconButton
                    onClick={() => setEditingJob(job)}
                    style={{
                      color: '#6c757d',
                      backgroundColor: '#f8f9fa',
                      borderRadius: '8px',
                    }}
                  >
                    <EditIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="מחיקה">
                  <IconButton
                    onClick={() => handleOpenDeleteDialog(job.id)}
                    style={{
                      color: '#6c757d',
                      backgroundColor: '#f8f9fa',
                      borderRadius: '8px',
                    }}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="צפייה במועמדות">
                  <IconButton
                    onClick={() => console.log('צפייה במועמדות', job.id)}
                    style={{
                      color: '#6c757d',
                      backgroundColor: '#f8f9fa',
                      borderRadius: '8px',
                    }}
                  >
                    <VisibilityIcon />
                  </IconButton>
                </Tooltip>
              </div>
            </Card>
          </div>
        ))}
      </div>

      {editingJob && (
        <EditJobModal
          open={true}
          job={editingJob}
          onCancel={() => setEditingJob(null)}
          onSave={() => setEditingJob(null)}
        />
      )}

      <DeleteJobDialog
        open={deleteDialogOpen}
        jobId={jobIdToDelete}
        onClose={handleCloseDeleteDialog}
        afterDelete={() => {}}
      />
    </>
  );
};

export default JobsAdminCards;
