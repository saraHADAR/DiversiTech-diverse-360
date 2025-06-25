
import React from 'react'
import CreateJobModal from './jobsAdmin/CreateJobModal'
import CoursesAdmin from './components/AdminCourses/CoursesAdmin'

import { NavLink, Outlet } from 'react-router-dom';


const AdminPage = () => {
  return (
    <div>

      <nav style={{ marginBottom: 20 }}>
        <NavLink
          to="jobs"
          style={({ isActive }) => ({
            fontWeight: isActive ? 'bold' : 'normal',
            marginLeft: 15, color:'black'
          })}
        >
          משרות
        </NavLink>
      
        <NavLink
          to="courses"
          style={({ isActive }) => ({
            fontWeight: isActive ? 'bold' : 'normal',color:'black'
            
          })}
        >
          קורסים
        </NavLink>
        <NavLink
          to="carousels"
          style={({ isActive }) => ({
            fontWeight: isActive ? 'bold' : 'normal',
            
          })}
        >
          קרוסלות
        </NavLink>

         <NavLink
          to="projects"
        >
          פרויקטים
        </NavLink>
      </nav>


      <Outlet /> {/* כאן יוצגו הרכיבים של jobs/courses */}
    </div>
  );
};

export default AdminPage;
