// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// // import JobsAdminTable from './JobsAdminTable';
// import CreateJobModal from './CreateJobModal';
// import JobsAdminTable from './JobsAdminTable';

// const AdminPage: React.FC = () => {
//   const navigate = useNavigate();
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const handleOpenModal = () => {
//     setIsModalOpen(true);
//   };

//   const handleCloseModal = () => {
//     setIsModalOpen(false);
//   };


//   return (
//     <div>
//       <h1>🔧 ניהול משרות</h1>
//       <ul>
//         {/* <li>
        
//         </li>
//         כפתורים נוספים: ניהול קורסים, פורומים וכו' */}
//       </ul>
//       <JobsAdminTable />
//       <button onClick={handleOpenModal}>הוספת משרה </button>
//       {isModalOpen && <CreateJobModal onClose={handleCloseModal} />}
//     </div>
//   );

// };

// export default AdminPage;


// JobsAdminPage.tsx
import React, { useState } from 'react';
import CreateJobModal from './CreateJobModal';
import JobsAdminTable from './JobsAdminTable';

const JobsAdminPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <div style={{ direction: "rtl", padding: "20px" ,textAlign:"center"}}>
      <h1>🔧 ניהול משרות</h1>
      <button onClick={handleOpenModal} style={{ marginBottom: "20px" }}>
        הוספת משרה
      </button>

      <JobsAdminTable />

      {isModalOpen && <CreateJobModal onClose={handleCloseModal} />}
    </div>
  );
};

export default JobsAdminPage;
