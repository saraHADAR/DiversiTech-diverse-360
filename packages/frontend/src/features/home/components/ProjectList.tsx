// import React, { useState, useEffect } from "react";
// import {
//   Card,
//   CardContent,
//   Typography,
//   CardMedia,
//   Button,
//   Stack,
//   Fade
// } from "@mui/material";
// import { ProjectItem } from "../homeTypes";
// import { useNavigate } from "react-router-dom";
// import { useGetAllProjectCarouselQuery } from "../projectCarouselApi";

// type projectCarouselInput = Omit<ProjectItem, 'id' | 'created_at' | 'updated_at'>;

// interface DisplayAllProjectCarousel {
//   onSelectProjectCarousel: (ProjectItem: ProjectItem) => void;
//   userAcademicCycleId: string;
// }

// const ProjectList: React.FC<DisplayAllProjectCarousel> = ({
//   onSelectProjectCarousel,
//   userAcademicCycleId,
// }) => {

//   const { data: projectItem = [], isLoading, error } = useGetAllProjectCarouselQuery();
//   const [index, setIndex] = useState(0);
//   const navigate = useNavigate();


//   useEffect(() => {
//     const interval = setInterval(() => {
//       setIndex((prev) => (prev + 1) % projectItem.length);
//     }, 4000);
//     return () => clearInterval(interval);
//   }, []);

//   if (isLoading || projectItem.length === 0) {
//     return <p>טוען קרוסלת פרויקטים...</p>;
//   }

//   if (error) {
//     return <p>שגיאה בטעינת הקרוסלה</p>;
//   }
//   const currentProject = projectItem[index];

//   return (
//     <Fade in timeout={500}>
//       <Card sx={{ maxWidth: 600, margin: "auto" }}>
//         <CardMedia component="img" height="200" image={currentProject.image} />
//         <CardContent>
//           <Typography variant="h6">{currentProject.projectName}</Typography>
//         </CardContent>
//         <Stack direction="row" justifyContent="flex-end" px={2} pb={2}>
//           <Button size="small" onClick={() => navigate(currentProject.link)}>
//             לצפייה בפרויקט
//           </Button>
//         </Stack>
//       </Card>
//     </Fade>
//   );
// };

// export default ProjectList;
import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  Typography,
  CardMedia,
  Button,
  Stack,
  Fade,
} from "@mui/material";
import { ProjectItem } from "../homeTypes";
import { useNavigate } from "react-router-dom";
import { useGetAllProjectCarouselQuery } from "../projectCarouselApi";

interface DisplayAllProjectCarousel {
  onSelectProjectCarousel: (project: ProjectItem) => void;
  userAcademicCycleId: string;
}

const ProjectList: React.FC<DisplayAllProjectCarousel> = ({
  onSelectProjectCarousel,
  userAcademicCycleId,
}) => {
  const { data: projectItems = [], isLoading, error } = useGetAllProjectCarouselQuery();
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (projectItems.length === 0) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % projectItems.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [projectItems]);

  // טיפול במצבים שבהם אין עדיין מידע
  if (isLoading || projectItems.length === 0) {
    return <p>טוען קרוסלת פרויקטים...</p>;
  }

  if (error) {
    return <p>שגיאה בטעינת הקרוסלה</p>;
  }

  const currentProject = projectItems[index];

  return (
    <Fade in timeout={500}>
      <Card sx={{ maxWidth: 600, margin: "auto" }}>
        <CardMedia component="img" height="200" image={currentProject.image} />
        <CardContent>
          <Typography variant="h6">{currentProject.projectName}</Typography>
        </CardContent>
        <Stack direction="row" justifyContent="flex-end" px={2} pb={2}>
          <Button
            size="small"
            onClick={() => {
              onSelectProjectCarousel(currentProject);
              navigate(currentProject.link);
            }}
          >
            לצפייה בפרויקט
          </Button>
        </Stack>
      </Card>
    </Fade>
  );
};

export default ProjectList;
