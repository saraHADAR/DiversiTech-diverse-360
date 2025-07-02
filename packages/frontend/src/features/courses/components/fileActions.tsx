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

  if (isError || !videos || videos.length === 0) {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: "1rem",
          backgroundColor: "#f7f4fc",
        }}
      >
        <h2 style={{ color: "#6d3c98" }}>אין סרטונים זמינים לקורס זה</h2>
        <button
          onClick={() => navigate(-1)}
          style={{
            color: "white",
            border: "none",
            padding: "10px 16px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "1rem",
            backgroundColor: "#6d3c98",
          }}
        >
          ← חזור לקורסים
        </button>
      </div>
    );
  }
  return (
    <>

      <div style={{
        display: "flex",
        direction: "rtl",
        backgroundImage: 'url("/images/rignt.png")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "90vh",
        width: "100vw",

      }}>

        <div
          style={{
            width: "260px",
            display: "flex",
            flexDirection: "column",
            height: "100vh",
            position: "sticky",
            top: 0,
          }}
        >
          <div
            style={{
              padding: "1rem",

              backgroundColor: "#fff",
              borderBottom: "1px solid #ccc",
              zIndex: 1,
              // marginTop: "30px",

              marginRight: "-17px",
            }}
          >
            <button
              onClick={() => navigate(-1)}
              style={{
                color: "white",
                border: "none",
                padding: "10px 8px",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "1rem",
                backgroundColor: "#6d3c98",
                width: "100%",
              }}
            >
              ← חזור לקורסים
            </button>
          </div>

          <div
            style={{
              flex: 1,
              backgroundColor: "#f7f4fc",
              display: "flex",
              flexDirection: "column",
              padding: "1rem",
              gap: "1rem",
              overflowY: "auto",
            }}
          >
            <div style={{ fontWeight: "bold", fontSize: "1.1rem", color: "#4b2a6a", textAlign: "center" }}>

              סרטונים נוספים בקורס            </div>


            {thumbnails.map((thumb, index) => {
              const isCurrent = index === currentIndex;
              return (
                <img
                  key={index}
                  src={thumb}
                  alt={`סרטון ${index + 1}`}
                  onClick={() => goToIndex(index)}
                  style={{
                    width: "100%",

                    aspectRatio: "16 / 9", // יחס קלאסי לווידאו

                    objectFit: "cover",
                    border: isCurrent ? "3px solid #6d3c98" : "1px solid #ccc",
                    cursor: "pointer",
                    borderRadius: "6px",
                    opacity: isCurrent ? 1 : 0.7,
                    transition: "0.2s",
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* צד שמאל – תוכן הקורס */}
        <div style={{ flex: 1, padding: "2rem" }}>
          <h2 style={{ fontSize: "2rem", marginBottom: "1rem", color: "#333" }}>
            {course.title}
          </h2>

          <p style={{
            fontSize: "1.1rem",
            color: "#444",
            lineHeight: "1.6",
            marginBottom: "1.5rem",
            width: "90%",
          }}>
            {course.description}
          </p>


          <div style={{ width: "80%", height: "auto", marginLeft: "20vw", margin: "auto", overflow: "hidden", borderRadius: "12px", marginRight: 0 }}>
            {/* נגן הווידאו */}
            <div
              style={{
                maxWidth: "900px",
                // margin: "2rem auto",
                borderRadius: "20px",
                overflow: "hidden",
                // boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
                border: "4px solid #442063",
                backgroundColor: "#000", // רקע כהה סביב הווידאו
                transition: "transform 0.3s ease-in-out",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = "scale(1)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = "scale(1)";
              }}
            >
              <ReactPlayer
                key={videos![currentIndex].id}
                url={videos![currentIndex].video_url}
                controls
                width="100%"
                height="65vh"
              />
            </div>

          </div>

          <div
            style={{
              marginTop: "1rem",
              display: "flex",
              justifyContent: "center",
              gap: "1rem",

              marginLeft: "28vw",

            }}
          >
            <button
              onClick={goToPrevious}
              disabled={currentIndex === 0}
              style={{
                backgroundColor: "#6d3c98",
                color: "white",
                opacity: currentIndex === 0 ? 0.5 : 1,
                cursor: currentIndex === 0 ? "not-allowed" : "pointer",
              }}
            >
              הקודם
            </button>
            <span>
              סרטון {currentIndex + 1} מתוך {videos!.length}
            </span>
            <button
              onClick={goToNext}
              disabled={currentIndex === videos!.length - 1}
              style={{
                backgroundColor: "#6d3c98",
                color: "white",
                opacity: currentIndex === videos!.length - 1 ? 0.5 : 1,
                cursor: currentIndex === videos!.length - 1 ? "not-allowed" : "pointer",
              }}
            >
              הבא
            </button>
          </div>

          {/* כפתור ותגובות – כמו בקוד שלך */}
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
        </div>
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
            direction: "rtl",
          }}
        >
          {/* תגובות עם גלילה בצד ימין */}
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              marginBottom: "1rem",
              display: "flex",
              flexDirection: "column-reverse",

              direction: "rtl",


            }}
          >
            {CommentsByCourse?.slice().reverse().map((comment) => {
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

                        top: "-24px",
                        left: "2",

                        cursor: "pointer",
                        zIndex: 10,
                        borderRadius: "50%",
                        padding: 4,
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

                      wordBreak: "break-word",
                      whiteSpace: "normal",
                      overflowWrap: "break-word"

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