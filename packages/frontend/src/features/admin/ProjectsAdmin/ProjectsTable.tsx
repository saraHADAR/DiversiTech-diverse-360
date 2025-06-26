// import React, { useState } from 'react';
// import {
//   Table, TableBody, TableCell, TableContainer,
//   TableHead, TableRow, Paper, Button, Typography, Stack
// } from '@mui/material';
// import { Launch, Edit, Delete } from '@mui/icons-material';
// import { Project } from './projectTypes';
// import ProjectEditForm from './ProjectEditForm';

// interface Props {
//   projects: Project[];
//   onDelete: (id: string) => void;
// }

// const ProjectsTable: React.FC<Props> = ({ projects, onDelete }) => {
//   const [editProject, setEditProject] = useState<Project | null>(null);

//   return (
//     <>
//       <TableContainer component={Paper} sx={{ mt: 4, mx: 'auto', maxWidth: 1200, borderRadius: 3 }}>
//         <Table>
//           <TableHead>
//             <TableRow sx={{ bgcolor: '#f0f4fa' }}>
//               <TableCell align="right"><strong>תמונה</strong></TableCell>
//               <TableCell align="right"><strong>כותרת</strong></TableCell>
//               <TableCell align="right"><strong>תיאור</strong></TableCell>
//               <TableCell align="right"><strong>קישור</strong></TableCell>
//               <TableCell align="right"><strong>פעולות</strong></TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {projects.map(project => (
//               <TableRow key={project.id} hover>
//                 <TableCell align="right">
//                   <img
//                     src={project.imageUrl}
//                     alt={project.title}
//                     style={{ width: 100, height: 60, objectFit: 'cover', borderRadius: 4 }}
//                   />
//                 </TableCell>
//                 <TableCell align="right">
//                   <Typography fontWeight="bold">{project.title}</Typography>
//                 </TableCell>
//                 <TableCell align="right" sx={{ maxWidth: 300, whiteSpace: 'pre-wrap' }}>
//                   <Typography variant="body2" textAlign="right">
//                     {project.description}
//                   </Typography>
//                 </TableCell>
//                 <TableCell align="right">
//                   <Button
//                     href={project.linkUrl}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     variant="outlined"
//                     endIcon={<Launch />}
//                     size="small"
//                   >
//                     לצפייה
//                   </Button>
//                 </TableCell>
//                 <TableCell align="right">
//                   <Stack direction="row" spacing={1} justifyContent="flex-end">
//                     <Button
//                       variant="outlined"
//                       size="small"
//                       onClick={() => setEditProject(project)}
//                     >
//                       ערוך
//                     </Button>
//                     <Button
//                       variant="outlined"
//                       color="error"
//                       size="small"
//                       startIcon={<Delete />}
//                       onClick={() => onDelete(project.id)}
//                     >
//                       מחק
//                     </Button>
//                   </Stack>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {editProject && (
//         <ProjectEditForm
//           open={true}
//           project={editProject}
//           onClose={() => setEditProject(null)}
//         />
//       )}
//     </>
//   );
// };

// export default ProjectsTable;



import React, { useState } from 'react';
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Button, Typography, Stack,
  Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions
} from '@mui/material';
import { Launch, Edit, Delete } from '@mui/icons-material';
import { Project } from './projectTypes';
import ProjectEditForm from './ProjectEditForm';

interface Props {
  projects: Project[];
  onDelete: (id: string) => void;
}

const ProjectsTable: React.FC<Props> = ({ projects, onDelete }) => {
  const [editProject, setEditProject] = useState<Project | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  return (
    <>
      <TableContainer component={Paper} sx={{ mt: 4, mx: 'auto', maxWidth: 1200, borderRadius: 3 }}>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: '#f0f4fa' }}>
              <TableCell align="right"><strong>תמונה</strong></TableCell>
              <TableCell align="right"><strong>כותרת</strong></TableCell>
              <TableCell align="right"><strong>תיאור</strong></TableCell>
              <TableCell align="right"><strong>קישור</strong></TableCell>
              <TableCell align="right"><strong>פעולות</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {projects.map(project => (
              <TableRow key={project.id} hover>
                <TableCell align="right">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    style={{ width: 100, height: 60, objectFit: 'cover', borderRadius: 4 }}
                  />
                </TableCell>
                <TableCell align="right">
                  <Typography fontWeight="bold">{project.title}</Typography>
                </TableCell>
                <TableCell align="right" sx={{ maxWidth: 300, whiteSpace: 'pre-wrap' }}>
                  <Typography variant="body2" textAlign="right">
                    {project.description}
                  </Typography>
                </TableCell>
                <TableCell align="right">
                  <Button
                    href={project.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outlined"
                    endIcon={<Launch />}
                    size="small"
                  >
                    לצפייה
                  </Button>
                </TableCell>
                <TableCell align="right">
                  <Stack direction="row" spacing={1} justifyContent="flex-end">
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={() => setEditProject(project)}
                    >
                      ערוך
                    </Button>
                    <Button
                      variant="outlined"
                      color="error"
                      size="small"
                      startIcon={<Delete />}
                      onClick={() => setConfirmDeleteId(project.id)}
                    >
                      מחק
                    </Button>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* פופאפ אישור מחיקה */}
      <Dialog
        open={confirmDeleteId !== null}
        onClose={() => setConfirmDeleteId(null)}
        aria-labelledby="confirm-delete-dialog-title"
        aria-describedby="confirm-delete-dialog-description"
      >
        <DialogTitle id="confirm-delete-dialog-title">אישור מחיקה</DialogTitle>
        <DialogContent>
          <DialogContentText id="confirm-delete-dialog-description" dir="rtl">
            האם אתה בטוח שברצונך למחוק את הפרויקט הזה?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmDeleteId(null)} color="primary">
            ביטול
          </Button>
          <Button
            onClick={() => {
              if (confirmDeleteId) {
                onDelete(confirmDeleteId);
                setConfirmDeleteId(null);
              }
            }}
            color="error"
            autoFocus
          >
            מחק
          </Button>
        </DialogActions>
      </Dialog>

      {editProject && (
        <ProjectEditForm
          open={true}
          project={editProject}
          onClose={() => setEditProject(null)}
        />
      )}
    </>
  );
};

export default ProjectsTable;
