import React, { useState } from "react";
import { useGetAllCoursesQuery } from "../../../courses/coursesApi";
import DeleteCourseButton from "./DeleteCourseButton.tsx";
import { Course } from "../../../../types/coursesTypes";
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
} from "@mui/material";

type Props = {
  onEdit: (course: Course) => void;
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

const CoursesTable: React.FC<Props> = ({ onEdit }) => {
  const { data: courses, isLoading, error } = useGetAllCoursesQuery();

  if (isLoading)
    return <Typography variant="body1" align="center">טוען נתונים...</Typography>;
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
            <TableCell sx={{ color: "primary.contrastText" }}>וידאו</TableCell>
            <TableCell sx={{ color: "primary.contrastText" }}>נושא</TableCell>
            <TableCell sx={{ color: "primary.contrastText" }}>מרצה</TableCell>
            <TableCell sx={{ color: "primary.contrastText" }}>פעיל</TableCell>
            <TableCell sx={{ color: "primary.contrastText" }}>פעולות</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {courses?.map((course) => (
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
                {course.videoUrl ? (
                  <VideoWithOverlay src={course.videoUrl} />
                ) : (
                  <Typography color="text.secondary">אין וידאו</Typography>
                )}
              </TableCell>
              <TableCell>{course.subject}</TableCell>
              <TableCell>{course.lecturer}</TableCell>
              <TableCell>{course.isActive ? "כן" : "לא"}</TableCell>
              <TableCell>
                <Button
                  variant="contained"
                  size="small"
                  color="primary"
                  onClick={() => onEdit(course)}
                  sx={{ mr: 1 }}
                >
                  ערוך
                </Button>
                {course.id && <DeleteCourseButton id={course.id} />}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default CoursesTable;
