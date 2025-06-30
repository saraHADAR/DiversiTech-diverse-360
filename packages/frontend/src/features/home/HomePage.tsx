import React from "react";
import { Stack, Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import HomeCarousel from "../home/components/HomeCarousel";
import ProjectCarousel from "./components/ProjectCarousel";
import "../../globalComponents/ui/global.css";
import LogoCarousel from "./components/LogoCarousel";

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const userAcademicCycleId = "12345";

  const handleInfoSelect = () => {};
  const handleProjectSelect = () => {};
  const handleLogoSelect = () => {};
  const handleLogoClick = (projectId: string) => {
    navigate(`/projects/${projectId}`);
  };

  return (

   <Stack style={{ fontFamily: "Heebo, sans-serif", marginTop: "-20px" }}>
      <div className="home-page"  style={{ backgroundImage: "url('/images/background.jpg')", backgroundSize: "cover", padding: "20px" ,height:"40vh", display: "flex",width:"100vw" ,flexDirection: "column", alignItems: "center", justifyContent: "center",marginBottom:"px" }}>
  <Box display="flex" justifyContent="center" style={{ marginBottom: 0, marginTop: 0 }}>
    <img
      src="/logo1.png"
      alt="לוגו Diverse360"
      style={{ maxHeight: "120px", objectFit: "contain", marginBottom: 0, marginTop: 0 }}
    />
  </Box>
      <br />
</div>
  <h1 style={{ color: "black", marginTop:25, marginBottom:0,fontSize: "2.5rem" }}>
    ברוכים הבאים ל-DiversiTech טכנולוגיה!
  </h1>
    

  <p style={{ fontSize: "1.4rem", marginTop:8 , marginBottom: 15, color: "black" }}>
    DiversiTech טכנולוגיה היא חברת תוכנה ייחודית הפועלת כבית לפיתוח, הדרכה ופרויקטים מתקדמים עבור לקוחות מהשוק העסקי, הציבורי והחברתי.
    <br />
    כאן תמצאו קהילה מקצועית, ידע וכלים שיסייעו לכם להתקדם בעולם הפיתוח והטכנולוגיה.
  </p>
   

  <Box display="flex" flexDirection="row" gap={4} flexWrap="wrap">
    <Box flex={1} minWidth={300}>
      <Typography
        variant="h5"
        className="animated-title"
        sx={{ fontWeight: "bold", mb: 0 }} 
      >
        מה חדש בדייברסיטק?
      </Typography>
      <HomeCarousel
        onSelectinfoCarousel={handleInfoSelect}
        userAcademicCycleId={userAcademicCycleId}
      />
    </Box>

    <Box flex={1} minWidth={300}>
      <Typography
        variant="h5"
        className="animated-title"
        sx={{ fontWeight: "bold", mb: 0 }} 
      >
הצצה לפרויקטים שלנו!      </Typography>
      <ProjectCarousel
        onSelectProjectCarousel={handleProjectSelect}
        userAcademicCycleId={userAcademicCycleId}
      />
    </Box>
  </Box>

  {/* קרוסלת לוגואים ממורכזת */}
  <Box
    sx={{
      display: "flex",
      justifyContent: "center",
      width: "100%",
      mt: 6,
    }}
  >
    <Box sx={{ width: "100%", maxWidth: 1000 }}>
      <LogoCarousel onLogoClick={handleLogoClick}
        onSelectLogoCarousel={handleLogoSelect}
        userAcademicCycleId={userAcademicCycleId} />
    </Box>
  </Box>
</Stack>

  );
};

export default HomePage;
