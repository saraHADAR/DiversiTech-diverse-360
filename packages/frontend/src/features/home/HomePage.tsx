import React, { useRef, useEffect } from "react";
import { Stack, Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAddScreenAnalyticsMutation } from "../admin/analyticsApi";
import { useSelector } from "react-redux";
import { RootState } from "../../app/store";
import HomeCarousel from "../home/components/HomeCarousel";
import ProjectCarousel from "./components/ProjectCarousel";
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

  // מעקב זמן שהייה במסך
  const [addAnalytics] = useAddScreenAnalyticsMutation();
  const enterTimeRef = useRef(Date.now());
  const user_id = useSelector((state: RootState) => state.auth.user?.id);

  useEffect(() => {
    enterTimeRef.current = Date.now();

    return () => {
      const leaveTime = Date.now();
      const duration = leaveTime - enterTimeRef.current;

      if (user_id && duration > 1000) {
        addAnalytics({
          user_id,
          path: "HomePage",
          duration,
        });
      }
    };
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        minWidth: "100vw",
        backgroundImage: "url('/images/home.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        marginTop: "-80px",
      }}
    >
      <Stack style={{ fontFamily: "Heebo, sans-serif", marginTop: "-20px" }}>
        <h1
          style={{
            color: "white",
            marginTop: 150,
            marginBottom: 0,
            fontSize: "2.5rem",
            textAlign: "right",
            paddingRight: "85px",
          }}
        >
          ברוכים הבאים ל-DiversiTech טכנולוגיה!
        </h1>
        <p
          style={{
            fontSize: "1.4rem",
            marginTop: 8,
            marginBottom: 50,
            color: "white",
            textAlign: "right",
            paddingRight: "85px",
          }}
        >
          DiversiTech טכנולוגיה היא חברת תוכנה ייחודית הפועלת כבית לפיתוח, <br />
          הדרכה ופרויקטים מתקדמים עבור לקוחות מהשוק העסקי, הציבורי והחברתי.
          <br />
          כאן תמצאו קהילה מקצועית, ידע וכלים שיסייעו לכם להתקדם בעולם הפיתוח
          והטכנולוגיה.
        </p>

        <Box
          display="flex"
          flexDirection="row"
          gap={4}
          flexWrap="wrap"
          justifyContent="center"
          alignItems="flex-start"
          mt={4}
        >
          <Box
            flex={1}
            minWidth={550}
            maxWidth={550}
            display="flex"
            flexDirection="column"
            alignItems="center"
          >
            <Typography
              variant="h5"
              className="animated-title"
              sx={{
                fontWeight: "bold",
                mb: 0,
                color: "white",
                textAlign: "center",
                pr: 0,
                width: "100%",
              }}
            >
              מה חדש בדייברסיטק?
            </Typography>
            <Box
              width={"100%"}
              maxWidth={550}
              minHeight={350}
              display="flex"
              alignItems="stretch"
            >
              <HomeCarousel
                onSelectinfoCarousel={handleInfoSelect}
                userAcademicCycleId={userAcademicCycleId}
              />
            </Box>
          </Box>

          <Box
            flex={1}
            minWidth={550}
            maxWidth={550}
            display="flex"
            flexDirection="column"
            alignItems="center"
          >
            <Typography
              variant="h5"
              className="animated-title"
              sx={{
                fontWeight: "bold",
                mb: 0,
                color: "white",
                textAlign: "center",
                pr: 0,
                width: "100%",
              }}
            >
              הצצה לפרויקטים שלנו!
            </Typography>
            <Box
              width={"100%"}
              maxWidth={550}
              minHeight={350}
              display="flex"
              alignItems="stretch"
            >
              <ProjectCarousel
                onSelectProjectCarousel={handleProjectSelect}
                userAcademicCycleId={userAcademicCycleId}
              />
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
          <Box
            sx={{
              width: "100%",
              maxWidth: 1000,
              overflow: "hidden",
              direction: "ltr",
            }}
          >
            <LogoCarousel
              onLogoClick={handleLogoClick}
              onSelectLogoCarousel={handleLogoSelect}
              userAcademicCycleId={userAcademicCycleId}
            />
          </Box>
        </Box>
      </Stack>
    </div>
  );
};

export default HomePage;