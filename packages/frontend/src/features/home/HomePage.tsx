import React from "react";
import { Typography, Stack, Button } from "@mui/material";
import HomeCarousel from "../home/components/HomeCarousel";
import ProjectList from "../home/components/ProjectList";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/app/store";
import { logout } from "../auth/authSlice";
import { useNavigate } from "react-router-dom";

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
    <Stack spacing={4} padding={4}>
      {/* תיאור קצר על החברה */}
      <Typography variant="h4" fontWeight="bold">
        ברוכה הבאה לפלטפורמה של בוגרות סמינר!
      </Typography>
      <Typography variant="body1">
        כאן תמצאי ידע, קהילה, כלים וטכנולוגיה שיעזרו לך להצליח בעולם הפיתוח.
      </Typography>

      {/* קרוסלת טיפים/חדשות */}
      <HomeCarousel />

      {/* קרוסלת פרויקטים */}
      <ProjectList />

      {/* כפתורי פעולה לפי התחברות */}
      {!user ? (
        <Button 
          variant="contained" 
          color="primary" 
          onClick={handleLogin}
          sx={{ width: 'fit-content' }}
        >
          התחברות
        </Button>
      ) : (
        <Stack direction="row" spacing={2}>
          <Button variant="outlined" onClick={() => navigate('/courses')}>קורסים</Button>
          <Button variant="outlined" onClick={() => navigate('/jobs')}>לוח משרות</Button>
          <Button variant="outlined" onClick={() => navigate('/forums')}>פורומים</Button>
          <Button variant="contained" color="secondary" onClick={handleLogout}>
            התנתקות
          </Button>
        </Stack>
      )}
    </Stack>
  );
};

export default HomePage;
