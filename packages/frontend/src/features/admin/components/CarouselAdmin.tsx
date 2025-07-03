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
<<<<<<< HEAD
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
=======
          onClick={() => {setActive('info')}}
          className={active === 'info' ? 'active' : ''}
          sx={{
            ...styles.navItems,
            ...styles.button,
            // backgroundColor: '#fff !important',
            // color: '#442063 !important',
            // border: '1px solid #442063',
            // boxShadow: 'none',
            // '&.MuiButton-contained': {
            //   backgroundColor: '#fff !important',
            //   color: '#442063 !important',
            //   border: '1px solid #442063',
            //   boxShadow: 'none',
            // },
            // '&.MuiButton-outlined': {
            //   backgroundColor: '#fff !important',
            //   color: '#442063 !important',
            //   border: '1px solid #442063',
            //   boxShadow: 'none',
            // },
            // '&:hover': {
            //   backgroundColor: '#f5f5f5 !important',
            //   color: '#442063 !important',
            //   border: '1px solid #442063',
            //   boxShadow: 'none',
            // },
>>>>>>> fa42f78b17700839e934187a2277b8b805c670b0
          }}
        >
          קרוסלת מידע
        </Button>
        <Button
          variant={active === 'projects' ? 'contained' : 'outlined'}
          onClick={() => setActive('projects')}
<<<<<<< HEAD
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
=======
          className={active === 'projects' ? 'active' : ''}
          sx={{
            ...styles.navItems,
            ...styles.button,
>>>>>>> fa42f78b17700839e934187a2277b8b805c670b0
          }}
        >
          קרוסלת פרויקטים
        </Button>
        <Button
          variant={active === 'logos' ? 'contained' : 'outlined'}
          onClick={() => setActive('logos')}
<<<<<<< HEAD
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
=======
          className={active === 'logos' ? 'active' : ''}
          sx={{
            ...styles.navItems,
            ...styles.button,
            // backgroundColor: '#fff !important',
            // color: '#442063 !important',
            // border: '1px solid #442063',
            // boxShadow: 'none',
            // '&.MuiButton-contained': {
            //   backgroundColor: '#fff !important',
            //   color: '#442063 !important',
            //   border: '1px solid #442063',
            //   boxShadow: 'none',
            // },
            // '&.MuiButton-outlined': {
            //   backgroundColor: '#fff !important',
            //   color: '#442063 !important',
            //   border: '1px solid #442063',
            //   boxShadow: 'none',
            // },
            // '&:hover': {
            //   backgroundColor: '#f5f5f5 !important',
            //   color: '#442063 !important',
            //   border: '1px solid #442063',
            //   boxShadow: 'none',
            // },
>>>>>>> fa42f78b17700839e934187a2277b8b805c670b0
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
