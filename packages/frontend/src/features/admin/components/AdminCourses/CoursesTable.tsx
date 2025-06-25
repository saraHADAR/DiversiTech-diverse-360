  import React from "react";
  import { useGetAllCoursesQuery } from "../../../courses/coursesApi";
  import DeleteCourseButton from "./DeleteCourseButton.tsx";
  import { Course } from "../../../../types/coursesTypes";
  import {
    Card,
    CardContent,
    CardActions,
    Typography,
    Box,
    Button,
    IconButton,
    Stack,
    Chip,
    Tooltip,
  } from "@mui/material";
  import EditIcon from "@mui/icons-material/Edit";
  import DeleteIcon from "@mui/icons-material/Delete";
  import VideoLibraryIcon from "@mui/icons-material/VideoLibrary";
  import AddIcon from "@mui/icons-material/Add";

  type Props = {
    onEdit: (course: Course) => void;
    onAddVideo: (course_id: string, courseName: string) => void;
    search?: string;
    onManageVideos?: (course: Course) => void;
  };

  const CourseRow: React.FC<{
    course: Course;
    onEdit: (course: Course) => void;
    onAddVideo: (course_id: string, courseName: string) => void;
    onManageVideos?: (course: Course) => void;
  }> = ({ course, onEdit, onAddVideo, onManageVideos }) => {
    return (
      <Card
        sx={{
          background: "#18181b",
          border: "2.5px solid #ff4e8e",
          borderRadius: 16,
          boxShadow: "0 0 32px 0 #ff4e8e55, 0 2px 16px #18181b99",
          color: "#18181b",
          minHeight: 480,
          minWidth: 400,
          maxWidth: 540,
          p: { xs: 2, sm: 4, md: 5 },
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          transition: "transform 0.18s cubic-bezier(.4,2,.6,1), box-shadow 0.18s cubic-bezier(.4,2,.6,1)",
          position: "relative",
          overflow: "hidden",
          "&:hover": {
            transform: "scale(1.035)",
            boxShadow: "0 0 64px 0 #ff4e8e99, 0 4px 32px #18181bcc",
            borderColor: "#fff",
          },
          "&:before": {
            content: '""',
            position: "absolute",
            inset: 0,
            zIndex: 0,
            background: "none",
            pointerEvents: "none",
          },
        }}
      >
        <Box sx={{ position: 'absolute', top: 12, right: 12, zIndex: 2 }}>
          <Chip
            label={course.isActive ? "פעיל" : "לא פעיל"}
            color={course.isActive ? "success" : "default"}
            size="small"
            sx={{ fontWeight: 700, position: 'relative', top: 8, right: 8, fontSize: 'clamp(0.8rem, 1.2vw, 1.1rem)', px: 1.5, py: 0.5 }}
          />
        </Box>
        <CardContent sx={{ position: "relative", zIndex: 1 }}>
          <Typography variant="h5" fontWeight={900} sx={{ color: "#ff4e8e", mb: 2, letterSpacing: 1, textAlign: "center", textShadow: "0 0 12px #ff4e8e99", fontSize: 'clamp(1.7rem, 3vw, 2.7rem)' }}>
            {course.title}
          </Typography>
          <Typography variant="body1" sx={{ mb: 2, color: "#18181b", opacity: 0.85, textAlign: "center", fontSize: 'clamp(1.1rem, 2vw, 1.5rem)' }}>
            {course.description}
          </Typography>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2, justifyContent: "center" }}>
            <Typography variant="caption" sx={{ color: "#ff4e8e", fontSize: 'clamp(0.9rem, 1.5vw, 1.25rem)' }}>
              {new Date(course.uploadedAt).toLocaleDateString()}
            </Typography>
          </Stack>
          <Typography variant="body2" sx={{ color: "#ffb6d1", fontWeight: 500, textAlign: "center", fontSize: 'clamp(0.95rem, 1.5vw, 1.25rem)' }}>
            נושא: {course.subject}
          </Typography>
          <Typography variant="body2" sx={{ color: "#ffb6d1", fontWeight: 500, textAlign: "center", fontSize: 'clamp(0.95rem, 1.5vw, 1.25rem)' }}>
            מרצה: {course.lecturer}
          </Typography>
        </CardContent>
        <CardActions sx={{ justifyContent: "space-between", px: 2, pb: 2, zIndex: 1 }}>
          <Tooltip title="ערוך קורס" arrow>
            <IconButton
              onClick={() => onEdit(course)}
              sx={{ color: "#ff4e8e", background: "#fff1", fontSize: 'clamp(1.2rem, 2vw, 2rem)', p: { xs: 1, sm: 1.5 }, "& svg": { fontSize: 'clamp(1.2rem, 2vw, 2rem)' }, "&:hover": { background: "#ff4e8e", color: "#18181b" } }}
            >
              <EditIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="מחק קורס" arrow>
            <DeleteCourseButton
              id={course.id}
              icon
              sx={{ color: "#fff", background: "#fff1", fontSize: 'clamp(1.2rem, 2vw, 2rem)', p: { xs: 1, sm: 1.5 }, "& svg": { fontSize: 'clamp(1.2rem, 2vw, 2rem)' }, "&:hover": { background: "#ff4e8e", color: "#18181b" } }}
            />
          </Tooltip>
          <Button
            variant="contained"
            startIcon={<VideoLibraryIcon sx={{ fontSize: 'clamp(1.2rem, 2vw, 2rem)' }} />}
            onClick={() => onManageVideos && onManageVideos(course)}
            sx={{
              background: "#ff4e8e",
              color: "#18181b",
              fontWeight: 700,
              borderRadius: 2,
              px: 2.5,
              fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
              boxShadow: "0 2px 8px #ff4e8e55",
              "&:hover": {
                background: "#18181b",
                color: "#ff4e8e",
                border: "2px solid #ff4e8e",
              },
            }}
          >
            ניהול סרטונים
          </Button>
        </CardActions>
      </Card>
    );
  };

  const CoursesTable: React.FC<Props> = ({ onEdit, onAddVideo, search, onManageVideos }) => {
    const { data: courses, isLoading, error } = useGetAllCoursesQuery();

    const filteredCourses = search
      ? courses?.filter(course =>
          course.title.toLowerCase().includes(search.toLowerCase()) ||
          course.lecturer.toLowerCase().includes(search.toLowerCase())
        )
      : courses;

    if (isLoading)
      return (
        <Typography variant="body1" align="center" color="#ff4e8e">
          טוען נתונים...
        </Typography>
      );

    if (error)
      return (
        <Typography variant="body1" color="error" align="center">
          אירעה שגיאה בטעינת הקורסים.
        </Typography>
      );

    return (
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: '1fr 1fr',
            md: '1fr 1fr 1fr'
          },
          gap: 4,
          width: '100%',
          maxWidth: 1600,
          mx: 'auto',
          mt: 2,
        }}
      >
        {filteredCourses?.map((course) => (
          <Box
            key={course.id}
            sx={{
              width: '100%',
              mb: 4,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'stretch',
            }}
          >
            <CourseRow
              course={course}
              onEdit={onEdit}
              onAddVideo={onAddVideo}
              onManageVideos={onManageVideos}
            />
          </Box>
        ))}
      </Box>
    );
  };

  export default CoursesTable;
