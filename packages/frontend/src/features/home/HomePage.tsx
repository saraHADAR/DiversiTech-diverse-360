
import React from "react";
import { Stack, Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import HomeCarousel from "../home/components/HomeCarousel";
import ProjectCarousel from "./components/ProjectCarousel";
import TipesCarousel from "./components/TipesCarousel";
// import "../../globalComponents/ui/global.css";

import LogoCarousel from "./components/LogoCarousel";

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const userAcademicCycleId = "12345";

  const handleInfoSelect = () => {};  

  const handleProjectSelect = () => {};
  const handleTipesSelect = () => {};
  const handleLogoSelect = () => {};
  const handleLogoClick = (projectId: string) => {
    navigate(`/projects/${projectId}`);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        minWidth: "100vw",
        backgroundImage: "url('/images/home.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        marginTop: "-80px"
      }}
    >
      <Stack style={{ fontFamily: "Heebo, sans-serif", marginTop: "-20px" }}>
        <h1 style={{ color: "white", marginTop:150, marginBottom:0, fontSize: "2.5rem", textAlign: "right", paddingRight: "85px" }}>
          ברוכים הבאים ל-DiversiTech טכנולוגיה!
        </h1>
        <p style={{ fontSize: "1.4rem", marginTop:8 , marginBottom:50, color: "white", textAlign: "right", paddingRight: "85px" }}>
          DiversiTech טכנולוגיה היא חברת תוכנה ייחודית הפועלת כבית לפיתוח,           <br />
          הדרכה ופרויקטים מתקדמים עבור לקוחות מהשוק העסקי, הציבורי והחברתי.
          <br />
          כאן תמצאו קהילה מקצועית, ידע וכלים שיסייעו לכם להתקדם בעולם הפיתוח והטכנולוגיה.
        </p>
        <Box
          display="flex"
          flexDirection="row"
          gap={4}
          justifyContent="center"
          alignItems="stretch"
          mt={4}
        >
          {/* קרוסלת חדשות */}
          <Box
            flex={1}
            minWidth="400px"
            maxWidth="400px"
            minHeight="450px"
            maxHeight="450px"
            display="flex"
            flexDirection="column"
            alignItems="center"
            style={{ width: "400px", height: "450px" }}
          >
            <Typography
              variant="h5"
              className="animated-title"
              sx={{ fontWeight: "bold", mb: 0, color: "white", textAlign: "center", width: "100%" }}
            >
              מה חדש בדייברסיטק?
            </Typography>
            <Box width="100%" height="100%" display="flex" alignItems="stretch">
               <Box width="100%" height="100%" style={{ height: "450px" }}>
                  <HomeCarousel
                    onSelectinfoCarousel={handleInfoSelect}
                    userAcademicCycleId={userAcademicCycleId}
                  />
               </Box>
            </Box>
          </Box>

          {/* קרוסלת פרויקטים */}
          <Box
            flex={1}
            minWidth="400px"
            maxWidth="400px"
            minHeight="450px"
            maxHeight="450px"
            display="flex"
            flexDirection="column"
            alignItems="center"
            style={{ width: "400px", height: "450px" }}
          >
            <Typography
              variant="h5"
              className="animated-title"
              sx={{ fontWeight: "bold", mb: 0, color: "white", textAlign: "center", width: "100%" }}
            >
              הצצה לפרויקטים שלנו!
            </Typography>
            <Box width="100%" height="100%" display="flex" alignItems="stretch">
               <Box width="100%" height="100%" style={{ height: "450px" }}>
                  <ProjectCarousel
                    onSelectProjectCarousel={handleProjectSelect}
                    userAcademicCycleId={userAcademicCycleId}
                  />
               </Box>
            </Box>
          </Box>

          {/* קרוסלת טיפים */}
          <Box
            flex={1}
            minWidth="400px"
            maxWidth="400px"
            minHeight="450px"
            maxHeight="450px"
            display="flex"
            flexDirection="column"
            alignItems="center"
            style={{ width: "400px", height: "450px" }}
          >
            <Typography
              variant="h5"
              className="animated-title"
              sx={{ fontWeight: "bold", mb: 0, color: "white", textAlign: "center", width: "100%" }}
            >
              טיפים טכנולוגיים לג'וניורים
            </Typography>
            <Box width="100%" height="100%" display="flex" alignItems="stretch">
               <Box width="100%" height="100%" style={{ height: "450px" }}>
                  <TipesCarousel
                    onSelectTipesCarousel={handleTipesSelect}
                    userAcademicCycleId={userAcademicCycleId}
                  />
               </Box>
            </Box>
          </Box>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            width: "100%",
            mt: 6,
          }}
        >
          <Box sx={{ width: "100%", maxWidth: 1000, overflow: "hidden",direction: "ltr" }}>
            <LogoCarousel onLogoClick={handleLogoClick}
              onSelectLogoCarousel={handleLogoSelect}
              userAcademicCycleId={userAcademicCycleId} />
          </Box>
        </Box>
      </Stack>
    </div>
  );
};

export default HomePage;
