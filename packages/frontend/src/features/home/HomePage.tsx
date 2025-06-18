
import React from "react";
import { Stack } from "@mui/material";
import HomeCarousel from "../home/components/HomeCarousel";
import ProjectList from "../home/components/ProjectList";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../app/store";


import { Box } from "@mui/material";
import { logout } from "../auth/authSlice";
// ייבוא עיצוב כללי ורכיב כפתור מותאם אישית
import "../../globalComponents/ui/global.css";
import PrimaryButton from "../../globalComponents/ui/PrimaryButton";
import { useNavigate } from "react-router-dom";
// import { logout } from "@/features/auth/authSlice";


const HomePage: React.FC = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const handleLogin = () => {
    navigate('/login');
  };

  return (
    <Stack spacing={4} padding={4} style={{ fontFamily: "Heebo, sans-serif" }}>
        <Box display="flex" justifyContent="center">
    <img
      src="/logo.png" 
      alt="לוגו Diverse360"
      style={{ maxHeight: "120px", objectFit: "contain" }}
    />
  </Box>

      {/* תיאור קצר על החברה */}
      <h1 style={{ color: "var(--color-primary)" }}>
        ברוכה הבאה לפלטפורמה של בוגרות סמינר!
      </h1>
      <p style={{ fontSize: "1.1rem" }}>
        כאן תמצאי ידע, קהילה, כלים וטכנולוגיה שיעזרו לך להצליח בעולם הפיתוח.
      </p>

     {/* קרוסלות בשורה אחת */} 
<Box display="flex" flexDirection="row" gap={4} flexWrap="wrap">
  <Box flex={1} minWidth={300}>
    <HomeCarousel />
  </Box>

  <Box flex={1} minWidth={300}>
    <ProjectList />
  </Box>
</Box>


      {/* כפתורי פעולה לפי התחברות */}
      {!user ? (
        <PrimaryButton onClick={() => (window.location.href = "/login")}>
          התחברות
        </PrimaryButton>
      ) : (
        <Stack direction="row" spacing={2}>
          <PrimaryButton onClick={() => (window.location.href = "/courses")}>
            קורסים
          </PrimaryButton>
          <PrimaryButton onClick={() => (window.location.href = "/jobs")}>
            לוח משרות
          </PrimaryButton>
          <PrimaryButton onClick={() => (window.location.href = "/forums")}>
            פורומים
          </PrimaryButton>
          <PrimaryButton onClick={() => (window.location.href = "/logout")}>
            התנתקות
          </PrimaryButton>
        </Stack>
      )}
    </Stack>
  );
};

export default HomePage;
