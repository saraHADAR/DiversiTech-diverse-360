import React from "react";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import ArticleIcon from "@mui/icons-material/Article";
import DescriptionIcon from "@mui/icons-material/Description";
import ArchiveIcon from "@mui/icons-material/Archive";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";

interface FilePreviewMessageProps {
  fileUrl: string;
  fileName: string;
}

const getFileIconComponent = (extension: string) => {

  switch (extension) {
    case "pdf":
      return <PictureAsPdfIcon style={{ fontSize: 48, color: "#d32f2f" }} />;
    case "doc":
    case "docx":
      return <ArticleIcon style={{ fontSize: 48, color: "#2b579a" }} />;
    case "xls":
    case "xlsx":
      return <DescriptionIcon style={{ fontSize: 48, color: "#217346" }} />;
    case "zip":
    case "rar":
      return <ArchiveIcon style={{ fontSize: 48, color: "#757575" }} />;
    default:
      return <InsertDriveFileIcon style={{ fontSize: 48, color: "#4285f4" }} />;
  }
};

export default function FilePreviewMessage({ fileUrl, fileName }: FilePreviewMessageProps) {
  const extension = fileName.split(".").pop()?.toLowerCase() || "";
  const isImage = /\.(jpg|jpeg|png|gif)$/i.test(fileUrl);
  const isVideo = /\.(mp4|webm|ogg)$/i.test(fileUrl);
  const isMedia = isImage || isVideo;
    const googlePreviewUrl = `https://docs.google.com/gview?url=${encodeURIComponent(fileUrl)}&embedded=true`;
const finalUrl = (extension === "doc" || extension === "docx") ? googlePreviewUrl : fileUrl;


  return (
   <a
  href={finalUrl}

      target="_blank"
      rel="noopener noreferrer"
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div
        style={{
          position: "relative",
          width: "200px",
          borderRadius: "8px",
          overflow: "hidden",
          border: "1px solid #ddd",
          background: "#f5f5f5",
          textAlign: "center",
          fontFamily: "Arial",
          marginTop: "0.5rem",
          cursor: "pointer",
        }}
      >
        <div
          style={{
            position: "relative",
            background: isMedia ? "#000" : "#e0e0e0",
            padding: isMedia ? "0" : "2rem 0",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "150px",
          }}
        >
          {isImage && <img src={fileUrl} alt="preview" style={{ width: "100%", objectFit: "cover" }} />}
          {isVideo && (
            <video
              src={fileUrl}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              muted
              playsInline
              controls
            />
          )}
          {!isMedia && getFileIconComponent(extension)}
        </div>

        {!isMedia && (
          <div
            style={{
              padding: "0.5rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.25rem",
              fontSize: "14px",
              direction: "rtl",
              flexWrap: "wrap",
            }}
          >
            {decodeURIComponent(fileName)}
            <span
              style={{
                background: extension === "pdf" ? "#ffdddd" : "#4285f4",
                color: extension === "pdf" ? "#d00" : "white",
                borderRadius: "4px",
                padding: "0 6px",
                fontSize: "12px",
              }}
            >
              {extension.toUpperCase()}
            </span>
          </div>
        )}
      </div>
    </a>
  );
}
