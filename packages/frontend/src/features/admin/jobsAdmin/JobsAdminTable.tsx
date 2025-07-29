
// import React, { useState } from 'react';
// import { IconButton, Tooltip, Chip } from '@mui/material';
// import EditIcon from '@mui/icons-material/Edit';
// import DeleteIcon from '@mui/icons-material/Delete';
// import VisibilityIcon from '@mui/icons-material/Visibility';

// import { useGetJobsQuery } from './adminJobsApi';
// import { Job } from '../../../types/jobsTypes';
// import EditJobModal from './EditJobModal';
// import Card from '../../../globalComponents/ui/Card';
// import DeleteJobDialog from './DeleteJobDialog';
// import ViewApplicantsModal from './ViewApplicantsModal';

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

//   //שלי
//   const [isViewApplicantsModalOpen, setIsViewApplicantsModalOpen] = useState(false);
//   const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
//   const [selectedJobTitle, setSelectedJobTitle] = useState('');

//   // הפונקציה handleOpenViewApplicantsModal
//   const handleOpenViewApplicantsModal = (jobId: string, jobTitle: string) => {
//     setSelectedJobId(jobId); // שומרת את ה-jobId ב-state
//     setSelectedJobTitle(jobTitle); // שומרת את ה-jobTitle ב-state
//     setIsViewApplicantsModalOpen(true); // פותחת את המודל על ידי שינוי ה-state ל-true
//   };

//   const handleCloseViewApplicantsModal = () => {
//     setIsViewApplicantsModalOpen(false); // סוגרת את המודל
//     setSelectedJobId(null); // מאפסת את ה-jobId הנבחר
//     setSelectedJobTitle(''); // מאפסת את ה-jobTitle
//   };
//   //סוף

//   if (isLoading) return <p>טוען משרות...</p>;
//   if (error) return <p>שגיאה בטעינת המשרות</p>;

//   return (
//     <>
//       <div
//         style={{
//           display: 'flex',
//           flexWrap: 'wrap',
//           gap: '16px',
//           marginTop: '24px',
//           justifyContent: 'center'
//         }}
//       >
//         {jobs.map((job: Job) => (
//           <div
//             key={job.id}
//             style={{
//               flex: '1 1 300px',
//               maxWidth: '350px',
//               display: 'flex',
//               flexDirection: 'column',
//               boxShadow: '0 6px 16px rgba(0,0,0,0.1)',
//               borderRadius: 'var(--border-radius)',
//               backgroundColor: 'white',
//               transition: 'transform 0.2s ease, box-shadow 0.2s ease',
//               height: 'auto',
//             }}
//             onMouseEnter={e => {
//               (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)';
//               (e.currentTarget as HTMLDivElement).style.boxShadow = '0 10px 20px rgba(0,0,0,0.15)';
//             }}
//             onMouseLeave={e => {
//               (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
//               (e.currentTarget as HTMLDivElement).style.boxShadow = '0 6px 16px rgba(0,0,0,0.1)';
//             }}
//           >
//             <Card
//               title={job.title}
//               description=""
//               style={{
//                 display: 'flex',
//                 flexDirection: 'column',
//                 height: '100%',
//               }}
//             >
//               <div
//                 style={{
//                   flexGrow: 1,
//                   padding: '10px',
//                 }}
//               >
//                 <p><strong>מיקום:</strong> {job.location?.slice(0, 50)}</p>
//                 <p><strong>תיאור:</strong> {job.description?.slice(0, 50)}...</p>
//                 <p><strong>דרישות:</strong> {job.requirements?.slice(0, 50)}...</p>

//                 <p>
//                   <strong>סטטוס:</strong>{' '}
//                   {job.isActive ? (
//                     <Chip label="פעילה" color="success" size="small" />
//                   ) : (
//                     <Chip label="לא פעילה" color="default" size="small" />
//                   )}
//                 </p>

//                 <p>
//                   <strong>סוג משרה:</strong>{' '}
//                   {job.workMode || "לא צוין"}
//                 </p>
//               </div>

//               <div
//                 style={{
//                   borderTop: '1px solid #e0e0e0',
//                   paddingTop: '10px',
//                   display: 'flex',
//                   justifyContent: 'space-between',
//                 }}
//               >
//                 <Tooltip title="עריכה">
//                   <IconButton
//                     onClick={() => setEditingJob(job)}
//                     style={{
//                       color: '#6c757d',
//                       backgroundColor: '#f8f9fa',
//                       borderRadius: '8px',
//                     }}
//                   >
//                     <EditIcon />
//                   </IconButton>
//                 </Tooltip>
//                 <Tooltip title="מחיקה">
//                   <IconButton
//                     onClick={() => handleOpenDeleteDialog(job.id)}
//                     style={{
//                       color: '#6c757d',
//                       backgroundColor: '#f8f9fa',
//                       borderRadius: '8px',
//                     }}
//                   >
//                     <DeleteIcon />
//                   </IconButton>
//                 </Tooltip>
//                 <Tooltip title="צפייה במועמדות">
//                   <IconButton
//                     onClick={() => handleOpenViewApplicantsModal(job.id, job.title)}
//                     style={{
//                       color: '#6c757d',
//                       backgroundColor: '#f8f9fa',
//                       borderRadius: '8px',
//                     }}
//                   >
//                     <VisibilityIcon />
//                   </IconButton>
//                 </Tooltip>
//                 //שלי
//                 {/* לולאה על כרטיסי המשרות */}
//       {jobs.map(job => (
//         <div key={job.id}>
//           {/* ... תוכן כרטיס המשרה ... */}
//           <IconButton onClick={() => handleOpenViewApplicantsModal(job.id, job.title)}>
//             <VisibilityIcon /> {/* אייקון עין */}
//           </IconButton>
//         </div>
//       ))}
//       {isViewApplicantsModalOpen && selectedJobId && (
//   <ViewApplicantsModal
//     open={isViewApplicantsModalOpen}
//     onClose={handleCloseViewApplicantsModal}
//     jobId={selectedJobId} // כאן selectedJobId בטוח יהיה string
//     jobTitle={selectedJobTitle}
//   />
// )}
//                 //סוף
//               </div>
//             </Card>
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
//         afterDelete={() => {}}
//       />
//     </>
//   );
// };

// export default JobsAdminCards;


// frontend/src/features/admin/jobsAdmin/JobsAdminCards.tsx

import React, { useState } from 'react';
import { IconButton, Tooltip, Chip } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';

import { useGetJobsQuery } from './adminJobsApi';
import { Job } from '../../../types/jobsTypes';
import EditJobModal from './EditJobModal';
import Card from '../../../globalComponents/ui/Card';
import DeleteJobDialog from './DeleteJobDialog';
import ViewApplicantsModal from './ViewApplicantsModal'; // ודאי ייבוא נכון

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

  // שלי - סטייטים לפתיחת המודל
  const [isViewApplicantsModalOpen, setIsViewApplicantsModalOpen] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [selectedJobTitle, setSelectedJobTitle] = useState('');

  // שלי - הפונקציה handleOpenViewApplicantsModal
  const handleOpenViewApplicantsModal = (jobId: string, jobTitle: string) => {
    setSelectedJobId(jobId);
    setSelectedJobTitle(jobTitle);
    setIsViewApplicantsModalOpen(true);
  };

  const handleCloseViewApplicantsModal = () => {
    setIsViewApplicantsModalOpen(false);
    setSelectedJobId(null);
    setSelectedJobTitle('');
  };
  // סוף שלי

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
              height: 'auto',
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
              description=""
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
                <p><strong>מיקום:</strong> {job.location?.slice(0, 50)}</p>
                <p><strong>תיאור:</strong> {job.description?.slice(0, 50)}...</p>
                <p><strong>דרישות:</strong> {job.requirements?.slice(0, 50)}...</p>

                <p>
                  <strong>סטטוס:</strong>{' '}
                  {job.isActive ? (
                    <Chip label="פעילה" color="success" size="small" />
                  ) : (
                    <Chip label="לא פעילה" color="default" size="small" />
                  )}
                </p>

                <p>
                  <strong>סוג משרה:</strong>{' '}
                  {job.workMode || "לא צוין"}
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
                    onClick={() => handleOpenViewApplicantsModal(job.id, job.title)} // <-- זהו המיקום הנכון היחיד של הקריאה לפונקציה זו!
                    style={{
                      color: '#6c757d',
                      backgroundColor: '#f8f9fa',
                      borderRadius: '8px',
                    }}
                  >
                    <VisibilityIcon />
                  </IconButton>
                </Tooltip>
                {/* כאן הסרתי את כל הבלוק הכפול של ה-map והמודל שרשמת תחת "//שלי" */}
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

      {/* קומפוננטת המודל עצמה - מחוץ ללולאת ה-map ומופעלת בתנאי! */}
      {isViewApplicantsModalOpen && selectedJobId && (
        <ViewApplicantsModal
          open={isViewApplicantsModalOpen}
          onClose={handleCloseViewApplicantsModal}
          jobId={selectedJobId}
          jobTitle={selectedJobTitle}
        />
      )}
    </>
  );
};

export default JobsAdminCards;