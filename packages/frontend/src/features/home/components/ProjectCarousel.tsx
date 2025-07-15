// import React, { useState, useEffect } from "react";
// import {
//   Card,
//   CardContent,
//   Typography,
//   CardMedia,
//   Button,
//   Stack,
//   Box,
//   Fade,
//   useTheme,
// } from "@mui/material";
// import { ProjectItem } from "../homeTypes";
// import { useNavigate } from "react-router-dom";
// import { useGetAllProjectCarouselQuery } from "../projectCarouselApi";

// interface DisplayAllProjectCarousel {
//   onSelectProjectCarousel: (project: ProjectItem) => void;
//   userAcademicCycleId: string;
// }

// const ProjectCarousel: React.FC<DisplayAllProjectCarousel> = ({
//   onSelectProjectCarousel,
//   userAcademicCycleId,
// }) => {
//   const navigate = useNavigate();
//   const theme = useTheme();
//   const { data: projectItems = [], isLoading, error } = useGetAllProjectCarouselQuery();
//   const [index, setIndex] = useState(0);

//   useEffect(() => {
//     if (projectItems.length === 0) return;
//     const interval = setInterval(() => {
//       setIndex((prev) => (prev + 1) % projectItems.length);
//     }, 5000);
//     return () => clearInterval(interval);
//   }, [projectItems]);

//   if (isLoading) return <Typography align="center">טוען קרוסלת פרויקטים...</Typography>;
//   if (error || projectItems.length === 0)
//     return <Typography align="center" color="error">שגיאה בטעינת הקרוסלה</Typography>;

//   const currentProject = projectItems[index];
//   if (!currentProject) return null;

//   const fallbackImage = "/images/placeholder.jpg";

//   return (
//     <Fade in timeout={700}>
//       <Box
//         sx={{
//           display: "flex",
//           justifyContent: "center",
//           py: 3,
//         }}
//       >
//         <Card
//           sx={{
//             width: "90%",
//             maxWidth: 550,
//             mx: "auto",
//             borderRadius: 5,
//             backgroundColor: "#ffffff",
//             backdropFilter: "none",
//             boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//             overflow: "hidden",
//             transition: "transform 0.5s ease",
//             "&:hover": {
//               transform: "scale(1.02)",
//             },
//           }}
//         >
//           <CardMedia
//             component="img"
//             height="200"
//             image={currentProject.imageURL || fallbackImage}
//             alt={currentProject.projectName}
//             sx={{
//               objectFit: "cover",
//               filter: "brightness(0.95)",
//             }}
//           />
//           <CardContent sx={{ pt: 2.5, px: 2, pb: 1.5 }}>
//             <Typography
//               variant="h6"
//               fontWeight={600}
//               sx={{ fontFamily: "var(--font-family)", fontSize: "1.2rem" }}
//             >
//               {currentProject.projectName}
//             </Typography>

//             {(
//               currentProject.description && currentProject.description.trim() !== ""
//             ) ? (
//               <Typography
//                 variant="body2"
//                 color="text.secondary"
//                 sx={{
//                   fontFamily: "var(--font-family)",
//                   fontSize: "0.9rem",
//                   mt: 0.5,
//                   lineHeight: 1.3,
//                   maxHeight: 48,
//                   overflow: "hidden",
//                   textOverflow: "ellipsis",
//                 }}
//               >
//                 {currentProject.description}
//               </Typography>
//             ) : (
//               <Typography
//                 variant="body2"
//                 color="text.secondary"
//                 sx={{
//                   fontFamily: "var(--font-family)",
//                   fontSize: "0.9rem",
//                   mt: 0.5,
//                   lineHeight: 1.3,
//                   maxHeight: 48,
//                   overflow: "hidden",
//                   textOverflow: "ellipsis",
//                   opacity: 0
//                 }}
//               >
//                 &nbsp;
//               </Typography>
//             )}
//           </CardContent>

//           <Stack direction="row" justifyContent="flex-end" px={2} pb={2}>
//             <Button
//               variant="contained"
//               onClick={() => {
//                 onSelectProjectCarousel(currentProject);
//                 navigate(currentProject.referenceLinkURL);
//               }}
//               sx={{
//                 borderRadius: 50,
//                 textTransform: "none",
//                 backgroundColor: "#442063",
//                 color: "white",
//                 fontFamily: "var(--font-family)",
//                 '&:hover': {
//                   backgroundColor: "#1d0e2b",
//                 },
//               }}
//             >
//               קראי עוד
//             </Button>
//           </Stack>
//         </Card>
//       </Box>
//     </Fade>
//   );
// };

// export default ProjectCarousel;
import React, { useState, useEffect } from "react";
import {
  Card, CardContent, Typography, CardMedia, Button,
  Stack, Box, Fade, useTheme,
} from "@mui/material";
import { ProjectItem } from "../homeTypes";
import { useNavigate } from "react-router-dom";
import { useGetAllProjectCarouselQuery } from "../projectCarouselApi";

// ייבוא הסטיילים המותאמים עם האנימציה
import styles from "../../../styles/carousel/home/carousel.style";

interface DisplayAllProjectCarousel {
  onSelectProjectCarousel: (project: ProjectItem) => void;
  userAcademicCycleId: string;
}

const ProjectCarousel: React.FC<DisplayAllProjectCarousel> = ({
  onSelectProjectCarousel,
  userAcademicCycleId,
}) => {
  const navigate = useNavigate();
  const theme = useTheme();
  const { data: projectItems = [], isLoading, error } = useGetAllProjectCarouselQuery();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (projectItems.length === 0) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % projectItems.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [projectItems]);

  if (isLoading) return <Typography align="center">טוען קרוסלת פרויקטים...</Typography>;
  if (error || projectItems.length === 0)
    return <Typography align="center" color="error">שגיאה בטעינת הקרוסלה</Typography>;

  const currentProject = projectItems[index];
  if (!currentProject) return null;

  return (
    <Fade in timeout={700}>
      <Box sx={{ display: "flex", justifyContent: "center", py: 3 }}>
        <Card sx={styles.card}>
          <CardMedia
            component="img"
            image={currentProject.imageURL || styles.fallbackImage}
            alt={currentProject.projectName}
            sx={styles.image}
          />
          <CardContent sx={styles.content}>
            <Typography variant="h6" sx={styles.title}>
              {currentProject.projectName}
            </Typography>

            {currentProject.description?.trim() ? (
              <Typography variant="body2" color="text.secondary" sx={styles.description}>
                <div>{currentProject.description}</div>
              </Typography>
            ) : (
              <Typography variant="body2" color="text.secondary" sx={{ ...styles.description, opacity: 0 }}>
                &nbsp;
              </Typography>
            )}
          </CardContent>

          <Stack sx={styles.buttonContainer}>
            <Button
              variant="contained"
              onClick={() => {
                onSelectProjectCarousel(currentProject);
                navigate(currentProject.referenceLinkURL);
              }}
              sx={styles.button}
            >
              קראי עוד
            </Button>
          </Stack>
        </Card>
      </Box>
    </Fade>
  );
};

export default ProjectCarousel;
