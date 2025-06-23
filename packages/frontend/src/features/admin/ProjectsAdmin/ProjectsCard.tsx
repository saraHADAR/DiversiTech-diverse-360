// import React, { useState } from 'react';
// import {
//   Card,
//   CardMedia,
//   CardContent,
//   Typography,
//   Button,
//   CardActions,
//   Collapse,
//   Box
// } from '@mui/material';
// import {
//   ExpandMore as ExpandMoreIcon,
//   Edit as EditIcon,
//   Launch as LaunchIcon
// } from '@mui/icons-material';
// import { Project } from './projectTypes';
// import DeleteProjectButton from './DeleteProjectButton';
// import ProjectEditForm from './ProjectEditForm';

// interface ProjectCardProps {
//   project: Project;
// }

// const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
//   const [expanded, setExpanded] = useState(false);
//   const [editMode, setEditMode] = useState(false);

//   const handleExpandClick = () => {
//     setExpanded(!expanded);
//   };

//   return (
// <<<<<<< HEAD
//     <div style={cardStyle}>
//       <div style={imageContainerStyle} onClick={() => setShowDetails(!showDetails)}>
//         <DeleteProjectButton id={project.id} />
//         <img src={project.imageUrl} alt={project.title} style={imageStyle} />
//         <div style={overlayStyle}>
//           <h3 style={{ margin: 0 }}>{project.title}</h3>
//         </div>
//       </div>
// =======
//     <>
//       <Card
//         sx={{
//           width: 340,
//           borderRadius: 4,
//           boxShadow: 6,
//           overflow: 'hidden',
//           position: 'relative',
//           transition: 'transform 0.3s, box-shadow 0.3s',
//           '&:hover': {
//             transform: 'scale(1.015)',
//             boxShadow: 10
//           }
//         }}
//       >
//         {/* כפתור מחיקה בפינה שמאלית עליונה */}
//         <DeleteProjectButton id={project.id} />
// >>>>>>> 237338eeeaca13a689635558b002d8dc76d39630

//         {/* תמונה עליונה */}
//         <CardMedia
//           component="img"
//           height="200"
//           image={project.imageUrl}
//           alt={project.title}
//           sx={{ objectFit: 'cover' }}
//         />

//         {/* כותרת מעל רקע כחול כהה */}
//         <Box
//           sx={{
//             backgroundColor: 'rgba(15, 79, 168, 0.9)',
//             color: '#fff',
//             py: 1,
//             px: 2,
//             textAlign: 'center'
//           }}
//         >
//           <Typography variant="h6" fontWeight="bold" noWrap>
//             {project.title}
//           </Typography>
//         </Box>

//         {/* כפתורים: פרטים / ערוך */}
//         <CardActions sx={{ justifyContent: 'space-between', px: 2, py: 1 }}>
//           <Button
//             size="small"
//             variant="outlined"
//             color="primary"
//             onClick={handleExpandClick}
//             endIcon={<ExpandMoreIcon />}
//           >
//             פרטים
//           </Button>
//           <Button
//             size="small"
//             variant="contained"
//             color="primary"
//             onClick={() => setEditMode(true)}
//             startIcon={<EditIcon />}
//           >
//             ערוך
//           </Button>
//         </CardActions>

//         {/* Collapse להצגת פרטים נוספים */}
//         <Collapse in={expanded} timeout="auto" unmountOnExit>
//           <CardContent sx={{ bgcolor: '#f9f9f9' }}>
//             <Typography variant="body2" color="text.secondary" paragraph>
//               {project.description}
//             </Typography>
//             <Button
//               href={project.linkUrl}
//               target="_blank"
//               rel="noopener noreferrer"
//               endIcon={<LaunchIcon />}
//               color="primary"
//             >
//               לצפייה בפרויקט
//             </Button>
//           </CardContent>
//         </Collapse>
//       </Card>

//       {/* טופס עריכה – תמיד נרנדר, פתיחה נשלטת ב־open */}
//       <ProjectEditForm
//         open={editMode}
//         project={project}
//         onClose={() => setEditMode(false)}
//       />
//     </>
//   );
// };

// export default ProjectCard;


import React, { useState } from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  CardActions,
  Collapse,
  Box
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  Edit as EditIcon,
  Launch as LaunchIcon
} from '@mui/icons-material';
import { Project } from './projectTypes';
import DeleteProjectButton from './DeleteProjectButton';
import ProjectEditForm from './ProjectEditForm';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [expanded, setExpanded] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  return (
    <>
      <Card
        sx={{
          width: 340,
          borderRadius: 4,
          boxShadow: 6,
          overflow: 'hidden',
          position: 'relative',
          transition: 'transform 0.3s, box-shadow 0.3s',
          '&:hover': {
            transform: 'scale(1.015)',
            boxShadow: 10
          }
        }}
      >
        {/* כפתור מחיקה בפינה שמאלית עליונה */}
        <DeleteProjectButton id={project.id} />

        {/* תמונה עליונה */}
        <CardMedia
          component="img"
          height="200"
          image={project.imageUrl}
          alt={project.title}
          sx={{ objectFit: 'cover' }}
        />

        {/* כותרת מעל רקע כחול כהה */}
        <Box
          sx={{
            backgroundColor: 'rgba(15, 79, 168, 0.9)',
            color: '#fff',
            py: 1,
            px: 2,
            textAlign: 'center'
          }}
        >
          <Typography variant="h6" fontWeight="bold" noWrap>
            {project.title}
          </Typography>
        </Box>

        {/* כפתורים: פרטים / ערוך */}
        <CardActions sx={{ justifyContent: 'space-between', px: 2, py: 1 }}>
          <Button
            size="small"
            variant="outlined"
            color="primary"
            onClick={handleExpandClick}
            endIcon={<ExpandMoreIcon />}
          >
            פרטים
          </Button>
          <Button
            size="small"
            variant="contained"
            color="primary"
            onClick={() => setEditMode(true)}
            startIcon={<EditIcon />}
          >
            ערוך
          </Button>
        </CardActions>

        {/* Collapse להצגת פרטים נוספים */}
        <Collapse in={expanded} timeout="auto" unmountOnExit>
          <CardContent sx={{ bgcolor: '#f9f9f9' }}>
            <Typography variant="body2" color="text.secondary" paragraph>
              {project.description}
            </Typography>
            <Button
              href={project.linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              endIcon={<LaunchIcon />}
              color="primary"
            >
              לצפייה בפרויקט
            </Button>
          </CardContent>
        </Collapse>
      </Card>

      {/* טופס עריכה – תמיד נרנדר, פתיחה נשלטת ב־open */}
      <ProjectEditForm
        open={editMode}
        project={project}
        onClose={() => setEditMode(false)}
      />
    </>
  );
};

export default ProjectCard;
