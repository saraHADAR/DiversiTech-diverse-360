import React, { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import { Box, Avatar, IconButton, Typography, useTheme } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { ProjectItem, LogoItem } from "../homeTypes";
import { useNavigate } from "react-router-dom";
import { useGetAllLogoCarouselQuery } from "../logoCarouselApi";
import Fade from '@mui/material/Fade';

interface ProjectCarouselProps {
  onLogoClick: (projectId: string) => void;
  onSelectLogoCarousel: () => void;
  userAcademicCycleId: string;
}

    const responsive = {
    desktop: { breakpoint: { max: 3000, min: 1024 }, items: 6 },
    tablet: { breakpoint: { max: 1024, min: 600 }, items: 4 },
    mobile: { breakpoint: { max: 600, min: 0 }, items: 3 },
    };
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

const LogoCarousel: React.FC<ProjectCarouselProps> = ({ onLogoClick }) => {
  const navigate = useNavigate();
  const theme = useTheme();
  const { data: logoItems = [], isLoading, error } = useGetAllLogoCarouselQuery();
  const [index, setIndex] = useState(0);
  const [waveTime, setWaveTime] = useState(0);

  // Wave animation timer
  useEffect(() => {
    const interval = setInterval(() => {
      setWaveTime((prev) => prev + 0.007); // Even slower wave
    }, 16); // ~60fps
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (logoItems.length === 0) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % logoItems.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [logoItems]);

  if (isLoading) return <Typography align="center">טוען קרוסלת לוגואים...</Typography>;
  if (error || logoItems.length === 0)
    return <Typography align="center" color="error">שגיאה בטעינת הקרוסלה</Typography>;

  return (
    <Fade in timeout={700}>
      <Box
      sx={{
        maxWidth: 1100,
        margin: "auto",
        position: "relative",
        py: 8,
        minHeight: 180,
        overflowX: "hidden",
        overflowY: "hidden",
        backgroundColor: "transparent",
      }}
    >
      <Marquee
        direction="right"
        speed={30}
        gradient={true}
        gradientWidth={80}
        pauseOnHover={true}
        style={{ width: "100%" }}
      >
        {logoItems.map((logo: LogoItem, i: number) => {
          // Wave effect: each logo gets a different phase
          const amplitude = 7; // much gentler wave
          const frequency = 0.6; // wave density
          const y = Math.sin(waveTime + i * frequency) * amplitude;
          const scale = 1 + 0.07 * Math.sin(waveTime + i * frequency);
          return (
            <Box
              key={logo.id}
              onClick={() => onLogoClick(logo.id)}
              sx={{
                cursor: "pointer",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                px: 2,
                py: 2,
                transition: "transform 0.8s cubic-bezier(.4,2,.6,1), filter 0.3s",
                transform: `translateY(${y}px) scale(${scale})`,
                willChange: "transform, filter",
              }}
            >
              <Avatar
                src={logo.imageURL}
                alt={logo.name}
                sx={{
                  width: 110,
                  height: 110,
                  transition: "transform 0.8s cubic-bezier(.4,2,.6,1), filter 0.3s",
                  backgroundColor: "#fff",
                  willChange: "transform, filter",
                  "&:hover": {
                    transform: "scale(1.18)",
                    filter: "brightness(1.13)",
                  },
                }}
              />
            </Box>
          );
        })}
      </Marquee>
    </Box>
    </Fade>
  );
};

export default LogoCarousel;
