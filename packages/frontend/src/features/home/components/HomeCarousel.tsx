// import React, { useState, useEffect } from "react";
// import {
//   Card,
//   CardContent,
//   CardMedia,
//   Typography,
//   Button,
//   Stack,
//   Fade,
// } from "@mui/material";
// import { InfoItem } from "../homeTypes";
// import { useNavigate } from "react-router-dom";
// import { useGetAllInfoCarouselQuery } from "../infoCarouselApi";

// interface DisplayAllInfoCarousel {
//   onSelectinfoCarousel: (infoItem: InfoItem) => void;
//   userAcademicCycleId: string;
// }

// const HomeCarousel: React.FC<DisplayAllInfoCarousel> = ({
//   onSelectinfoCarousel,
//   userAcademicCycleId,
// }) => {
//   const navigate = useNavigate();
//   const { data: infoItems = [], isLoading, error } = useGetAllInfoCarouselQuery();//קבלת נתונים מהמסד
//   const [index, setIndex] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setIndex((prev) => (prev + 1) % infoItems.length);
//     }, 4000);
//     return () => clearInterval(interval);
//   }, [infoItems]);

//   if (isLoading) return <p>טוען קרוסלת מידע...</p>;
//   if (error || infoItems.length === 0) return <p>שגיאה בטעינת קרוסלה</p>;

//   const currentItem = infoItems[index];
//   const imagePath = `/images/${currentItem.imageURL}`;
// console.log(imagePath)

//   return (
//     <Fade in timeout={500}>
//       <Card sx={{ maxWidth: 600, margin: "auto" }}>
//         <CardMedia component="img" height="200" image={currentItem.imageURL} />
//         <CardContent>
//           <Typography variant="h6">{currentItem.title}</Typography>
//         </CardContent>
//         <Stack direction="row" justifyContent="flex-end" px={2} pb={2}>
//           <Button size="small" onClick={() => navigate(imagePath)}>
//             קראי עוד
//           </Button>
//         </Stack>
//       </Card>
//     </Fade>
//   );
// };

// export default HomeCarousel;


// // import React, { useState, useEffect } from "react";
// // import {
// //   Box,
// //   Card,
// //   CardContent,
// //   CardMedia,
// //   Typography,
// //   Button,
// //   Stack,
// //   Fade
// // } from "@mui/material";
// // import { InfoItem } from "../homeTypes";
// // import { useNavigate } from "react-router-dom";


// // const infoItems: InfoItem[] = [
// //   {
// //     title: "טיפ חשוב לראיונות עבודה",
// //     image: "/images/1.jpg",
// //     link: "/tips"
// //   },
// //   {
// //     title: "חדשות טכנולוגיות",
// //     image: "/images/2.jpg",
// //     link: "/news"
// //   }
// // ];


// // const HomeCarousel: React.FC = () => {
// //   const [index, setIndex] = useState(0);
// //   const navigate = useNavigate();


// //   useEffect(() => {
// //     const interval = setInterval(() => {
// //       setIndex((prev) => (prev + 1) % infoItems.length);
// //     }, 4000); // כל 4 שניות מחליף
// //     return () => clearInterval(interval);
// //   }, []);


// //   const currentItem = infoItems[index];


// //   return (
// //     <Fade in timeout={500}>
// //       <Card sx={{ maxWidth: 600, margin: "auto" }}>
// //         <CardMedia component="img" height="200" image={currentItem.image} />
// //         <CardContent>
// //           <Typography variant="h6">{currentItem.title}</Typography>
// //         </CardContent>
// //         <Stack direction="row" justifyContent="flex-end" px={2} pb={2}>
// //           <Button size="small" onClick={() => navigate(currentItem.link)}>
// //             קראי עוד
// //           </Button>
// //         </Stack>
// //       </Card>
// //     </Fade>
// //   );
// // };


// // export default HomeCarousel;





import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Stack,
  Fade,
} from "@mui/material";
import { InfoItem } from "../homeTypes";
import { useNavigate } from "react-router-dom";
import { useGetAllInfoCarouselQuery } from "../infoCarouselApi";

interface DisplayAllInfoCarousel {
  onSelectinfoCarousel: (infoItem: InfoItem) => void;
  userAcademicCycleId: string;
}

const HomeCarousel: React.FC<DisplayAllInfoCarousel> = ({
  onSelectinfoCarousel,
  userAcademicCycleId,
}) => {
  const navigate = useNavigate();
  const { data: infoItems = [], isLoading, error } = useGetAllInfoCarouselQuery();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (infoItems.length === 0) return; // אם אין פריטים - לא להתחיל אינטרוול
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % infoItems.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [infoItems]);

  if (isLoading) return <p>טוען קרוסלת מידע...</p>;
  if (error || infoItems.length === 0) return <p>שגיאה בטעינת קרוסלה</p>;

  const currentItem = infoItems[index];
  if (!currentItem) return <p>לא נמצא פריט להצגה בקרוסלה</p>; // הגנה נוספת

  const imagePath = `/images/${currentItem.imageURL}`;
  console.log(imagePath);

  return (
    <Fade in timeout={500}>
      <Card sx={{ maxWidth: 600, margin: "auto" }}>
        <CardMedia
          component="img"
          height="200"
          image={currentItem.imageURL ? currentItem.imageURL : "/images/placeholder.jpg"} // מגן נוסף לתמונה
          alt={currentItem.title}
        />
        <CardContent>
          <Typography variant="h6">{currentItem.title}</Typography>
        </CardContent>
        <Stack direction="row" justifyContent="flex-end" px={2} pb={2}>
          <Button size="small" onClick={() => navigate(imagePath)}>
            קראי עוד
          </Button>
        </Stack>
      </Card>
    </Fade>
  );
};

export default HomeCarousel;
