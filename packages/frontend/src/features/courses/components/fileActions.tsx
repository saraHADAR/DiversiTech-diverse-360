// import { useLocation } from "react-router-dom";
// import { Course } from "../../../types/coursesTypes";

// const VideoReveal = () => {
//   const location = useLocation();
//   const course = location.state?.course as Course | undefined;

//   const getVideoEmbedElement = (url: string) => {
//     if (!url) return null;
//     try {
//       const parsedUrl = new URL(url);

//       // YouTube
//       if (url.includes("youtube.com/watch") || url.includes("youtu.be")) {
//         let videoId = "";
//         if (url.includes("youtube.com/watch")) {
//           videoId = parsedUrl.searchParams.get("v") || "";
//         } else {
//           videoId = parsedUrl.pathname.split("/").pop() || "";
//         }

//         if (videoId)
//           return (
//             <iframe
//               width="560"
//               height="315"
//               src={`https://www.youtube.com/embed/${videoId}`}
//               title="YouTube video"
//               frameBorder="0"
//               allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//               allowFullScreen
//             ></iframe>
//           );
//       }

//       // Vimeo
//       if (url.includes("vimeo.com")) {
//         const videoId = parsedUrl.pathname.split("/").pop();
//         if (videoId)
//           return (
//             <iframe
//               src={`https://player.vimeo.com/video/${videoId}`}
//               width="70vw"
//               height="450vh"
//               frameBorder="0"
//               allow="autoplay; fullscreen; picture-in-picture"
//               allowFullScreen
//               title="Vimeo video"
//             ></iframe>
//           );
//       }

//       // Direct MP4 or WEBM
//       if (url.endsWith(".mp4") || url.endsWith(".webm")) {
//         return (
//           <video width="70vw"
//               height="450vh"
//                controls>
//             <source src={url} type={`video/${url.endsWith(".mp4") ? "mp4" : "webm"}`} />
//             הדפדפן שלך לא תומך בניגון וידאו.
//           </video>
//         );
//       }

//       return null;
//     } catch {
//       return null;
//     }
//   };

//   if (!course) return <p>🚫 לא התקבל קורס להצגה.</p>;

//   const videoElement = getVideoEmbedElement(course.videoUrl);

//   return (
//     <div
//       style={{
//         padding: "2rem",
//         fontFamily: "sans-serif",
//         textAlign: "center",
//       }}
//     >
//       <h2>{course.title}</h2>
//       <div style={{ marginTop: "1rem", marginBottom: "1rem" }}>
//         {videoElement ? (
//           videoElement
//         ) : (
//           <p>❌ לא ניתן להציג את הסרטון. פורמט לא נתמך.</p>
//         )}
//       </div>
//       <p>{course.description}</p>
//     </div>
//   );
// };

// export default VideoReveal;
export{};