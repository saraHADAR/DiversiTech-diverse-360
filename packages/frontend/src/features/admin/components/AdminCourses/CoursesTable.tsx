import React from "react";
import { useGetAllCoursesQuery } from "../../../courses/coursesApi";
import { Course } from "../../../../types/coursesTypes";
import { Typography, Box } from "@mui/material";
import { coursesTableStyles as styles } from "../../../../styles/courses/admin/coursesTable.styles";
import CourseRow from "./CourseRow";

type Props = {
  onEdit: (course: Course) => void;
  onAddVideo: (course_id: string, courseName: string) => void;
  search?: string;
  onManageVideos?: (course: Course) => void;
};

const CoursesTable: React.FC<Props> = ({ onEdit, onAddVideo, search, onManageVideos }) => {
  const { data: courses, isLoading, error } = useGetAllCoursesQuery();

  const filteredCourses = search
    ? courses?.filter((course) =>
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
    <Box sx={styles.coursesGrid}>
      {filteredCourses?.map((course) => (
        <Box key={course.id} sx={styles.courseBoxWrapper}>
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
