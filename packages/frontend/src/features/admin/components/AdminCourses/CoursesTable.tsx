// CoursesTable.tsx - מעודכן עם תמיכה בהעברת שם הקורס
import React, { useState } from "react";
import { useGetAllCoursesQuery } from "../../../courses/coursesApi";
import DeleteCourseButton from "./DeleteCourseButton.tsx";
import { Course, CourseVideo } from "../../../../types/coursesTypes";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Typography,
  Box,
  Stack,
  Chip,
} from "@mui/material";

import { useGetVideosByCourseIdQuery } from "../../videosApiSlice";

type Props = {
  onEdit: (course: Course) => void;
  onAddVideo: (course_id: string, courseName: string) => void;
};

const VideoWithOverlay: React.FC<{ src: string }> = ({ src }) => {
  const [error, setError] = useState(false);

  return (
    <Box
      sx={{
        position: "relative",
        width: 240,
        borderRadius: 1,
        boxShadow: 3,
        overflow: "hidden",
        mb: 1,
      }}
    >
      <video
        src={src}
        controls
        width={240}
        style={{
          borderRadius: 8,
          opacity: error ? 0.35 : 1,
          pointerEvents: error ? "none" : "auto",
          display: "block",
        }}
        onError={() => setError(true)}
      />
      {error && (
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            bgcolor: "rgba(255,255,255,0.9)",
            borderRadius: 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "error.main",
            fontWeight: "600",
            fontSize: 13,
            p: 1,
            textAlign: "center",
            userSelect: "none",
          }}
        >
          הוידאו חסום או לא נתמך ברשת שלך
        </Box>
      )}
    </Box>
  );
};

const CourseRow: React.FC<{
  course: Course;
  onEdit: (course: Course) => void;
  onAddVideo: (course_id: string, courseName: string) => void;
}> = ({ course, onEdit, onAddVideo }) => {
  const { data: videos, isLoading } = useGetVideosByCourseIdQuery(course.id);

  return (
    <TableRow
      key={course.id}
      hover
      sx={{
        borderBottom: 1,
        borderColor: "divider",
        "&:hover": {
          bgcolor: "action.hover",
        },
      }}
    >
      <TableCell>{course.title}</TableCell>
      <TableCell>{course.description}</TableCell>
      <TableCell>{new Date(course.uploadedAt).toLocaleDateString()}</TableCell>
      <TableCell>
        {isLoading ? (
          <Typography>טוען סרטונים...</Typography>
        ) : videos && videos.length > 0 ? (
          <Stack spacing={1}>
            <Chip 
              label={`${videos.length} סרטונים`} 
              color="primary" 
              variant="outlined" 
              size="small" 
            />
            {videos.map((video: CourseVideo) => (
              <VideoWithOverlay key={video.id} src={video.videoUrl} />
            ))}
          </Stack>
        ) : (
          <Typography color="text.secondary">אין סרטונים</Typography>
        )}
      </TableCell>
      <TableCell>{course.subject}</TableCell>
      <TableCell>{course.lecturer}</TableCell>
      <TableCell>
        <Chip 
          label={course.isActive ? "פעיל" : "לא פעיל"} 
          color={course.isActive ? "success" : "default"} 
          size="small" 
        />
      </TableCell>
      <TableCell>
        <Stack direction="row" spacing={1}>
          <Button
            variant="contained"
            size="small"
            color="primary"
            onClick={() => onEdit(course)}
          >
            ערוך
          </Button>

          <Button
            variant="outlined"
            size="small"
            color="secondary"
            onClick={() => onAddVideo(course.id, course.title)}
          >
            הוסף וידאו
          </Button>

          {course.id && <DeleteCourseButton id={course.id} />}
        </Stack>
      </TableCell>
    </TableRow>
  );
};

const CoursesTable: React.FC<Props> = ({ onEdit, onAddVideo }) => {
  const { data: courses, isLoading, error } = useGetAllCoursesQuery();

  if (isLoading)
    return (
      <Typography variant="body1" align="center">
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
    <TableContainer component={Paper} elevation={4} sx={{ maxHeight: 600 }}>
      <Table stickyHeader aria-label="courses table" sx={{ minWidth: 650 }}>
        <TableHead>
          <TableRow
            sx={{
              bgcolor: "primary.main",
            }}
          >
            <TableCell sx={{ color: "primary.contrastText" }}>שם</TableCell>
            <TableCell sx={{ color: "primary.contrastText" }}>תיאור</TableCell>
            <TableCell sx={{ color: "primary.contrastText" }}>תאריך</TableCell>
            <TableCell sx={{ color: "primary.contrastText" }}>סרטונים</TableCell>
            <TableCell sx={{ color: "primary.contrastText" }}>נושא</TableCell>
            <TableCell sx={{ color: "primary.contrastText" }}>מרצה</TableCell>
            <TableCell sx={{ color: "primary.contrastText" }}>סטטוס</TableCell>
            <TableCell sx={{ color: "primary.contrastText" }}>פעולות</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {courses?.map((course) => (
            <CourseRow
              key={course.id}
              course={course}
              onEdit={onEdit}
              onAddVideo={onAddVideo}
            />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default CoursesTable;