import React from "react";
import { Typography, Stack, Button } from "@mui/material";
import HomeCarousel from "../home/components/HomeCarousel";
import ProjectList from "../home/components/ProjectList";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store";


const HomePage: React.FC = () => {
  const user = useSelector((state: RootState) => state.auth.user);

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
        <Button variant="contained" color="primary" href="/login">
          התחברות
        </Button>
      ) : (
        <Stack direction="row" spacing={2}>
          <Button variant="outlined" href="/courses">קורסים</Button>
          <Button variant="outlined" href="/jobs">לוח משרות</Button>
          <Button variant="outlined" href="/forums">פורומים</Button>
          <Button variant="contained" color="secondary" href="/logout">התנתקות</Button>
        </Stack>
      )}
    </Stack>
  );
};

export default HomePage;
