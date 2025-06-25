import React from 'react'
import { NavLink, Outlet } from 'react-router-dom';

const linkBaseStyle = {
  fontWeight: 'normal',
  color: '#18181b',
  textShadow: 'none',
  padding: '0 18px',
  borderRadius: 8,
  background: 'none',
  transition: 'all 0.2s',
  textDecoration: 'none',
  cursor: 'pointer',
};

const AdminPage = () => {
  return (
    <div>
      <nav style={{ marginBottom: 40, display: 'flex', justifyContent: 'center', gap: 30, fontSize: 22 }}>
        <NavLink
          to="jobs"
          style={({ isActive }) => ({
            ...linkBaseStyle,
            fontWeight: isActive ? 'bold' : 'normal',
            color: isActive ? '#ff4e8e' : '#18181b',
            textShadow: isActive ? '0 0 8px #ff4e8e99' : linkBaseStyle.textShadow,
            background: 'none',
            webkitTextFillColor: isActive ? '#ff4e8e' : '#18181b',
          })}
          onMouseOver={e => {
            if (!e.currentTarget.classList.contains('active')) {
              e.currentTarget.style.color = '#ff4e8e';
              (e.currentTarget.style as any).webkitTextFillColor = '#ff4e8e';
              e.currentTarget.style.background = 'none';
              e.currentTarget.style.textDecoration = 'none';
            }
          }}
          onMouseOut={e => {
            if (!e.currentTarget.classList.contains('active')) {
              e.currentTarget.style.color = '#18181b';
              (e.currentTarget.style as any).webkitTextFillColor = '#18181b';
              e.currentTarget.style.background = 'none';
              e.currentTarget.style.textDecoration = 'none';
            }
          }}
        >
          משרות
        </NavLink>
        <NavLink
          to="courses"
          style={({ isActive }) => ({
            ...linkBaseStyle,
            fontWeight: isActive ? 'bold' : 'normal',
            color: isActive ? '#ff4e8e' : '#18181b',
            textShadow: isActive ? '0 0 8px #ff4e8e99' : linkBaseStyle.textShadow,
            background: 'none',
            webkitTextFillColor: isActive ? '#ff4e8e' : '#18181b',
          })}
          onMouseOver={e => {
            if (!e.currentTarget.classList.contains('active')) {
              e.currentTarget.style.color = '#ff4e8e';
              (e.currentTarget.style as any).webkitTextFillColor = '#ff4e8e';
              e.currentTarget.style.background = 'none';
              e.currentTarget.style.textDecoration = 'none';
            }
          }}
          onMouseOut={e => {
            if (!e.currentTarget.classList.contains('active')) {
              e.currentTarget.style.color = '#18181b';
              (e.currentTarget.style as any).webkitTextFillColor = '#18181b';
              e.currentTarget.style.background = 'none';
              e.currentTarget.style.textDecoration = 'none';
            }
          }}
        >
          קורסים
        </NavLink>
        <NavLink
          to="carousels"
          style={({ isActive }) => ({
            ...linkBaseStyle,
            fontWeight: isActive ? 'bold' : 'normal',
            color: isActive ? '#ff4e8e' : '#18181b',
            textShadow: isActive ? '0 0 8px #ff4e8e99' : linkBaseStyle.textShadow,
            background: 'none',
            webkitTextFillColor: isActive ? '#ff4e8e' : '#18181b',
          })}
          onMouseOver={e => {
            if (!e.currentTarget.classList.contains('active')) {
              e.currentTarget.style.color = '#ff4e8e';
              (e.currentTarget.style as any).webkitTextFillColor = '#ff4e8e';
              e.currentTarget.style.background = 'none';
              e.currentTarget.style.textDecoration = 'none';
            }
          }}
          onMouseOut={e => {
            if (!e.currentTarget.classList.contains('active')) {
              e.currentTarget.style.color = '#18181b';
              (e.currentTarget.style as any).webkitTextFillColor = '#18181b';
              e.currentTarget.style.background = 'none';
              e.currentTarget.style.textDecoration = 'none';
            }
          }}
        >
          קרוסלות
        </NavLink>
      </nav>
      <Outlet /> {/* כאן יוצגו הרכיבים של jobs/courses */}
    </div>
  );
};

export default AdminPage;
