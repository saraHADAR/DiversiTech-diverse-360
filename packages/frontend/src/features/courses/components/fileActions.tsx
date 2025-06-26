import { useLocation, useNavigate } from "react-router-dom";
import { Course } from "../../../types/coursesTypes";
import ReactPlayer from "react-player";
import { useState } from "react";
import { useGetVideosByCourseIdQuery } from "../../admin/videosApiSlice";

const VideoReveal = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const course = location.state?.course as Course;

  const [currentIndex, setCurrentIndex] = useState(0);
  const { data: videos, isLoading, isError } = useGetVideosByCourseIdQuery(course.id);

  if (isLoading) return <div>טוען...</div>;
  if (isError || !videos || videos.length === 0) return <div>לא נמצאו סרטונים.</div>;

  const goToPrevious = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, videos!.length - 1));
  };

  const goToIndex = (index: number) => {
    setCurrentIndex(index);
  };

  return (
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
      {/* כפתור חזרה למעלה בצד ימין */}
      <div
        style={{
          position: "fixed",
          top: "110px",
          right: "20px",
          zIndex: 1000,
        }}
      >
        <button
          onClick={() => navigate(-1)} // או navigate("/courses")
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
            // src={video.}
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
  );
};

export default VideoReveal;

