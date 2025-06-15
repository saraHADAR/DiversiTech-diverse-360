import React, { useState, useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Stack,
  Fade
} from "@mui/material";
import { InfoItem } from "../homeTypes";
import { useNavigate } from "react-router-dom";

const infoItems: InfoItem[] = [
  {
    title: "טיפ חשוב לראיונות עבודה",
    image: "/images/tip1.jpg",
    link: "/tips"
  },
  {
    title: "חדשות טכנולוגיות",
    image: "/images/news.jpg",
    link: "/news"
  }
];

const HomeCarousel: React.FC = () => {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % infoItems.length);
    }, 4000); // כל 4 שניות מחליף
    return () => clearInterval(interval);
  }, []);

  const currentItem = infoItems[index];

  return (
    <Fade in timeout={500}>
      <Card sx={{ maxWidth: 600, margin: "auto" }}>
        <CardMedia component="img" height="200" image={currentItem.image} />
        <CardContent>
          <Typography variant="h6">{currentItem.title}</Typography>
        </CardContent>
        <Stack direction="row" justifyContent="flex-end" px={2} pb={2}>
          <Button size="small" onClick={() => navigate(currentItem.link)}>
            קראי עוד
          </Button>
        </Stack>
      </Card>
    </Fade>
  );
};

export default HomeCarousel;
