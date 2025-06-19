import React from "react";
import { Stack, Box } from "@mui/material";
import HomeCarousel from "../home/components/HomeCarousel";
import ProjectList from "../home/components/ProjectList";

import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../app/store";
import {useState,useEffect} from 'react'



// ייבוא עיצוב כללי ורכיב כפתור מותאם אישית
import "../../globalComponents/ui/global.css";
import PrimaryButton from "../../globalComponents/ui/PrimaryButton";
import { useNavigate } from "react-router-dom";

import { logout } from "../auth/authSlice";
import { InfoItem, ProjectItem } from "./homeTypes";



const HomePage: React.FC = () => {

  const [selectedInfo, setSelectedInfo] = useState<InfoItem | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const userAcademicCycleId = "12345";


  return (
    <Stack spacing={4} padding={4} style={{ fontFamily: "Heebo, sans-serif" }}>
      <Box display="flex" justifyContent="center">
        <img
          src="/logo.png"
          alt="לוגו Diverse360"
          style={{ maxHeight: "120px", objectFit: "contain" }}
        />
      </Box>

      <h1 style={{ color: "var(--color-primary)" }}>
        ברוכה הבאה לפלטפורמה של בוגרות סמינר!
      </h1>
      <p style={{ fontSize: "1.1rem" }}>
        כאן תמצאי ידע, קהילה, כלים וטכנולוגיה שיעזרו לך להצליח בעולם הפיתוח.
      </p>

      <Box display="flex" flexDirection="row" gap={4} flexWrap="wrap">
        <Box flex={1} minWidth={300}>
          <HomeCarousel 
           onSelectinfoCarousel={setSelectedInfo}
          userAcademicCycleId={userAcademicCycleId}/>
        </Box>

        <Box flex={1} minWidth={300}>
          <ProjectList 
          onSelectProjectCarousel={setSelectedProject}
          userAcademicCycleId={userAcademicCycleId}/>
        </Box>
      </Box>
    </Stack>
  );
};

export default HomePage;


// import React from "react";
// import { Stack, Box } from "@mui/material";
// import HomeCarousel from "../home/components/HomeCarousel";
// import ProjectList from "../home/components/ProjectList";


// import { useSelector, useDispatch } from "react-redux";
// import { RootState } from "../../app/store";








// // ייבוא עיצוב כללי ורכיב כפתור מותאם אישית
// import "../../globalComponents/ui/global.css";
// import PrimaryButton from "../../globalComponents/ui/PrimaryButton";
// import { useNavigate } from "react-router-dom";


// import { logout } from "../auth/authSlice";










// const HomePage: React.FC = () => {
//   return (
//     <Stack spacing={4} padding={4} style={{ fontFamily: "Heebo, sans-serif" }}>
//       <Box display="flex" justifyContent="center">
//         <img
//           src="/logo.png"
//           alt="לוגו Diverse360"
//           style={{ maxHeight: "120px", objectFit: "contain" }}
//         />
//       </Box>


//       <h1 style={{ color: "var(--color-primary)" }}>
//         ברוכה הבאה לפלטפורמה של בוגרות סמינר!
//       </h1>
//       <p style={{ fontSize: "1.1rem" }}>
//         כאן תמצאי ידע, קהילה, כלים וטכנולוגיה שיעזרו לך להצליח בעולם הפיתוח.
//       </p>


//       <Box display="flex" flexDirection="row" gap={4} flexWrap="wrap">
//         <Box flex={1} minWidth={300}>
//           <HomeCarousel />
//         </Box>


//         <Box flex={1} minWidth={300}>
//           <ProjectList />
//         </Box>
//       </Box>
//     </Stack>
//   );
// };


// export default HomePage;






