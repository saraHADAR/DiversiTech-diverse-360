import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Stack,
  Box,
  Fade,
  useTheme,
} from "@mui/material";
import { InfoItem } from "../homeTypes";
import { useNavigate } from "react-router-dom";
import { useGetAllInfoCarouselQuery } from "../infoCarouselApi";

interface DisplayAllInfoCarousel {
  onSelectinfoCarousel: (infoItem: InfoItem) => void;
  userAcademicCycleId: string;
}

const HomeCarousel: React.FC<DisplayAllInfoCarousel> = ({
  onSelectinfoCarousel,
  userAcademicCycleId,
}) => {
  const navigate = useNavigate();
  const theme = useTheme();
  const { data: infoItems = [], isLoading, error } = useGetAllInfoCarouselQuery();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (infoItems.length === 0) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % infoItems.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [infoItems]);

  if (isLoading) return <Typography align="center">טוען קרוסלת מידע...</Typography>;
  if (error || infoItems.length === 0)
    return <Typography align="center" color="error">שגיאה בטעינת קרוסלה</Typography>;

  const currentItem = infoItems[index];
  if (!currentItem) return null;

  const fallbackImage = "/images/placeholder.jpg";

  return (
    <Fade in timeout={700}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          py: 3,
        }}
      >
<Card
  sx={{
    width: "100%",
    maxWidth: 650,
    mx: "auto",
    borderRadius: 5,
    backgroundColor: "#ffffff", // השתמש ב-backgroundColor במקום background
    backdropFilter: "none", // בטל טשטוש
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)", // צל עדין להבלטה
    overflow: "hidden",
    transition: "transform 0.5s ease",
    "&:hover": {
      transform: "scale(1.02)",
    },
  }}
>


          <CardMedia
            component="img"
            height="220" // תמונה גבוהה יותר
            image={currentItem.imageURL || fallbackImage}
            alt={currentItem.title}
            sx={{
              objectFit: "cover",
              filter: "brightness(0.95)",
            }}
          />
     <CardContent sx={{ pt: 2.5, px: 2, pb: 1.5 }}>
  <Typography
    variant="h6"
    fontWeight={600}
    sx={{
      fontFamily: "var(--font-family)",
      fontSize: "1.2rem",
    }}
  >
    {currentItem.title}
  </Typography>

  {currentItem.description && (
    <Typography
      variant="body2"
      color="text.secondary"
      sx={{
        fontFamily: "var(--font-family)",
        fontSize: "0.8rem",
        mt: 0.5,
        lineHeight: 1.3,
        maxHeight: 48,
        overflow: "hidden",
        textOverflow: "ellipsis",
      }}
    >
      {currentItem.description}
    </Typography>
  )}
</CardContent>

          <Stack direction="row" justifyContent="flex-end" px={2} pb={2}>
            <Button
              variant="contained"
              onClick={() => navigate(`/info/${currentItem.id}`)}
              sx={{
                borderRadius: 50,
                textTransform: "none",
                backgroundColor: "black",
                color: "white",
                fontFamily: "var(--font-family)",
                '&:hover': {
                  backgroundColor: "#333",
                },
              }}
            >
              קראי עוד
            </Button>
          </Stack>
        </Card>
      </Box>
    </Fade>
  );
};

export default HomeCarousel;
