import React from "react";
import { Card, CardContent, Typography, CardMedia } from "@mui/material";
import Carousel from "react-material-ui-carousel";
import { ProjectItem } from "../homeTypes";

const projectItems: ProjectItem[] = [
  {
    title: "מערכת ניהול תלמידות",
    image: "/images/project1.png",
    link: "/projects/1"
  },
  {
    title: "אפליקציית ניהול משימות",
    image: "/images/project2.png",
    link: "/projects/2"
  },
];

const ProjectList: React.FC = () => {
  return (
    <Carousel>
      {projectItems.map((project, idx) => (
        <Card key={idx}>
          <CardMedia component="img" height="140" image={project.image} />
          <CardContent>
            <Typography variant="h6">{project.title}</Typography>
          </CardContent>
        </Card>
      ))}
    </Carousel>
  );
};

export default ProjectList;
