

// import React, { useState } from 'react';
// import {
//   Table, TableHead, TableRow, TableCell, TableBody, IconButton, Menu, MenuItem,
//   Paper, TableContainer
// } from '@mui/material';

// import MoreVertIcon from '@mui/icons-material/MoreVert';

// import { useGetJobsQuery, useDeleteJobMutation } from './adminJobsApi';
// import { Job } from '../../../types/jobsTypes';
// import EditJobModal from './EditJobModal';

// const JobsAdminTable: React.FC = () => {
//   const {
//     data: jobs = [],
//     isLoading,
//     error
//   } = useGetJobsQuery(undefined, {
//     refetchOnMountOrArgChange: true,
//     refetchOnReconnect: true,
//     pollingInterval: 3000 // ← מושך כל 3 שניות מהשרת
//   });  const [deleteJob] = useDeleteJobMutation();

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
//        <Table>
//         <TableHead>
//           <TableRow>
//             <TableCell align="center" sx={{ fontWeight: 'bold' }}>פעולות</TableCell>
//             <TableCell align="center" sx={{ fontWeight: 'bold' }}>דרישות</TableCell>
//             <TableCell align="center" sx={{ fontWeight: 'bold' }}>תיאור</TableCell>
//             <TableCell align="center" sx={{ fontWeight: 'bold' }}>מיקום</TableCell>
//             <TableCell align="center" sx={{ fontWeight: 'bold' }}>שם משרה</TableCell>
//           </TableRow>
//         </TableHead>
//         <TableBody>
//           {jobs.map((job: Job) => (
//             <TableRow key={job.id}>
//               <TableCell align="center">
//                 <IconButton onClick={(e) => handleMenuOpen(e, job.id)}>
//                   <MoreVertIcon />
//                 </IconButton>
//               </TableCell>
//               <TableCell align="center">{job.requirements?.slice(0, 50)}...</TableCell>
//               <TableCell align="center">{job.description?.slice(0, 50)}...</TableCell>
//               <TableCell align="center">{job.location}</TableCell>
//               <TableCell align="center">{job.title}</TableCell>
//             </TableRow>
//           ))}
//         </TableBody>
//       </Table>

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

//       {editingJob && (
//         <EditJobModal
//           open={true}
//           job={editingJob}
//           onCancel={() => setEditingJob(null)}
//           onSave={() => setEditingJob(null)}
//         />
//       )}
//     </>
//   );
// };
// export default JobsAdminTable;


// import React, { useState } from 'react';
// import {
//   Table, TableHead, TableRow, TableCell, TableBody, IconButton, Menu, MenuItem,
//   Paper, TableContainer
// } from '@mui/material';
// import MoreVertIcon from '@mui/icons-material/MoreVert';

// import { useGetJobsQuery, useDeleteJobMutation } from './adminJobsApi';
// import { Job } from '../../../types/jobsTypes';
// import EditJobModal from './EditJobModal';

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
//        <Table>
//         <TableHead>
//           <TableRow>
//             <TableCell align="center" sx={{ fontWeight: 'bold' }}>פעולות</TableCell>
//             <TableCell align="center" sx={{ fontWeight: 'bold' }}>דרישות</TableCell>
//             <TableCell align="center" sx={{ fontWeight: 'bold' }}>תיאור</TableCell>
//             <TableCell align="center" sx={{ fontWeight: 'bold' }}>מיקום</TableCell>
//             <TableCell align="center" sx={{ fontWeight: 'bold' }}>שם משרה</TableCell>
//           </TableRow>
//         </TableHead>
//         <TableBody>
//           {jobs.map((job: Job) => (
//             <TableRow key={job.id}>
//               <TableCell align="center">
//                 <IconButton onClick={(e) => handleMenuOpen(e, job.id)}>
//                   <MoreVertIcon />
//                 </IconButton>
//               </TableCell>
//               <TableCell align="center">{job.requirements?.slice(0, 50)}...</TableCell>
//               <TableCell align="center">{job.description?.slice(0, 50)}...</TableCell>
//               <TableCell align="center">{job.location}</TableCell>
//               <TableCell align="center">{job.title}</TableCell>
//             </TableRow>
//           ))}
//         </TableBody>
//       </Table>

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

//       {editingJob && (
//         <EditJobModal
//           open={true}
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
  Paper, TableContainer, Dialog, DialogTitle, DialogContent, DialogActions, Button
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
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);

  const open = Boolean(anchorEl);

  const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>, jobId: string) => {
    setAnchorEl(event.currentTarget);
    setSelectedJobId(jobId);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleDeleteClick = () => {
    setConfirmDialogOpen(true);
    handleMenuClose();
  };

  const handleDeleteConfirm = async () => {
    if (!selectedJobId) return;
    try {
      await deleteJob(selectedJobId).unwrap();
    } catch (err) {
      alert('שגיאה במחיקת משרה');
      console.error(err);
    } finally {
      setConfirmDialogOpen(false);
      setSelectedJobId(null);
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
              <TableCell align="center" sx={{ fontWeight: 'bold' }}>פעולות</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold' }}>דרישות</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold' }}>תיאור</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold' }}>מיקום</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold' }}>שם משרה</TableCell>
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
                <TableCell align="center">{job.requirements?.slice(0, 50)}...</TableCell>
                <TableCell align="center">{job.description?.slice(0, 50)}...</TableCell>
                <TableCell align="center">{job.location}</TableCell>
                <TableCell align="center">{job.title}</TableCell>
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
          <MenuItem onClick={handleDeleteClick}>🗑 מחיקה</MenuItem>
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

      <Dialog open={confirmDialogOpen} onClose={() => setConfirmDialogOpen(false)}>
        <DialogTitle>אישור מחיקה</DialogTitle>
        <DialogContent>האם אתה בטוח שברצונך למחוק את המשרה?</DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmDialogOpen(false)} color="inherit">
            ביטול
          </Button>
          <Button onClick={handleDeleteConfirm} color="error">
            מחק
          </Button>
        </DialogActions>
      </Dialog>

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
