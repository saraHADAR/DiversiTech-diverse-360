import { useLocation, useNavigate } from "react-router-dom";
import { Course } from "../../../types/coursesTypes";
import ReactPlayer from "react-player";
import { useEffect, useState } from "react";
import { useGetVideosByCourseIdQuery } from "../../admin/videosApiSlice";
import { MessageCircle } from "lucide-react";
import { Box, Divider, Drawer, ListItem, ListItemButton, TextField } from "@mui/material";
import { useCreateCommentMutation, useGetAllCommentsQuery, useGetCommentsByCourseIdQuery } from "features/comments/commentsApi";
import { Comments } from "features/comments/commentsTypes";
import { User } from "firebase/auth";
type ThisUser = {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  phone: string;
  role: string;
  password: string;
  created_at: string;
};
const VideoReveal = () => {

  const location = useLocation();
  const navigate = useNavigate();
  const course = location.state?.course as Course;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [openDrawer, setOpenDrawer] = useState(false);
  const { data: videos, isLoading, isError } = useGetVideosByCourseIdQuery(course.id);
  const [newComment, setNewComment] = useState<string>("")
  const [CreateComment] = useCreateCommentMutation()
  const { data: CommentsByCourse } = useGetCommentsByCourseIdQuery(course.id)
  const userString = localStorage.getItem("currentUser");
  const user: ThisUser | undefined = userString
    ? JSON.parse(userString) as ThisUser
    : undefined;
  console.log(user);

  if (isLoading) return <div>טוען...</div>;
  if (isError || !videos || videos.length === 0) return <div>לא נמצאו סרטונים.</div>;
  const handleChangeComment = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setNewComment(event.target.value);
  }
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleSubmitComment();
    }
  };
  const handleSubmitComment = async () => {
    const add: Comments = {
      course_id: course.id,
      text: newComment,
      user_name: user?.first_name!
    }
    const res = await CreateComment(add)
    console.log(res);
    setNewComment('');
  };
  const goToPrevious = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };
  const goToNext = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, videos!.length - 1));
  };
  const goToIndex = (index: number) => {
    setCurrentIndex(index);
  };
  const toggleDrawer =
    (inOpen: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
      if (
        event.type === 'keydown' &&
        ((event as React.KeyboardEvent).key === 'Tab' ||
          (event as React.KeyboardEvent).key === 'Shift')
      ) {
        return;
      }
      setOpenDrawer(inOpen);
    };
  function getColorFromString(str: string): string {
    // מחזיר צבע HEX בהתבסס על המחרוזת (כדי שהצבע יהיה קבוע לכל שם)
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const color = `hsl(${hash % 360}, 70%, 60%)`;
    return color;
  }
  function Avatar({ name }: { name: string; size?: number }) {
    if (!name) return null;
    const firstLetter = name.charAt(0).toUpperCase();
    const bgColor = getColorFromString(name);

    return (
      <svg
        width={40}
        height={40}
        style={{ borderRadius: "50%", backgroundColor: bgColor }}
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="50" cy="50" r="50" fill={bgColor} />
        <text
          x="50"
          y="60"
          textAnchor="middle"
          fontSize="50"
          fill="white"
          fontFamily="Arial, sans-serif"
          fontWeight="bold"
          style={{ userSelect: "none" }}
        >
          {firstLetter}
        </text>
      </svg>
    );
  }

  return (
    <>
      <div
        style={{
          padding: "2rem",
          fontFamily: "Arial, sans-serif",
          maxWidth: "900px",
          margin: "auto",
          direction: "rtl",
          position: "relative",
        }}
      >
        {/* כפתור חזרה */}
        <div
          style={{
            position: "fixed",
            top: "110px",
            right: "20px",
            zIndex: 1000,
          }}
        >
          <button
            onClick={() => navigate(-1)}
            style={{
              color: "white",
              border: "none",
              padding: "10px 20px",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "1rem",
              boxShadow: "0 2px 4px rgba(0, 0, 0, 0.2)",
              transition: "background-color 0.3s ease",
            }}
          >
            ← חזור לקורסים
          </button>
        </div>

        <h2 style={{ fontSize: "2rem", marginBottom: "1rem", color: "#333" }}>
          {course.title}
        </h2>

        <div
          style={{
            transition: "all 0.5s ease",
            overflow: "hidden",
            borderRadius: "12px",
          }}
        >
          <ReactPlayer
            key={videos![currentIndex].id}
            url={videos![currentIndex].video_url}
            controls
            width="100%"
            height="500px"
          />
        </div>

        {/* כפתורי ניווט */}
        <div
          style={{
            marginTop: "1rem",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          <button
            onClick={goToPrevious}
            disabled={currentIndex === 0}
            style={{
              border: "1px solid #ccc",
              background: "none",
              padding: "0.5rem 1rem",
              borderRadius: "8px",
              cursor: currentIndex === 0 ? "not-allowed" : "pointer",
              opacity: currentIndex === 0 ? 0.5 : 1,
              transition: "background-color 0.3s",
            }}
          >
            הקודם
          </button>

          <span style={{ fontWeight: "bold", color: "#555" }}>
            סרטון {currentIndex + 1} מתוך {videos!.length}
          </span>

          <button
            onClick={goToNext}
            disabled={currentIndex === videos!.length - 1}
            style={{
              border: "1px solid #ccc",
              background: "none",
              padding: "0.5rem 1rem",
              borderRadius: "8px",
              cursor: currentIndex === videos!.length - 1 ? "not-allowed" : "pointer",
              opacity: currentIndex === videos!.length - 1 ? 0.5 : 1,
              transition: "background-color 0.3s",
            }}
          >
            הבא
          </button>
        </div>

        {/* תמונות ממוזערות */}
        <div
          style={{
            marginTop: "1.5rem",
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >
          {videos!.map((video, index) => (
            <img
              key={video.id}
              // src={video.thumbnail}
              alt={`Video ${index + 1}`}
              onClick={() => goToIndex(index)}
              style={{
                width: "120px",
                height: "70px",
                objectFit: "cover",
                border: index === currentIndex ? "3px solid #000" : "1px solid #ccc",
                cursor: "pointer",
                borderRadius: "6px",
                transition: "transform 0.2s",
              }}
              onMouseOver={(e) => {
                (e.currentTarget as HTMLImageElement).style.transform = "scale(1.05)";
              }}
              onMouseOut={(e) => {
                (e.currentTarget as HTMLImageElement).style.transform = "scale(1)";
              }}
            />
          ))}
        </div>

        <p style={{ marginTop: "2rem", fontSize: "1.1rem", color: "#444", lineHeight: "1.6" }}>
          {course.description}
        </p>
      </div>

      <button
        onClick={toggleDrawer(true)}
        aria-label="תגובות"
        style={{
          position: "fixed",
          top: "88vh",
          left: "20px",
          zIndex: 1000,
          borderRadius: "50%",
          width: "30px",
          height: "45px",
        }}
      >
        <MessageCircle />
      </button>

      <Drawer open={openDrawer} onClose={toggleDrawer(false)}>
        <Box
          role="presentation"
          style={{ width: "25vw", padding: '16px' }}
        >

          <TextField
            variant="outlined"
            placeholder="הכנס תגובה..."
            onChange={handleChangeComment}
            onKeyDown={handleKeyDown}
            value={newComment}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '30px',
                position: "fixed",
                top: "90vh",
                left: "1vw",
                width: "25vw"
              },
            }}
          />

          <div style={{ marginTop: "10px" }}>
            {CommentsByCourse?.map((comment) => (
              <div key={comment.id} style={{ display: "flex", alignItems: "center", marginBottom: "10px" }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    backgroundColor: "#1976d2",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    // marginRight: "10px",
                    fontWeight: "bold",

                  }}
                >
                 <Avatar name={user?.first_name!} size={60} />
                </div>
                <span style={{ marginRight: "1vw" }}>{comment.text}</span>
              </div>
            ))}
          </div>

        </Box>
      </Drawer>
    </>
  );
};

export default VideoReveal;
