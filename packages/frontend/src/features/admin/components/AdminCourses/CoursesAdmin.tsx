import React, { useState } from "react";
import { Course, CourseVideo } from "../../../../types/coursesTypes";
import CreateCourseForm from "./CreateCourseForm";
import EditCourseForm from "./EditCourseForm";
import CoursesTable from "./CoursesTable";
import AddVideoToCourseForm from "./AddVideoToCourseForm";
import { useGetVideosByCourseIdQuery, useDeleteVideoMutation } from "../../videosApiSlice";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Button,
  CircularProgress,
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Tooltip,
  ThemeProvider,
} from "@mui/material";
import { createTheme } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";

const adminTheme = createTheme({
  palette: {
    primary: { main: "#ff4e8e" },
    secondary: { main: "#18181b" },
  },
});

const CoursesAdmin: React.FC = () => {
  const [editCourse, setEditCourse] = useState<Course | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [addVideoData, setAddVideoData] = useState<{ course_id: string; courseName: string } | null>(null);
  const [selectedCourseForVideos, setSelectedCourseForVideos] = useState<Course | null>(null);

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
    <ThemeProvider theme={adminTheme}>
      <Box
        sx={{
          minHeight: "100vh",
          width: "100vw",
          background: "#f6f6fa",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          py: 0,
          m: 0,
          px: 0,
          overflowX: "hidden",
        }}
      >
        {/* Header Section */}
        <Box sx={{ width: "100vw", textAlign: "center", mb: 6, mt: 4, px: 0 }}>
          <Typography
            variant="h3"
            component="h1"
            sx={{
              color: "#ff4e8e",
              fontWeight: 900,
              mb: 1.5,
              fontSize: { xs: 32, sm: 44, md: 54 },
              letterSpacing: 1.5,
              textAlign: 'center',
              fontFamily: 'inherit',
              textShadow: '0 0 12px #ff4e8e33',
              userSelect: 'none',
            }}
          >
            ניהול קורסים
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: '#18181b',
              opacity: 0.85,
              mb: 3,
              fontWeight: 500,
              fontSize: { xs: 16, sm: 20 },
              letterSpacing: 1,
              textAlign: 'center',
              borderBottom: '2px solid #ff4e8e',
              display: 'inline-block',
              px: 1.5,
              pb: 0.5,
              background: 'none',
              borderRadius: 0,
              boxShadow: 'none',
              userSelect: 'none',
            }}
          >
            מערכת ניהול מתקדמת לקורסים וידאו
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3, mb: 2 }}>
            <Button
              variant="contained"
              size="large"
              startIcon={<AddIcon />}
              onClick={() => setCreateOpen(true)}
              sx={{
                background: "linear-gradient(90deg, #ff4e8e 0%, #ffb6d1 100%)",
                color: "#18181b",
                fontWeight: 900,
                borderRadius: 3,
                px: 4,
                py: 1.5,
                fontSize: 22,
                boxShadow: "0 4px 32px #ff4e8e55, 0 1.5px 8px #fff2",
                transition: "all 0.2s cubic-bezier(.4,2,.6,1)",
                '&:hover': {
                  background: "linear-gradient(90deg, #18181b 0%, #ff4e8e 100%)",
                  color: "#ff4e8e",
                  boxShadow: "0 0 32px #ff4e8e99, 0 2px 12px #fff3",
                },
              }}
            >
              הוסף קורס חדש
            </Button>
          </Box>
        </Box>

        {/* Main Content Card */}
        <CoursesTable onEdit={handleEditCourse} onAddVideo={handleAddVideo} onManageVideos={setSelectedCourseForVideos} />

        {/* Create Course Dialog */}
        <Dialog 
          open={createOpen} 
          onClose={handleCreateClose} 
          fullWidth 
          maxWidth="sm"
          PaperProps={{
            sx: {
              borderRadius: "15px",
              background: "#fff",
              color: "#222",
              boxShadow: "0 8px 48px #e0e0e055, 0 2px 16px #eee",
              border: "2.5px solid #18181b",
            }
          }}
        >
          <DialogTitle
            sx={{
              background: "#fff",
              color: "#ff4e8e",
              fontWeight: 900,
              fontSize: 26,
              letterSpacing: 1,
              textAlign: 'center',
              borderTopLeftRadius: '13px',
              borderTopRightRadius: '13px',
              borderBottom: "2px solid #ff4e8e",
              position: 'relative',
              minHeight: 56,
              px: 3,
              py: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Typography variant="h6" component="div" sx={{ fontWeight: 900, color: '#ff4e8e', flex: 1, textAlign: 'center', fontSize: 24, letterSpacing: 1 }}>
              צור קורס חדש
            </Typography>
            <IconButton
              aria-label="close"
              onClick={handleCreateClose}
              sx={{ 
                position: "absolute", 
                right: 8, 
                top: 8,
                color: "#ff4e8e",
                background: 'rgba(255,255,255,0.7)',
                '&:hover': {
                  background: '#ff4e8e',
                  color: '#fff',
                }
              }}
            >
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          <DialogContent 
            dividers
            sx={{
              background: "#fff",
              color: "#222",
              borderBottomLeftRadius: '13px',
              borderBottomRightRadius: '13px',
              px: { xs: 1, sm: 3 },
              py: { xs: 2, sm: 4 },
            }}
          >
            <CreateCourseForm onSuccess={handleCreateClose} />
          </DialogContent>
        </Dialog>

        {/* Edit Course Dialog */}
        <Dialog 
          open={!!editCourse} 
          onClose={handleEditClose} 
          fullWidth 
          maxWidth="md"
          PaperProps={{
            sx: {
              borderRadius: "15px",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
            }
          }}
        >
          <DialogTitle
            sx={{
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
              borderBottom: "1px solid rgba(255,255,255,0.2)",
            }}
          >
            <Typography variant="h6" component="div" sx={{ fontWeight: "bold" }}>
              ערוך קורס
            </Typography>
            <IconButton
              aria-label="close"
              onClick={handleEditClose}
              sx={{ 
                position: "absolute", 
                right: 8, 
                top: 8,
                color: "white",
                "&:hover": {
                  background: "rgba(255,255,255,0.1)",
                }
              }}
            >
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          <DialogContent 
            dividers
            sx={{
              background: "rgba(255,255,255,0.95)",
              color: "inherit",
            }}
          >
            {editCourse && (
              isVideosLoading ? (
                <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
                  <CircularProgress sx={{ color: "#667eea" }} />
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

        {/* Add Video Dialog */}
        <Dialog 
          open={!!addVideoData} 
          onClose={handleAddVideoClose} 
          fullWidth 
          maxWidth="sm"
          PaperProps={{
            sx: {
              borderRadius: "15px",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
            }
          }}
        >
          <DialogTitle
            sx={{
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
              borderBottom: "1px solid rgba(255,255,255,0.2)",
            }}
          >
            <Typography variant="h6" component="div" sx={{ fontWeight: "bold" }}>
              הוסף וידאו לקורס
            </Typography>
            <IconButton
              aria-label="close"
              onClick={handleAddVideoClose}
              sx={{ 
                position: "absolute", 
                right: 8, 
                top: 8,
                color: "white",
                "&:hover": {
                  background: "rgba(255,255,255,0.1)",
                }
              }}
            >
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          <DialogContent 
            dividers
            sx={{
              background: "rgba(255,255,255,0.95)",
              color: "inherit",
            }}
          >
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

        {/* Manage Videos Dialog */}
        <Dialog
          open={!!selectedCourseForVideos}
          onClose={() => setSelectedCourseForVideos(null)}
          fullWidth
          maxWidth="md"
          PaperProps={{
            sx: {
              background: "rgba(30, 28, 44, 0.95)",
              borderRadius: 4,
              color: "#fff",
            },
          }}
        >
          <DialogTitle sx={{ color: "#ff4e8e", fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span>ניהול סרטונים - {selectedCourseForVideos?.title}</span>
            <Box>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => setAddVideoData(selectedCourseForVideos ? { course_id: selectedCourseForVideos.id, courseName: selectedCourseForVideos.title } : null)}
                sx={{
                  background: "linear-gradient(90deg, #ff4e8e 0%, #ffb6d1 100%)",
                  color: "#18181b",
                  fontWeight: 900,
                  borderRadius: 3,
                  px: 2.5,
                  py: 1,
                  fontSize: 16,
                  boxShadow: "0 2px 12px #ff4e8e55",
                  mr: 2,
                  '&:hover': {
                    background: "linear-gradient(90deg, #18181b 0%, #ff4e8e 100%)",
                    color: "#ff4e8e",
                    boxShadow: "0 0 16px #ff4e8e99, 0 2px 8px #fff3",
                    transform: "scale(1.07)",
                  },
                }}
              >
                הוסף סרטון
              </Button>
              <IconButton
                aria-label="close"
                onClick={() => setSelectedCourseForVideos(null)}
                sx={{ color: "#ff4e8e" }}
              >
                <CloseIcon />
              </IconButton>
            </Box>
          </DialogTitle>
          <DialogContent dividers>
            {selectedCourseForVideos ? (
              <VideoListForCourse courseId={selectedCourseForVideos.id} />
            ) : null}
          </DialogContent>
        </Dialog>
      </Box>
    </ThemeProvider>
  );
};

const pink = "#ff4e8e";

const VideoListForCourse: React.FC<{ courseId: string }> = ({ courseId }) => {
  const { data: videos, isLoading, refetch } = useGetVideosByCourseIdQuery(courseId, { skip: !courseId });
  const [deleteVideo, { isLoading: isDeleting }] = useDeleteVideoMutation();
  const [deletingId, setDeletingId] = React.useState<string | null>(null);

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await deleteVideo(id).unwrap();
      refetch();
    } finally {
      setDeletingId(null);
    }
  };

  if (isLoading) return <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}><CircularProgress sx={{ color: pink }} /></Box>;
  if (!videos || videos.length === 0) return <Typography color="text.secondary">אין סרטונים לקורס זה.</Typography>;

  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 4, justifyContent: "center", alignItems: "flex-start", mt: 2 }}>
      {videos.map((video) => (
        <Box key={video.id} sx={{
          background: "#23232b",
          borderRadius: 3,
          boxShadow: "0 2px 16px #ff4e8e33",
          p: 3,
          minWidth: 320,
          maxWidth: 400,
          flex: "1 1 340px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          mb: 2,
          position: 'relative',
        }}>
          <Tooltip title="מחק סרטון" arrow>
            <IconButton
              onClick={() => handleDelete(video.id)}
              sx={{
                position: 'absolute',
                top: 8,
                right: 8,
                background: '#ff4e8e',
                color: '#fff',
                boxShadow: '0 2px 8px #ff4e8e55',
                '&:hover': {
                  background: '#fff',
                  color: '#ff4e8e',
                  boxShadow: '0 0 16px #ff4e8e99',
                  transform: 'scale(1.15)',
                },
                zIndex: 2,
              }}
              disabled={isDeleting && deletingId === video.id}
            >
              <DeleteIcon />
            </IconButton>
          </Tooltip>
          <Typography variant="h6" sx={{ color: pink, fontWeight: 700, mb: 1, textAlign: "center" }}>{video.title}</Typography>
          <Typography variant="body2" sx={{ color: "#18181b", opacity: 0.8, mb: 1, textAlign: "center" }}>{video.description}</Typography>
          <video
            src={video.video_url}
            controls
            style={{
              width: "100%",
              maxWidth: 340,
              minHeight: 140,
              maxHeight: 180,
              aspectRatio: "16/9",
              borderRadius: 8,
              marginBottom: 4,
              background: "#000",
              boxShadow: "0 0 16px #ff4e8e55",
            }}
          />
        </Box>
      ))}
    </Box>
  );
};

export default CoursesAdmin;