import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  Typography,
  CardMedia,
  Button,
  Stack,
  Fade
} from "@mui/material";
import { ProjectItem } from "../homeTypes";
import { useNavigate } from "react-router-dom";

const projectItems: ProjectItem[] = [
  {
    title: "מערכת ניהול תלמידות",
    image: "/images/project1.jpg",
    link: "/projects/1"
  },
  {
    title: "אפליקציית משימות",
    image: "/images/project2.jpg",
    link: "/projects/2"
  }
];

const ProjectList: React.FC = () => {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % projectItems.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const currentProject = projectItems[index];

  return (
    <Fade in timeout={500}>
      <Card sx={{ maxWidth: 600, margin: "auto" }}>
        <CardMedia component="img" height="200" image={currentProject.image} />
        <CardContent>
          <Typography variant="h6">{currentProject.title}</Typography>
        </CardContent>
        <Stack direction="row" justifyContent="flex-end" px={2} pb={2}>
          <Button size="small" onClick={() => navigate(currentProject.link)}>
            לצפייה בפרויקט
          </Button>
        </Stack>
      </Card>
    </Fade>
  );
};

export default ProjectList;
