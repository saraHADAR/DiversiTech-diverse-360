import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useGetAllInfoCarouselQuery } from "../infoCarouselApi";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
} from "@mui/material";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

interface HomeCarouselProps {
  onSelectinfoCarousel: (info: any) => void; // החליפי את `any` ב־`InfoItem` אם קיים
  userAcademicCycleId: string;
}

const HomeCarousel: React.FC<HomeCarouselProps> = ({
  onSelectinfoCarousel,
  userAcademicCycleId,
}) => {

  const { data: infoItems = [], isLoading, error } = useGetAllInfoCarouselQuery();
  const navigate = useNavigate();

  const [SwiperComponents, setSwiperComponents] = useState<any>(null);

  useEffect(() => {
    (async () => {
      const SwiperReact = await import("swiper/react");
      const SwiperModules = await import("swiper/modules");

      setSwiperComponents({
        Swiper: SwiperReact.Swiper,
        SwiperSlide: SwiperReact.SwiperSlide,
        Navigation: SwiperModules.Navigation,
        Pagination: SwiperModules.Pagination,
        Autoplay: SwiperModules.Autoplay,
        EffectFade: SwiperModules.EffectFade,
      });
    })();
  }, []);

  if (!SwiperComponents) return <p>טוען קרוסלה...</p>;
  if (isLoading) return <p>טוען נתונים...</p>;
  if (error || infoItems.length === 0) return <p>שגיאה בטעינת תוכן</p>;

  const { Swiper, SwiperSlide, Navigation, Pagination, Autoplay, EffectFade } = SwiperComponents;

  return (
    <Box sx={{ maxWidth: 600, margin: "auto" }}>
      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        spaceBetween={30}
        slidesPerView={1}
        effect="fade"
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
      >
        {infoItems.map((item) => (
          <SwiperSlide key={item._id}>
            <Card>
              <CardMedia
                component="img"
                height="220"
                image={item.imageURL}
                alt={item.title}
              />
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {item.title}
                </Typography>
                <Box display="flex" justifyContent="flex-end">
                  <Button onClick={() => navigate(`/images/${item.imageURL}`)}>
                    קראי עוד
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
};

export default HomeCarousel;
