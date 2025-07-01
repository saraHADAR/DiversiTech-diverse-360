import { useLocation, useNavigate } from "react-router-dom";
import { Course } from "../../../types/coursesTypes";
import ReactPlayer from "react-player";
import { useEffect, useState } from "react";
import { useGetVideosByCourseIdQuery } from "../../admin/videosApiSlice";
import { MessageCircle, Trash2 } from "lucide-react";
import { Box, Drawer, TextField } from "@mui/material";
import {
  useCreateCommentMutation,
  useDeleteCommentMutation,
  useGetCommentsByCourseIdQuery,
} from "features/comments/commentsApi";
import { Comments } from "features/comments/commentsTypes";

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
  const [newComment, setNewComment] = useState<string>("");
  const [CreateComment] = useCreateCommentMutation();
  const { data: CommentsByCourse } = useGetCommentsByCourseIdQuery(course.id);
  const userString = localStorage.getItem("currentUser");
  const user: ThisUser | undefined = userString ? JSON.parse(userString) : undefined;

  const [thumbnails, setThumbnails] = useState<string[]>([]);
  const [hoveredCommentId, setHoveredCommentId] = useState<string | null>(null);
  useEffect(() => {
    if (!videos) return;
    const generateThumbnails = async () => {
      const results: string[] = [];

      for (const video of videos) {
        const url = video.video_url;
        const videoEl = document.createElement("video");
        videoEl.src = url;
        videoEl.crossOrigin = "anonymous";
        videoEl.muted = true;
        videoEl.currentTime = 0.1;

        await new Promise<void>((resolve) => {
          videoEl.addEventListener("loadeddata", () => {
            const canvas = document.createElement("canvas");
            canvas.width = 160;
            canvas.height = 90;
            const ctx = canvas.getContext("2d");
            if (ctx) {
              ctx.drawImage(videoEl, 0, 0, canvas.width, canvas.height);
              const dataUrl = canvas.toDataURL("image/png");
              results.push(dataUrl);
            } else {
              results.push("");
            }
            resolve();
          });
        });
      }

      setThumbnails(results);
    };

    generateThumbnails();
  }, [videos]);
  const [deleteComment] = useDeleteCommentMutation();

  const handleDeleteComment = async (id: string) => {
    try {
      await deleteComment(id);
      console.log("התגובה נמחקה בהצלחה");
    } catch (error) {
      console.error("שגיאה במחיקת תגובה:", error);
    }
  };
  const handleChangeComment = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setNewComment(event.target.value);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      handleSubmitComment();
    }
  };

  const handleSubmitComment = async () => {
    if (!newComment.trim()) return; // לא שולח אם ריק או רק רווחים

    const add: Comments = {
      course_id: course.id,
      text: newComment,
      user_name: user?.first_name!,
    };

    const res = await CreateComment(add);
    console.log(res);
    setNewComment("");
  };


  const goToPrevious = () => setCurrentIndex((prev) => Math.max(prev - 1, 0));
  const goToNext = () => setCurrentIndex((prev) => Math.min(prev + 1, videos!.length - 1));
  const goToIndex = (index: number) => setCurrentIndex(index);

  const toggleDrawer = (inOpen: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
    if (
      event.type === "keydown" &&
      ((event as React.KeyboardEvent).key === "Tab" ||
        (event as React.KeyboardEvent).key === "Shift")
    ) {
      return;
    }
    setOpenDrawer(inOpen);
  };

  const getColorFromString = (str: string): string => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return `hsl(${hash % 360}, 70%, 60%)`;
  };

  const Avatar = ({ name }: { name: string; size?: number }) => {
    if (!name) return null;
    const firstLetter = name.charAt(0).toUpperCase();
    const bgColor = getColorFromString(name);

    return (
      <svg width={40} height={40} style={{ borderRadius: "50%", backgroundColor: bgColor }} viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="50" fill={bgColor} />
        <text x="50" y="60" textAnchor="middle" fontSize="50" fill="white" fontFamily="Arial" fontWeight="bold">
          {firstLetter}
        </text>
      </svg>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("he-IL", {
      dateStyle: "short",
      timeStyle: "short",
    });
  };

  if (isLoading) return <div>טוען...</div>;
  if (isError || !videos || videos.length === 0) return <div>לא נמצאו סרטונים.</div>;

  return (
    <>
      <div style={{ padding: "2rem", maxWidth: "900px", margin: "auto", direction: "rtl", position: "relative" }}>
        <div style={{ position: "fixed", top: "110px", right: "20px", zIndex: 1000 }}>
          <button
            onClick={() => navigate(-1)}
            style={{
              color: "white",
              border: "none",
              padding: "10px 20px",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "1rem",
            }}
          >
            ← חזור לקורסים
          </button>
        </div>

        <h2 style={{ fontSize: "2rem", marginBottom: "1rem", color: "#333" }}>{course.title}</h2>

        <div style={{ overflow: "hidden", borderRadius: "12px" }}>
          <ReactPlayer
            key={videos![currentIndex].id}
            url={videos![currentIndex].video_url}
            controls
            width="100%"
            height="500px"
          />
        </div>

        <div style={{ marginTop: "1rem", display: "flex", justifyContent: "center", gap: "1rem" }}>
          <button onClick={goToPrevious} disabled={currentIndex === 0} style={{ opacity: currentIndex === 0 ? 0.5 : 1 }}>
            הקודם
          </button>
          <span>סרטון {currentIndex + 1} מתוך {videos!.length}</span>
          <button
            onClick={goToNext}
            disabled={currentIndex === videos!.length - 1}
            style={{ opacity: currentIndex === videos!.length - 1 ? 0.5 : 1 }}
          >
            הבא
          </button>
        </div>

        <div style={{ marginTop: "1.5rem", display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "10px" }}>
          {thumbnails.map((thumb, index) => (
            <img
              key={index}
              src={thumb}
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
          sx={{
            width: "27vw",
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            padding: "16px",
            boxSizing: "border-box",
            direction: "rtl", // 👈 חשוב בשביל שהגלילה תהיה בצד ימין
          }}
        >
          {/* תגובות עם גלילה בצד ימין */}
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              marginBottom: "1rem",
              display: "flex",
              flexDirection: "column",
              direction: "rtl", // 👈 שומר על יישור לימין
            }}
          >
            {CommentsByCourse?.map((comment) => {
              const isCurrentUser = comment.user_name === user?.first_name;
              const isHovered = hoveredCommentId === comment.id;

              return (
                <div
                  key={comment.id}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: isCurrentUser ? "flex-end" : "flex-start",
                    marginBottom: "1.5rem",
                    paddingLeft: isCurrentUser ? "20px" : "0",
                    paddingRight: !isCurrentUser ? "20px" : "0",
                    position: "relative",
                  }}
                  onMouseEnter={() => setHoveredCommentId(comment.id!)}
                  onMouseLeave={() => setHoveredCommentId(null)}
                >
                  {/* אייקון מחיקה שמופיע מעל הבועה */}
                  {isCurrentUser && isHovered && (
                    <div
                      onClick={() => handleDeleteComment(comment.id!)}
                      style={{
                        position: "absolute",
                        top: "-24px",      // מעל התגובה
                        left: "2",        // מיושר לימין
                        cursor: "pointer",
                        zIndex: 10,
                        // backgroundColor: "white",
                        borderRadius: "50%",
                        padding: 4,
                        // boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                      }}
                      title="מחק תגובה"
                    >
                      <Trash2 size={16} color="gray" />
                    </div>
                  )}

                  <div
                    style={{
                      fontWeight: "bold",
                      color: "#333",
                      alignSelf: isCurrentUser ? "flex-end" : "flex-start",
                    }}
                  >
                    {comment.user_name}
                  </div>
                  <div
                    style={{
                      backgroundColor: isCurrentUser ? "#d1ecf1" : "#f1f1f1",
                      padding: "0.8rem 1rem",
                      borderRadius: 16,
                      wordBreak: "break-word",   // <- כאן
                      whiteSpace: "normal",      // <- כאן
                      overflowWrap: "break-word" // <- אופציונלי, גם עוזר לשבור מילים ארוכות
                    }}
                  >
                    {comment.text}
                  </div>
                  <div
                    style={{
                      fontSize: "0.8rem",
                      color: "#777",
                      marginTop: "4px",
                      alignSelf: isCurrentUser ? "flex-end" : "flex-start",
                    }}
                  >
                    {comment.created_at ? formatDate(comment.created_at) : ""}
                  </div>
                </div>
              );
            })}
          </div>

          {/* שורת הקלדה בתחתית */}
          <TextField
            variant="outlined"
            placeholder="הכנס תגובה..."
            onChange={handleChangeComment}
            onKeyDown={handleKeyDown}
            value={newComment}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "30px",
                width: "100%",
              },
            }}
          />
        </Box>
      </Drawer>
    </>
  );
};

export default VideoReveal;