
// // import React, { useState } from 'react';
// // import {
// //   Table, TableHead, TableRow, TableCell, TableBody, IconButton, Menu, MenuItem,
// //   Paper, TableContainer
// // } from '@mui/material';
// // import MoreVertIcon from '@mui/icons-material/MoreVert';
// // import { useGetJobsQuery, useDeleteJobMutation } from './adminJobsApi';
// // import { Job } from '../../../../types/jobsTypes';
// // import EditJobModal from './EditJobModal'; // עדכני את הנתיב אם צריך

// // const JobsAdminTable: React.FC = () => {
// //   const { data: jobs = [], isLoading, error } = useGetJobsQuery();
// //   const [deleteJob] = useDeleteJobMutation();

// //   const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
// //   const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
// // const [editingJob, setEditingJob] = useState<Job | null>(null);

// //   const open = Boolean(anchorEl);

// //   const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>, jobId: string) => {
// //     setAnchorEl(event.currentTarget);
// //     setSelectedJobId(jobId);
// //   };

// //   const handleMenuClose = () => {
// //     setAnchorEl(null);
// //     setSelectedJobId(null);
// //   };

// //   const handleDelete = async () => {
// //     if (!selectedJobId) return;
// //     const confirmDelete = window.confirm('האם את בטוחה שברצונך למחוק את המשרה?');
// //     if (!confirmDelete) return;
// //     try {
// //       await deleteJob(selectedJobId).unwrap();
// //       handleMenuClose();
// //     } catch (err) {
// //       alert('שגיאה במחיקת משרה');
// //       console.error(err);
// //     }
// //   };

// //   if (isLoading) return <p>טוען משרות...</p>;
// //   if (error) return <p>שגיאה בטעינת המשרות</p>;

// //   return (
// //     <TableContainer component={Paper} sx={{ mt: 4 }}>
// //   <Table>
// //     <TableHead>
// //       <TableRow>
// //         <TableCell align="center">פעולות</TableCell>
// //         <TableCell>דרישות</TableCell>
// //         <TableCell>תיאור</TableCell>
// //         <TableCell>מיקום</TableCell>
// //         <TableCell>שם משרה</TableCell>
// //       </TableRow>
// //     </TableHead>
// //     <TableBody>
// //       {jobs.map((job: Job) => (
// //         <TableRow key={job.id}>
// //           <TableCell align="center">
// //             <IconButton onClick={(e) => handleMenuOpen(e, job.id)}>
// //               <MoreVertIcon />
// //             </IconButton>
// //           </TableCell>
// //           <TableCell>{job.requirements?.slice(0, 50)}...</TableCell>
// //           <TableCell>{job.description?.slice(0, 50)}...</TableCell>
// //           <TableCell>{job.location}</TableCell>
// //           <TableCell>{job.title}</TableCell>
// //         </TableRow>
// //       ))}
// //     </TableBody>
// //   </Table>

// //       {/* תפריט הפעולות */}
// //       <Menu
// //         anchorEl={anchorEl}
// //         open={open}
// //         onClose={handleMenuClose}
// //         anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
// //         transformOrigin={{ vertical: 'top', horizontal: 'right' }}
// //       >
// //      <MenuItem
// //   onClick={() => {
// //     const jobToEdit = jobs.find(job => job.id === selectedJobId);
// //     if (jobToEdit) {
// //       setEditingJob(jobToEdit);
// //     }
// //     handleMenuClose();
// //   }}
// // >
// //   ✏️ עריכה
// // </MenuItem>

// //         <MenuItem onClick={handleDelete}>🗑 מחיקה</MenuItem>
// //         <MenuItem onClick={() => { console.log('צפייה במועמדות', selectedJobId); handleMenuClose(); }}>
// //           👁 צפייה במועמדות
// //         </MenuItem>
// //       </Menu>
// //     </TableContainer>
// //   );
// // };

// // export default JobsAdminTable;

// import React, { useState } from 'react';
// import {
//   Table, TableHead, TableRow, TableCell, TableBody, IconButton, Menu, MenuItem,
//   Paper, TableContainer
// } from '@mui/material';
// import MoreVertIcon from '@mui/icons-material/MoreVert';
// import { useGetJobsQuery, useDeleteJobMutation } from './adminJobsApi';
// import { Job } from '../../../types/jobsTypes';
// import EditJobModal from './EditJobModal'; // ודאי שהנתיב נכון

// const JobsAdminTable: React.FC = () => {
//   const { data: jobs = [], isLoading, error } = useGetJobsQuery();
//   const [deleteJob] = useDeleteJobMutation();

//   const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
//   const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
//   const [editingJob, setEditingJob] = useState<Job | null>(null);

//   const open = Boolean(anchorEl);

//   const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>, jobId: string) => {
//     setAnchorEl(event.currentTarget);
//     setSelectedJobId(jobId);
//   };

//   const handleMenuClose = () => {
//     setAnchorEl(null);
//     setSelectedJobId(null);
//   };

//   const handleDelete = async () => {
//     if (!selectedJobId) return;
//     const confirmDelete = window.confirm('האם את בטוחה שברצונך למחוק את המשרה?');
//     if (!confirmDelete) return;
//     try {
//       await deleteJob(selectedJobId).unwrap();
//       handleMenuClose();
//     } catch (err) {
//       alert('שגיאה במחיקת משרה');
//       console.error(err);
//     }
//   };

//   if (isLoading) return <p>טוען משרות...</p>;
//   if (error) return <p>שגיאה בטעינת המשרות</p>;

//   return (
//     <>
//       <TableContainer component={Paper} sx={{ mt: 4 }}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell align="center">פעולות</TableCell>
//               <TableCell>דרישות</TableCell>
//               <TableCell>תיאור</TableCell>
//               <TableCell>מיקום</TableCell>
//               <TableCell>שם משרה</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {jobs.map((job: Job) => (
//               <TableRow key={job.id}>
//                 <TableCell align="center">
//                   <IconButton onClick={(e) => handleMenuOpen(e, job.id)}>
//                     <MoreVertIcon />
//                   </IconButton>
//                 </TableCell>
//                 <TableCell>{job.requirements?.slice(0, 50)}...</TableCell>
//                 <TableCell>{job.description?.slice(0, 50)}...</TableCell>
//                 <TableCell>{job.location}</TableCell>
//                 <TableCell>{job.title}</TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>

//         <Menu
//           anchorEl={anchorEl}
//           open={open}
//           onClose={handleMenuClose}
//           anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
//           transformOrigin={{ vertical: 'top', horizontal: 'right' }}
//         >
//           <MenuItem
//             onClick={() => {
//               const jobToEdit = jobs.find(job => job.id === selectedJobId);
//               if (jobToEdit) {
//                 setEditingJob(jobToEdit);
//               }
//               handleMenuClose();
//             }}
//           >
//             ✏️ עריכה
//           </MenuItem>
//           <MenuItem onClick={handleDelete}>🗑 מחיקה</MenuItem>
//           <MenuItem
//             onClick={() => {
//               console.log('צפייה במועמדות', selectedJobId);
//               handleMenuClose();
//             }}
//           >
//             👁 צפייה במועמדות
//           </MenuItem>
//         </Menu>
//       </TableContainer>

//       {/* מודל עריכת משרה */}
//       {editingJob && (
//         <EditJobModal
//           job={editingJob}
//           onCancel={() => setEditingJob(null)}
//           onSave={() => setEditingJob(null)}
//         />
//       )}
//     </>
//   );
// };

// export default JobsAdminTable;

import React, { useState } from 'react';
import {
  Table, TableHead, TableRow, TableCell, TableBody, IconButton, Menu, MenuItem,
  Paper, TableContainer
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';

import { useGetJobsQuery, useDeleteJobMutation } from './adminJobsApi';
import { Job } from '../../../types/jobsTypes';
import EditJobModal from './EditJobModal';

const JobsAdminTable: React.FC = () => {
  const { data: jobs = [], isLoading, error } = useGetJobsQuery();
  const [deleteJob] = useDeleteJobMutation();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [editingJob, setEditingJob] = useState<Job | null>(null);

  const open = Boolean(anchorEl);

  const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>, jobId: string) => {
    setAnchorEl(event.currentTarget);
    setSelectedJobId(jobId);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedJobId(null);
  };

  const handleDelete = async () => {
    if (!selectedJobId) return;
    const confirmDelete = window.confirm('האם את בטוחה שברצונך למחוק את המשרה?');
    if (!confirmDelete) return;
    try {
      await deleteJob(selectedJobId).unwrap();
      handleMenuClose();
    } catch (err) {
      alert('שגיאה במחיקת משרה');
      console.error(err);
    }
  };

  if (isLoading) return <p>טוען משרות...</p>;
  if (error) return <p>שגיאה בטעינת המשרות</p>;

  return (
    <>
      <TableContainer component={Paper} sx={{ mt: 4 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell align="center">פעולות</TableCell>
              <TableCell>דרישות</TableCell>
              <TableCell>תיאור</TableCell>
              <TableCell>מיקום</TableCell>
              <TableCell>שם משרה</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {jobs.map((job: Job) => (
              <TableRow key={job.id}>
                <TableCell align="center">
                  <IconButton onClick={(e) => handleMenuOpen(e, job.id)}>
                    <MoreVertIcon />
                  </IconButton>
                </TableCell>
                <TableCell>{job.requirements?.slice(0, 50)}...</TableCell>
                <TableCell>{job.description?.slice(0, 50)}...</TableCell>
                <TableCell>{job.location}</TableCell>
                <TableCell>{job.title}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleMenuClose}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        >
          <MenuItem
            onClick={() => {
              const jobToEdit = jobs.find(job => job.id === selectedJobId);
              if (jobToEdit) {
                setEditingJob(jobToEdit);
              }
              handleMenuClose();
            }}
          >
            ✏️ עריכה
          </MenuItem>
          <MenuItem onClick={handleDelete}>🗑 מחיקה</MenuItem>
          <MenuItem
            onClick={() => {
              console.log('צפייה במועמדות', selectedJobId);
              handleMenuClose();
            }}
          >
            👁 צפייה במועמדות
          </MenuItem>
        </Menu>
      </TableContainer>

      {editingJob && (
        <EditJobModal
          open={true}
          job={editingJob}
          onCancel={() => setEditingJob(null)}
          onSave={() => setEditingJob(null)}
        />
      )}
    </>
  );
};

export default JobsAdminTable;
