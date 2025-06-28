import React from "react";
import { useGetVideosByCourseIdQuery, useDeleteVideoMutation } from "../../videosApiSlice";
import {
  Box,
  CircularProgress,
  Typography,
  IconButton,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { pink, styles } from "../../../../styles/courses/admin/videoListForCourse.style";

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

  if (isLoading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <CircularProgress sx={{ color: pink }} />
      </Box>
    );

  if (!videos || videos.length === 0)
    return <Typography color="text.secondary">אין סרטונים לקורס זה.</Typography>;

  return (
    <Box sx={styles.videosListContainer}>
      {videos.map((video) => (
        <Box key={video.id} sx={styles.videoCard}>
          <IconButton
            onClick={() => handleDelete(video.id)}
            sx={styles.deleteButton}
            disabled={isDeleting && deletingId === video.id}
            aria-label="מחק סרטון"
          >
            <DeleteIcon />
          </IconButton>
          <Typography variant="h6" sx={styles.videoTitle}>
            {video.title}
          </Typography>
          <Typography variant="body2" sx={styles.videoDescription}>
            {video.description}
          </Typography>
          <Box component="video" src={video.video_url} controls sx={styles.videoElement} />
        </Box>
      ))}
    </Box>
  );
};

export default VideoListForCourse;
