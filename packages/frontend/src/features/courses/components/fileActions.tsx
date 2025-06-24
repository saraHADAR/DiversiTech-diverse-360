import { useLocation } from "react-router-dom";
import { Course } from "../../../types/coursesTypes";
import ReactPlayer from 'react-player';
import { useState } from "react";
const VideoReveal = () => {
  const location = useLocation();
  const course = location.state?.course as Course;
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const videos = [
    { id: '1', video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
    { id: '2', video_url: 'https://www.youtube.com/watch?v=ysz5S6PUM-U' },
     { id: '3', video_url: 'https://www.youtube.com/watch?v=ysz5S6PUM-U' },
  ];

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => Math.max(prevIndex - 1, 0));
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => Math.min(prevIndex + 1, videos.length - 1));
  };


  return (
    <div
      style={{
        padding: "2rem",
        fontFamily: "sans-serif",
        textAlign: "center",
      }}
    >
      <h2>{course.title}</h2>
      <div style={{ textAlign: 'center' }}>
        <ReactPlayer
          url={videos[currentIndex].video_url}
          controls
          width="100%"
          height="500px"
        />

        <div style={{ marginTop: '10px' }}>
          <button onClick={goToPrevious} disabled={currentIndex === 0}>
            הקודם
          </button>
          <span style={{ margin: '0 10px' }}>
            סרטון {currentIndex + 1} מתוך {videos.length}
          </span>
          <button onClick={goToNext} disabled={currentIndex === videos.length - 1}>
            הבא
          </button>
        </div>
      </div>
      <p>{course.description}</p>
    </div>
  );
};

export default VideoReveal;
