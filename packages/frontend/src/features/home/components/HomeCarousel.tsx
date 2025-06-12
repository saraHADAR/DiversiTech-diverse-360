import React from "react";
import { Card, CardContent, Typography, CardMedia } from "@mui/material";
import Carousel from "react-material-ui-carousel";
import { InfoItem } from "../homeTypes";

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
  },
];

const HomeCarousel: React.FC = () => {
  return (
    <Carousel>
      {infoItems.map((item, idx) => (
        <Card key={idx}>
          <CardMedia component="img" height="140" image={item.image} />
          <CardContent>
            <Typography variant="h6">{item.title}</Typography>
          </CardContent>
        </Card>
      ))}
    </Carousel>
  );
};

export default HomeCarousel;
