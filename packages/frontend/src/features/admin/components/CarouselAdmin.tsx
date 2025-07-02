import React, { useState } from 'react';
import { Button, Box } from '@mui/material';
import InfoCarouselAdminTable from './carouselAdmin/infoCarouselAdmin/InfoCarouselAdminTable';
import ProjectCarouselAdminTable from './carouselAdmin/projectCarouselAdmin/ProjectCarouselAdminTable';
import LogoCarouselAdminTable from './carouselAdmin/logoCarouselAdmin/LogoCarouselAdminTable';
import {styles} from '../../../styles/carousel/admin/carouselAdmin.style'

const CarouselAdmin = () => {
  const [active, setActive] = useState<'info' | 'projects' | 'logos' | null>(null);

  return (
    <Box sx={styles.navContainer}>
      <Box sx={styles.mainContainer}>
        <Button
          variant={active === 'info' ? 'contained' : 'outlined'}
          onClick={() => setActive('info')}
          sx={{
            ...styles.navItems,
            ...styles.button,
            backgroundColor: '#fff !important',
            color: '#442063 !important',
            border: '1px solid #442063',
            boxShadow: 'none',
            '&.MuiButton-contained': {
              backgroundColor: '#fff !important',
              color: '#442063 !important',
              border: '1px solid #442063',
              boxShadow: 'none',
            },
            '&.MuiButton-outlined': {
              backgroundColor: '#fff !important',
              color: '#442063 !important',
              border: '1px solid #442063',
              boxShadow: 'none',
            },
            '&:hover': {
              backgroundColor: '#f5f5f5 !important',
              color: '#442063 !important',
              border: '1px solid #442063',
              boxShadow: 'none',
            },
          }}
        >
          קרוסלת מידע
        </Button>
        <Button
          variant={active === 'projects' ? 'contained' : 'outlined'}
          onClick={() => setActive('projects')}
          sx={{
            ...styles.navItems,
            ...styles.button,
            backgroundColor: '#fff !important',
            color: '#442063 !important',
            border: '1px solid #442063',
            boxShadow: 'none',
            '&.MuiButton-contained': {
              backgroundColor: '#fff !important',
              color: '#442063 !important',
              border: '1px solid #442063',
              boxShadow: 'none',
            },
            '&.MuiButton-outlined': {
              backgroundColor: '#fff !important',
              color: '#442063 !important',
              border: '1px solid #442063',
              boxShadow: 'none',
            },
            '&:hover': {
              backgroundColor: '#f5f5f5 !important',
              color: '#442063 !important',
              border: '1px solid #442063',
              boxShadow: 'none',
            },
          }}
        >
          קרוסלת פרויקטים
        </Button>
        <Button
          variant={active === 'logos' ? 'contained' : 'outlined'}
          onClick={() => setActive('logos')}
          sx={{
            ...styles.navItems,
            ...styles.button,
            backgroundColor: '#fff !important',
            color: '#442063 !important',
            border: '1px solid #442063',
            boxShadow: 'none',
            '&.MuiButton-contained': {
              backgroundColor: '#fff !important',
              color: '#442063 !important',
              border: '1px solid #442063',
              boxShadow: 'none',
            },
            '&.MuiButton-outlined': {
              backgroundColor: '#fff !important',
              color: '#442063 !important',
              border: '1px solid #442063',
              boxShadow: 'none',
            },
            '&:hover': {
              backgroundColor: '#f5f5f5 !important',
              color: '#442063 !important',
              border: '1px solid #442063',
              boxShadow: 'none',
            },
          }}
        >
          קרוסלת לוגואים
        </Button>
      </Box>

      {active === 'info' && <InfoCarouselAdminTable />}
      {active === 'projects' && <ProjectCarouselAdminTable />}
      {active === 'logos' && <LogoCarouselAdminTable />}
    </Box>
  );
};

export default CarouselAdmin;
