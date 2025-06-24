import React, { useState } from "react";
import { Course, CourseVideo } from "../../../../types/coursesTypes";
import CreateCourseForm from "./CreateCourseForm";
import EditCourseForm from "./EditCourseForm";
import CoursesTable from "./CoursesTable";
import AddVideoToCourseForm from "./AddVideoToCourseForm";
import { useGetVideosByCourseIdQuery } from "../../videosApiSlice";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Button,
  CircularProgress,
  Box,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const CoursesAdmin: React.FC = () => {
  const [editCourse, setEditCourse] = useState<Course | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [addVideoData, setAddVideoData] = useState<{ course_id: string; courseName: string } | null>(null);

  const { data: courseVideos, isLoading: isVideosLoading } = useGetVideosByCourseIdQuery(
    editCourse?.id ?? "",
    { skip: !editCourse }
  );

  const handleEditCourse = (course: Course) => {
    setEditCourse(course);
  };

  const handleAddVideo = (course_id: string, courseName: string) => {
    setAddVideoData({ course_id, courseName });
  };

  const handleCreateClose = () => setCreateOpen(false);
  const handleEditClose = () => setEditCourse(null);
  const handleAddVideoClose = () => setAddVideoData(null);

  return (
    <div style={{ padding: "20px" }}>
      <h2>ניהול ספריית הקורסים</h2>

      <Button
        variant="contained"
        color="primary"
        onClick={() => setCreateOpen(true)}
        sx={{ mb: 2 }}
      >
        צור קורס חדש
      </Button>

      <CoursesTable onEdit={handleEditCourse} onAddVideo={handleAddVideo} />

      <Dialog open={createOpen} onClose={handleCreateClose} fullWidth maxWidth="sm">
        <DialogTitle>
          צור קורס חדש
          <IconButton
            aria-label="close"
            onClick={handleCreateClose}
            sx={{ position: "absolute", right: 8, top: 8 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          <CreateCourseForm onSuccess={handleCreateClose} />
        </DialogContent>
      </Dialog>

      <Dialog open={!!editCourse} onClose={handleEditClose} fullWidth maxWidth="md">
        <DialogTitle>
          ערוך קורס
          <IconButton
            aria-label="close"
            onClick={handleEditClose}
            sx={{ position: "absolute", right: 8, top: 8 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {editCourse && (
            isVideosLoading ? (
              <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
                <CircularProgress />
              </Box>
            ) : (
              <EditCourseForm
                editCourse={editCourse}
                videos={courseVideos || []}
                setEditCourse={setEditCourse}
                onSuccess={handleEditClose}
              />
            )
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={!!addVideoData} onClose={handleAddVideoClose} fullWidth maxWidth="sm">
        <DialogTitle>
          הוסף וידאו לקורס
          <IconButton
            aria-label="close"
            onClick={handleAddVideoClose}
            sx={{ position: "absolute", right: 8, top: 8 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {addVideoData && (
            <AddVideoToCourseForm
              course_id={addVideoData.course_id}
              courseName={addVideoData.courseName}
              onSuccess={handleAddVideoClose}
              onCancel={handleAddVideoClose}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CoursesAdmin;
