// // import React, { useState, useEffect } from "react";
// // import { useNavigate } from "react-router-dom";
// // import { useGetAllInfoCarouselQuery } from "../infoCarouselApi";
// // import {
// //   Card,
// //   CardContent,
// //   CardMedia,
// //   Typography,
// //   Button,
// //   Stack,
// //   Box,
// //   Fade,
// //   useTheme,
// // } from "@mui/material";
// // import "swiper/css";
// // import "swiper/css/navigation";
// // import "swiper/css/pagination";
// // import "swiper/css/effect-fade";
// // import { InfoItem } from "../homeTypes";


// // interface HomeCarouselProps {
// // onSelectinfoCarousel: (info: InfoItem) => void;
// //   userAcademicCycleId: string;
// // }

// // const HomeCarousel: React.FC<HomeCarouselProps> = ({
// //   onSelectinfoCarousel,
// //   userAcademicCycleId,
// // }) => {
// //   const navigate = useNavigate();
// //   const theme = useTheme();

// //   const { data: infoItems = [], isLoading, error } = useGetAllInfoCarouselQuery();
// //   const [SwiperComponents, setSwiperComponents] = useState<any>(null);
// //   const [index, setIndex] = useState(0);

// //   useEffect(() => {
// //     if (infoItems.length === 0) return;
// //     const interval = setInterval(() => {
// //       setIndex((prev) => (prev + 1) % infoItems.length);
// //     }, 5000);
// //     return () => clearInterval(interval);
// //   }, [infoItems]);

// //   if (isLoading) return <Typography align="center">טוען קרוסלת מידע...</Typography>;
// //   if (error || infoItems.length === 0)
// //     return <Typography align="center" color="error">שגיאה בטעינת קרוסלה</Typography>;

// //   const currentItem = infoItems[index];
// //   if (!currentItem) return null;

// //   const fallbackImage = "/images/placeholder.jpg";

// //   return (
// //     <Fade in timeout={700}>
// //       <Box
// //         sx={{
// //           display: "flex",
// //           justifyContent: "center",
// //           py: 3,
// //         }}
// //       >
// //         <Card
// //           sx={{
// //             width: "90%",
// //             maxWidth: 550,
// //             mx: "auto",
// //             borderRadius: 5,
// //             backgroundColor: "#ffffff",
// //             backdropFilter: "none",
// //             boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
// //             overflow: "hidden",
// //             transition: "transform 0.5s ease",
// //             "&:hover": {
// //               transform: "scale(1.02)",
// //             },
// //           }}
// //         >
// //           <CardMedia
// //             component="img"
// //             height="200"
// //             image={currentItem.imageURL || fallbackImage}
// //             alt={currentItem.title}
// //             sx={{
// //               objectFit: "cover",
// //               filter: "brightness(0.95)",
// //             }}
// //           />
// //           <CardContent sx={{ pt: 2.5, px: 2, pb: 1.5 }}>
// //             <Typography
// //               variant="h6"
// //               fontWeight={600}
// //               sx={{
// //                 fontFamily: "var(--font-family)",
// //                 fontSize: "1.2rem",
// //               }}
// //             >
// //               {currentItem.title}
// //             </Typography>

// //             {currentItem.description && (
// //               <Typography
// //                 variant="body2"
// //                 color="text.secondary"
// //                 sx={{
// //                   fontFamily: "var(--font-family)",
// //                   fontSize: "0.9rem",
// //                   mt: 0.5,
// //                   lineHeight: 1.3,
// //                   maxHeight: 48,
// //                   overflow: "hidden",
// //                   textOverflow: "ellipsis",
// //                 }}
// //               >
// //                 {currentItem.description}
// //               </Typography>
// //             )}
// //           </CardContent>

// //           <Stack direction="row" justifyContent="flex-end" px={2} pb={2}>
// //             <Button
// //               variant="contained"
// //               onClick={() => navigate(`/info/${currentItem.id}`)}
// //               sx={{
// //                 borderRadius: 50,
// //                 textTransform: "none",
// //                 backgroundColor: "#442063",
// //                 color: "white",
// //                 fontFamily: "var(--font-family)",
// //                 '&:hover': {
// //                   backgroundColor: "#1d0e2b",
// //                 },
// //               }}
// //             >
// //               קראי עוד
// //             </Button>
// //           </Stack>
// //         </Card>
// //       </Box>
// //     </Fade>
// //   );
// // };

// // export default HomeCarousel;
// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { useGetAllInfoCarouselQuery } from "../infoCarouselApi";
// import { Card, CardContent, CardMedia, Typography, Button, Stack, Box, Fade, useTheme } from "@mui/material";
// import { InfoItem } from "../homeTypes";

// // ייבוא הסטיילים כ-object אחד
// import styles from "../../../styles/carousel/home/carousel.style"

// interface HomeCarouselProps {
//   onSelectinfoCarousel: (info: InfoItem) => void;
//   userAcademicCycleId: string;
// }

// const HomeCarousel: React.FC<HomeCarouselProps> = ({
//   onSelectinfoCarousel,
//   userAcademicCycleId,
// }) => {
//   const navigate = useNavigate();
//   const theme = useTheme();

//   const { data: infoItems = [], isLoading, error } = useGetAllInfoCarouselQuery();
//   const [index, setIndex] = useState(0);

//   useEffect(() => {
//     if (infoItems.length === 0) return;
//     const interval = setInterval(() => {
//       setIndex((prev) => (prev + 1) % infoItems.length);
//     }, 5000);
//     return () => clearInterval(interval);
//   }, [infoItems]);

//   if (isLoading) return <Typography align="center">טוען קרוסלת מידע...</Typography>;
//   if (error || infoItems.length === 0)
//     return <Typography align="center" color="error">שגיאה בטעינת קרוסלה</Typography>;

//   const currentItem = infoItems[index];
//   if (!currentItem) return null;

//   return (
//     <Fade in timeout={700}>
//       <Box sx={{ display: "flex", justifyContent: "center", py: 3 }}>
//         <Card sx={styles.card}>
//           <CardMedia
//             component="img"
//             height="200"
//             image={currentItem.imageURL || styles.fallbackImage}
//             alt={currentItem.title}
//             sx={styles.image}
//           />
//           <CardContent sx={styles.content}>
//             <Typography variant="h6" sx={styles.title}>
//               {currentItem.title}
//             </Typography>

//             {currentItem.description && (
//               <Typography variant="body2" color="text.secondary" sx={styles.description}>
//                 {currentItem.description}
//               </Typography>
//             )}
//           </CardContent>

//           <Stack sx={styles.buttonContainer}>
//             <Button
//               variant="contained"
//               onClick={() => navigate(`/info/${currentItem.id}`)}
//               sx={styles.button}
//             >
//               קראי עוד
//             </Button>
//           </Stack>
//         </Card>
//       </Box>
//     </Fade>
//   );
// };

// export default HomeCarousel;
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useGetAllInfoCarouselQuery } from "../infoCarouselApi";
import { Card, CardContent, CardMedia, Typography, Button, Stack, Box, Fade, useTheme } from "@mui/material";
import { InfoItem } from "../homeTypes";

// ייבוא הסטיילים כ-object אחד
import styles from "../../../styles/carousel/home/carousel.style";

interface HomeCarouselProps {
  onSelectinfoCarousel: (info: InfoItem) => void;
  userAcademicCycleId: string;
}

const HomeCarousel: React.FC<HomeCarouselProps> = ({
  onSelectinfoCarousel,
  userAcademicCycleId,
}) => {
  const navigate = useNavigate();
  const theme = useTheme();

  const { data: infoItems = [], isLoading, error } = useGetAllInfoCarouselQuery();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (infoItems.length === 0) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % infoItems.length);
    }, 5000); // כל 5 שניות התמונה תשתנה
    return () => clearInterval(interval);
  }, [infoItems]);

  if (isLoading) return <Typography align="center">טוען קרוסלת מידע...</Typography>;
  if (error || infoItems.length === 0)
    return <Typography align="center" color="error">שגיאה בטעינת קרוסלה</Typography>;

  const currentItem = infoItems[index];
  if (!currentItem) return null;

  return (
    <Fade in timeout={700}>
      <Box sx={{ display: "flex", justifyContent: "center", py: 3 }}>
        <Card sx={styles.card}>
          <CardMedia
            component="img"
            height="200"
            image={currentItem.imageURL || styles.fallbackImage}
            alt={currentItem.title}
            sx={styles.image}
          />
          <CardContent sx={styles.content}>
            <Typography variant="h6" sx={styles.title}>
              {currentItem.title}
            </Typography>

           <Typography variant="body2" color="text.secondary" sx={styles.description}>
            <div>{currentItem.description}</div>
          </Typography>

          </CardContent>

          <Stack sx={styles.buttonContainer}>
            <Button
              variant="contained"
              onClick={() => navigate(`/info/${currentItem.id}`)}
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

export default HomeCarousel;
