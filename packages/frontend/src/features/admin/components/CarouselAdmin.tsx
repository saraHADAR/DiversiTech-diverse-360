// import React, { useState } from 'react';
// import { Button, Box } from '@mui/material';
// import InfoCarouselAdminTable from './carouselAdmin/infoCarouselAdmin/InfoCarouselAdminTable';
// import ProjectCarouselAdminTable from './carouselAdmin/projectCarouselAdmin/ProjectCarouselAdminTable';
// import LogoCarouselAdminTable from './carouselAdmin/logoCarouselAdmin/LogoCarouselAdminTable';

// const CarouselAdmin = () => {
//   const [active, setActive] = useState<'info' | 'projects' | null>(null);

//   return (
//     <Box p={3}>
//       <Box display="flex" gap={2} mb={3}>
//         <Button
//           variant={active === 'info' ? 'contained' : 'outlined'}
//           onClick={() => setActive('info')}
//         >
//           קרוסלת מידע
//         </Button>
//         <Button
//           variant={active === 'projects' ? 'contained' : 'outlined'}
//           onClick={() => setActive('projects')}
//         >
//           קרוסלת פרויקטים
//         </Button>
//         <Button
//           variant={active === 'projects' ? 'contained' : 'outlined'}
//           onClick={() => setActive('projects')}
//         >
//           קרוסלת לוגוים
//         </Button>
//       </Box>

//       {active === 'info' && <InfoCarouselAdminTable />}
//       {active === 'projects' && <ProjectCarouselAdminTable />}
//       {active === 'logos' && <LogoCarouselAdminTable />}

//     </Box>
//   );
// };

// export default CarouselAdmin;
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
          sx={styles.navItems}
        >
          קרוסלת מידע
        </Button>
        <Button
          variant={active === 'projects' ? 'contained' : 'outlined'}
          onClick={() => setActive('projects')}
          sx={styles.navItems}
        >
          קרוסלת פרויקטים
        </Button>
        <Button
          variant={active === 'logos' ? 'contained' : 'outlined'}
          onClick={() => setActive('logos')}
          sx={styles.navItems}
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
