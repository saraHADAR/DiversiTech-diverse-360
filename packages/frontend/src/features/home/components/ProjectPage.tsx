import React from 'react';
import { useParams } from 'react-router-dom';
import { Box, Typography } from '@mui/material';

const ProjectPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <Box sx={{ padding: 4 }}>
      <Typography variant="h4" gutterBottom>
        פרויקט: {id}
      </Typography>
      <Typography>
        כאן יופיעו פרטים על הפרויקט עם מזהה <strong>{id}</strong>.
      </Typography>
    </Box>
  );
};

export default ProjectPage;
