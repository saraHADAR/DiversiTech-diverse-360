import React, { useState } from "react";
import { Course } from "../../../../types/coursesTypes";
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
  Typography,
  ThemeProvider,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import { styles, adminTheme } from "../../../../styles/courses/admin/coursesAdmin.styles";
import VideoListForCourse from "./VideoListForCourse";

const CoursesAdmin: React.FC = () => {
  const [editCourse, setEditCourse] = useState<Course | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [addVideoData, setAddVideoData] = useState<{ course_id: string; courseName: string } | null>(null);
  const [selectedCourseForVideos, setSelectedCourseForVideos] = useState<Course | null>(null);

  const { data: courseVideos, isLoading: isVideosLoading } = useGetVideosByCourseIdQuery(
    editCourse?.id ?? "",
    { skip: !editCourse }
  );

  const handleEditCourse = (course: Course) => setEditCourse(course);
  const handleAddVideo = (course_id: string, courseName: string) => setAddVideoData({ course_id, courseName });
  const handleCreateClose = () => setCreateOpen(false);
  const handleEditClose = () => setEditCourse(null);
  const handleAddVideoClose = () => setAddVideoData(null);

  return (
    <ThemeProvider theme={adminTheme}>
      <Box sx={styles.rootContainer}>
        <Box sx={styles.headerBox}>
          <Typography variant="h3" component="h1" sx={styles.headerTitle}>
            ניהול קורסים
          </Typography>
          <Typography variant="h6" sx={styles.headerSubtitle}>
            מערכת ניהול מתקדמת לקורסים וידאו
          </Typography>
          <Box sx={styles.addCourseButtonWrapper}>
            <Button
              variant="contained"
              size="large"
              startIcon={<AddIcon />}
              onClick={() => setCreateOpen(true)}
              sx={styles.addCourseButton}
            >
              הוסף קורס חדש
            </Button>
          </Box>
        </Box>

        <CoursesTable
          onEdit={handleEditCourse}
          onAddVideo={handleAddVideo}
          onManageVideos={setSelectedCourseForVideos}
        />

        <Dialog open={createOpen} onClose={handleCreateClose} fullWidth maxWidth="sm" PaperProps={{ sx: styles.dialogPaper }}>
          <DialogTitle sx={styles.dialogTitle}>
            <Typography variant="h6" component="div" sx={styles.dialogTitleText}>צור קורס חדש</Typography>
            <IconButton aria-label="close" onClick={handleCreateClose} sx={styles.closeButton}><CloseIcon /></IconButton>
          </DialogTitle>
          <DialogContent dividers sx={styles.dialogContent}>
            <CreateCourseForm onSuccess={handleCreateClose} />
          </DialogContent>
        </Dialog>

        <Dialog open={!!editCourse} onClose={handleEditClose} fullWidth maxWidth="md" PaperProps={{ sx: styles.editDialogPaper }}>
          <DialogTitle sx={styles.editDialogTitle}>
            <Typography variant="h6" component="div" sx={styles.editDialogTitleText}>ערוך קורס</Typography>
            <IconButton aria-label="close" onClick={handleEditClose} sx={styles.editCloseButton}><CloseIcon /></IconButton>
          </DialogTitle>
          <DialogContent dividers sx={styles.editDialogContent}>
            {editCourse && (isVideosLoading ? (
              <Box sx={styles.loadingBox}><CircularProgress sx={{ color: "#667eea" }} /></Box>
            ) : (
              <EditCourseForm
                editCourse={editCourse}
                videos={courseVideos || []}
                setEditCourse={setEditCourse}
                onSuccess={handleEditClose}
              />
            ))}
          </DialogContent>
        </Dialog>

        <Dialog open={!!addVideoData} onClose={handleAddVideoClose} fullWidth maxWidth="sm" PaperProps={{ sx: styles.editDialogPaper }}>
          <DialogTitle sx={styles.editDialogTitle}>
            <Typography variant="h6" component="div" sx={styles.editDialogTitleText}>הוסף וידאו לקורס</Typography>
            <IconButton aria-label="close" onClick={handleAddVideoClose} sx={styles.editCloseButton}><CloseIcon /></IconButton>
          </DialogTitle>
          <DialogContent dividers sx={styles.editDialogContent}>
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

        <Dialog open={!!selectedCourseForVideos} onClose={() => setSelectedCourseForVideos(null)} fullWidth maxWidth="md" PaperProps={{ sx: styles.videosDialogPaper }}>
          <DialogTitle sx={styles.videosDialogTitle}>
            <span>ניהול סרטונים - {selectedCourseForVideos?.title}</span>
            <Box>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => selectedCourseForVideos && setAddVideoData({ course_id: selectedCourseForVideos.id, courseName: selectedCourseForVideos.title })}
                sx={styles.manageAddVideoButton}
              >
                הוסף סרטון
              </Button>
              <IconButton aria-label="close" onClick={() => setSelectedCourseForVideos(null)} sx={styles.videosCloseButton}><CloseIcon /></IconButton>
            </Box>
          </DialogTitle>
          <DialogContent dividers>
            {selectedCourseForVideos && <VideoListForCourse courseId={selectedCourseForVideos.id} />}
          </DialogContent>
        </Dialog>
      </Box>
    </ThemeProvider>
  );
};

export default CoursesAdmin;
