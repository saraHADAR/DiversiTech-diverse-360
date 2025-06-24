import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { Box, Avatar, IconButton } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

interface LogoCarouselProps {
  onLogoClick: (projectId: string) => void;
}

const logos = [
  { id: "proj1", src: "/logos/project1.png", alt: "פרויקט 1" },
  { id: "proj2", src: "/logos/project2.png", alt: "פרויקט 2" },
  { id: "proj3", src: "/logos/project3.png", alt: "פרויקט 3" },
  { id: "proj4", src: "/logos/project4.png", alt: "פרויקט 4" },
  { id: "proj5", src: "/logos/project5.png", alt: "פרויקט 5" },
  { id: "proj6", src: "/logos/project6.png", alt: "פרויקט 6" },
];

const responsive = {
  desktop: { breakpoint: { max: 3000, min: 1024 }, items: 6 },
  tablet: { breakpoint: { max: 1024, min: 600 }, items: 4 },
  mobile: { breakpoint: { max: 600, min: 0 }, items: 3 },
};

// חץ שמאלי
const CustomLeftArrow = ({ onClick }: { onClick?: () => void }) => (
  <IconButton
    onClick={onClick}
    sx={{
      position: "absolute",
      left: -20,
      top: "50%",
      transform: "translateY(-50%)",
      color: "black",
      backgroundColor: "transparent",
      "&:hover": { backgroundColor: "transparent" },
      zIndex: 10,
    }}
    aria-label="העבר שמאלה"
  >
    <ChevronLeftIcon fontSize="large" />
  </IconButton>
);

// חץ ימני
const CustomRightArrow = ({ onClick }: { onClick?: () => void }) => (
  <IconButton
    onClick={onClick}
    sx={{
      position: "absolute",
      right: -20,
      top: "50%",
      transform: "translateY(-50%)",
      color: "black",
      backgroundColor: "transparent",
      "&:hover": { backgroundColor: "transparent" },
      zIndex: 10,
    }}
    aria-label="העבר ימינה"
  >
    <ChevronRightIcon fontSize="large" />
  </IconButton>
);

const LogoCarousel: React.FC<LogoCarouselProps> = ({ onLogoClick }) => {
  return (
<Box
  sx={{
    maxWidth: 1100,
    margin: "auto",
    position: "relative",
    py: 6,
    overflowX: "hidden", // חותך רק בצדדים (ימין/שמאל)
    overflowY: "visible", // שומר שההגדלה של העיגולים תצא החוצה למעלה/למטה
  }}
>


      <Carousel
        responsive={responsive}
        infinite
        arrows
        partialVisible
        customLeftArrow={<CustomLeftArrow />}
        customRightArrow={<CustomRightArrow />}
        containerClass="carousel-container"
        itemClass="carousel-item"
      >
        {logos.map((logo) => (
          <Box
            key={logo.id}
            onClick={() => onLogoClick(logo.id)}
            sx={{
              cursor: "pointer",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              px: 0.5,
              py: 0.5,
            }}
          >
            <Avatar
              src={logo.src}
              alt={logo.alt}
              sx={{
                width: 110,
                height: 110,
                border: "2px solid rgb(0, 0, 0)",
                transition: "transform 0.3s, box-shadow 0.3s, border-color 0.3s",
                "&:hover": {
                  transform: "scale(1.07)",
                  boxShadow: "0 0 5px rgba(0,0,0,0.3)",
                  borderColor: "var(--color-primary, black)",
                },
              }}
            />
          </Box>
        ))}
      </Carousel>
    </Box>
  );
};

export default LogoCarousel;
