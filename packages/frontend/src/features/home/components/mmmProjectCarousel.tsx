// // import React, { useEffect, useState } from "react";
// // import Carousel from "react-multi-carousel";
// // import "react-multi-carousel/lib/styles.css";
// // import { Box, Avatar, IconButton, Typography, useTheme } from "@mui/material";
// // import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
// // import ChevronRightIcon from "@mui/icons-material/ChevronRight";
// // import { ProjectItem } from "../homeTypes";
// // import { useNavigate } from "react-router-dom";
// // import { useGetAllProjectCarouselQuery } from "../projectCarouselApi";


// // interface DisplayAllProjectCarousel {
// //   onSelectProjectCarousel: (project: ProjectItem) => void;
// //   userAcademicCycleId: string;
// // }

// // interface ProjectCarouselProps {
// //   onLogoClick: (projectId: string) => void;
// // }


// // const logos = [
// //   { id: "proj1", src: "/logos/project1.png", alt: "פרויקט 1" },
// //   { id: "proj2", src: "/logos/project2.png", alt: "פרויקט 2" },
// //   { id: "proj3", src: "/logos/project3.png", alt: "פרויקט 3" },
// //   { id: "proj4", src: "/logos/project4.png", alt: "פרויקט 4" },
// //   { id: "proj5", src: "/logos/project5.png", alt: "פרויקט 5" },
// //   { id: "proj6", src: "/logos/project6.png", alt: "פרויקט 6" },
// // ];

// // const responsive = {
// //   desktop: { breakpoint: { max: 3000, min: 1024 }, items: 6 },
// //   tablet: { breakpoint: { max: 1024, min: 600 }, items: 4 },
// //   mobile: { breakpoint: { max: 600, min: 0 }, items: 3 },
// // };

// // // חץ שמאלי
// // const CustomLeftArrow = ({ onClick }: { onClick?: () => void }) => (
// //   <IconButton
// //     onClick={onClick}
// //     sx={{
// //       position: "absolute",
// //       left: -20,
// //       top: "50%",
// //       transform: "translateY(-50%)",
// //       color: "black",
// //       backgroundColor: "transparent",
// //       "&:hover": { backgroundColor: "transparent" },
// //       zIndex: 10,
// //     }}
// //     aria-label="העבר שמאלה"
// //   >
// //     <ChevronLeftIcon fontSize="large" />
// //   </IconButton>
// // );

// // // חץ ימני
// // const CustomRightArrow = ({ onClick }: { onClick?: () => void }) => (
// //   <IconButton
// //     onClick={onClick}
// //     sx={{
// //       position: "absolute",
// //       right: -20,
// //       top: "50%",
// //       transform: "translateY(-50%)",
// //       color: "black",
// //       backgroundColor: "transparent",
// //       "&:hover": { backgroundColor: "transparent" },
// //       zIndex: 10,
// //     }}
// //     aria-label="העבר ימינה"
// //   >
// //     <ChevronRightIcon fontSize="large" />
// //   </IconButton>
// // );
 

// // const ProjectCarousel: React.FC<ProjectCarouselProps> = ({ onLogoClick }) => {
// //   const navigate = useNavigate();
// //   const theme = useTheme();
// //   const { data: projectItems = [], isLoading, error } = useGetAllProjectCarouselQuery();
// //   const [index, setIndex] = useState(0);

// //   useEffect(() => {
// //     if (projectItems.length === 0) return;
// //     const interval = setInterval(() => {
// //       setIndex((prev:any) => (prev + 1) % projectItems.length);
// //     }, 5000);
// //     return () => clearInterval(interval);
// //   }, [projectItems]);

// //   if (isLoading) return <Typography align="center">טוען קרוסלת פרויקטים...</Typography>;
// //   if (error || projectItems.length === 0)
// //     return <Typography align="center" color="error">שגיאה בטעינת הקרוסלה</Typography>;

// //   const currentProject = projectItems[index];
// //   if (!currentProject) return null;

// //   const fallbackImage = "/images/placeholder.jpg";
// // }




// //   return (
// // <Box
// //   sx={{
// //     maxWidth: 1100,
// //     margin: "auto",
// //     position: "relative",
// //     py: 6,
// //     overflowX: "hidden", // חותך רק בצדדים (ימין/שמאל)
// //     overflowY: "visible", // שומר שההגדלה של העיגולים תצא החוצה למעלה/למטה
// //   }}
// // >


// //       <Carousel
// //         responsive={responsive}
// //         infinite
// //         arrows
// //         partialVisible
// //         customLeftArrow={<CustomLeftArrow />}
// //         customRightArrow={<CustomRightArrow />}
// //         containerClass="carousel-container"
// //         itemClass="carousel-item"
// //       >
// //         {logos.map((logo) => (
// //           <Box
// //             key={logo.id}
// //             onClick={() => onLogoClick(logo.id)}
// //             sx={{
// //               cursor: "pointer",
// //               display: "flex",
// //               justifyContent: "center",
// //               alignItems: "center",
// //               px: 0.5,
// //               py: 0.5,
// //             }}
// //           >
// //             <Avatar
// //               src={logo.src}
// //               alt={logo.alt}
// //               sx={{
// //                 width: 110,
// //                 height: 110,
// //                 border: "2px solid rgb(0, 0, 0)",
// //                 transition: "transform 0.3s, box-shadow 0.3s, border-color 0.3s",
// //                 "&:hover": {
// //                   transform: "scale(1.07)",
// //                   boxShadow: "0 0 5px rgba(0,0,0,0.3)",
// //                   borderColor: "var(--color-primary, black)",
// //                 },
// //               }}
// //             />
// //           </Box>
// //         ))}
// //       </Carousel>
// //     </Box>
// //   );
// // };

// // export default ProjectCarousel;
// import React, { useEffect, useState } from "react";
// import Carousel from "react-multi-carousel";
// import "react-multi-carousel/lib/styles.css";
// import { Box, Avatar, IconButton, Typography, useTheme } from "@mui/material";
// import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
// import ChevronRightIcon from "@mui/icons-material/ChevronRight";
// import { ProjectItem } from "../homeTypes";
// import { useNavigate } from "react-router-dom";
// import { useGetAllProjectCarouselQuery } from "../projectCarouselApi";

// interface ProjectCarouselProps {
//   onLogoClick: (projectId: string) => void;
// }

// const logos = [
//   { id: "proj1", src: "/logos/project1.png", alt: "פרויקט 1" },
//   { id: "proj2", src: "/logos/project2.png", alt: "פרויקט 2" },
//   { id: "proj3", src: "/logos/project3.png", alt: "פרויקט 3" },
//   { id: "proj4", src: "/logos/project4.png", alt: "פרויקט 4" },
//   { id: "proj5", src: "/logos/project5.png", alt: "פרויקט 5" },
//   { id: "proj6", src: "/logos/project6.png", alt: "פרויקט 6" },
// ];

// const responsive = {
//   desktop: { breakpoint: { max: 3000, min: 1024 }, items: 6 },
//   tablet: { breakpoint: { max: 1024, min: 600 }, items: 4 },
//   mobile: { breakpoint: { max: 600, min: 0 }, items: 3 },
// };

// const CustomLeftArrow = ({ onClick }: { onClick?: () => void }) => (
//   <IconButton
//     onClick={onClick}
//     sx={{
//       position: "absolute",
//       left: -20,
//       top: "50%",
//       transform: "translateY(-50%)",
//       color: "black",
//       backgroundColor: "transparent",
//       "&:hover": { backgroundColor: "transparent" },
//       zIndex: 10,
//     }}
//     aria-label="העבר שמאלה"
//   >
//     <ChevronLeftIcon fontSize="large" />
//   </IconButton>
// );

// const CustomRightArrow = ({ onClick }: { onClick?: () => void }) => (
//   <IconButton
//     onClick={onClick}
//     sx={{
//       position: "absolute",
//       right: -20,
//       top: "50%",
//       transform: "translateY(-50%)",
//       color: "black",
//       backgroundColor: "transparent",
//       "&:hover": { backgroundColor: "transparent" },
//       zIndex: 10,
//     }}
//     aria-label="העבר ימינה"
//   >
//     <ChevronRightIcon fontSize="large" />
//   </IconButton>
// );

// const ProjectCarousel: React.FC<ProjectCarouselProps> = ({ onLogoClick }) => {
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

//   return (
//     <Box
//       sx={{
//         maxWidth: 1100,
//         margin: "auto",
//         position: "relative",
//         py: 6,
//         overflowX: "hidden",
//         overflowY: "visible",
//       }}
//     >
//       <Carousel
//         responsive={responsive}
//         infinite
//         arrows
//         partialVisible
//         customLeftArrow={<CustomLeftArrow />}
//         customRightArrow={<CustomRightArrow />}
//         containerClass="carousel-container"
//         itemClass="carousel-item"
//       >
//         {logos.map((logo) => (
//           <Box
//             key={logo.id}
//             onClick={() => onLogoClick(logo.id)}
//             sx={{
//               cursor: "pointer",
//               display: "flex",
//               justifyContent: "center",
//               alignItems: "center",
//               px: 0.5,
//               py: 0.5,
//             }}
//           >
//             <Avatar
//               src={logo.src}
//               alt={logo.alt}
//               sx={{
//                 width: 110,
//                 height: 110,
//                 border: "2px solid rgb(0, 0, 0)",
//                 transition: "transform 0.3s, box-shadow 0.3s, border-color 0.3s",
//                 "&:hover": {
//                   transform: "scale(1.07)",
//                   boxShadow: "0 0 5px rgba(0,0,0,0.3)",
//                   borderColor: "var(--color-primary, black)",
//                 },
//               }}
//             />
//           </Box>
//         ))}
//       </Carousel>
//     </Box>
//   );
// };

// export default ProjectCarousel;
export {};
