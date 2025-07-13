import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { navStyle, getLinkStyle } from '../../styles/courses/admin/AdminPage.styles';

const AdminPage = () => {
  // פונקציות לטיפול ב־hover שמעדכנות את הצבעים
  const handleMouseOver = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!e.currentTarget.classList.contains('active')) {
      e.currentTarget.style.color = '#442063';
      (e.currentTarget.style as any).WebkitTextFillColor = '#442063';
      e.currentTarget.style.background = 'none';
      e.currentTarget.style.textDecoration = 'none';
    }
  };

  const handleMouseOut = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!e.currentTarget.classList.contains('active')) {
      e.currentTarget.style.color = '#18181b';
      (e.currentTarget.style as any).WebkitTextFillColor = '#18181b';
      e.currentTarget.style.background = 'none';
      e.currentTarget.style.textDecoration = 'none';
    }
  };

  return (
    <div style={{ marginTop: "80px" }}>
      <nav style={navStyle}>
        <NavLink
          to="jobs"
          style={({ isActive }) => getLinkStyle(isActive)}
          onMouseOver={handleMouseOver}
          onMouseOut={handleMouseOut}
        >
          משרות
        </NavLink>
        <NavLink
          to="courses"
          style={({ isActive }) => getLinkStyle(isActive)}
          onMouseOver={handleMouseOver}
          onMouseOut={handleMouseOut}
        >
          קורסים
        </NavLink>
        <NavLink
          to="carousels"
          style={({ isActive }) => getLinkStyle(isActive)}
          onMouseOver={handleMouseOver}
          onMouseOut={handleMouseOut}
        >
          קרוסלות
        </NavLink>

         <NavLink
          to="projectsAdmin"
          style={({ isActive }) => getLinkStyle(isActive)}
          onMouseOver={handleMouseOver}
          onMouseOut={handleMouseOut}
        >
          פרויקטים
        </NavLink>
        <NavLink
        to="users">
          משתמשים
        </NavLink>
      </nav>
      <Outlet />
    </div>
  );
};

export default AdminPage;
