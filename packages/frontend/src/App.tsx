import { BrowserRouter as Router, Routes, Route, NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from './app/store';
import { logout } from './features/auth/authSlice';
import EmailIcon from '@mui/icons-material/Email';
import './App.css';
import SignUpPage from './features/auth/SignUpPage';
import LogInPage from './features/auth/LoginPage';
import CoursesPage from './features/courses/CoursesPage';
import ForumDetailsPage from './features/forum/components/ForumDetailsPage';
import ForumPage from './features/forum/components/forumPage';
import HomePage from './features/home/HomePage';
import JobPage from './features/jobs/JobPage';
import CreateForumPage from './features/forum/components/forumPage';
import AdminPage from './features/admin/AdminPage';
import JobsAdminPage from './features/admin/jobsAdmin/JobsAdminPage';
import VideoReveal from './features/courses/components/fileActions';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CoursesAdmin from './features/admin/components/AdminCourses/CoursesAdmin';
import CarouselAdmin from './features/admin/components/CarouselAdmin';
import ProjectPage from './features/home/components/ProjectPage';
import AboutPage from './features/about/AboutPage';
import { ThemeProvider } from '@mui/material/styles';
import theme from './globalComponents/ui/muiTheme'; 
import JobWebsite from 'features/jobs/components/JobWebsite';

// סגנונות ניווט מעוצבים כמו AdminPage
const navStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'center',
  gap: '20px',
  // padding: '10px',
  // backgroundColor: '#18181b',
};

const getLinkStyle = (isActive: boolean): React.CSSProperties => ({
  color: isActive ? '#ff4e8e' : 'white',
  WebkitTextFillColor: isActive ? '#ff4e8e' : 'white',
  textDecoration: 'none',
  fontWeight: isActive ? 'bold' : 'normal',
  fontSize: '1.4rem',
  transition: 'color 0.2s ease-in-out',
});

function App() {
  const navigate = useNavigate();
  const { isLoggedIn , user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <ThemeProvider theme={theme}>
      <div className="App">
        <header className="App-header">
         <nav style={navStyle}>
  {isLoggedIn ? (
    <>
      <NavLink to="/" style={({ isActive }) => getLinkStyle(isActive)}>דף הבית</NavLink>
      <NavLink to="/about" style={({ isActive }) => getLinkStyle(isActive)}>עלינו</NavLink>
      <NavLink to="/ForumPage" style={({ isActive }) => getLinkStyle(isActive)}>פורום</NavLink>
      <NavLink to="/courses" style={({ isActive }) => getLinkStyle(isActive)}>מערכת קורסים</NavLink>
      <NavLink to="/jobs" style={({ isActive }) => getLinkStyle(isActive)}>משרות</NavLink>
      {user?.role === 'manager' && (
        <NavLink to="/admin" style={({ isActive }) => getLinkStyle(isActive)}>ניהול מערכת</NavLink>
      )}
      <NavLink
        to="/"
        onClick={(e) => {
          e.preventDefault(); // כדי למנוע מעבר מיידי
          handleLogout();     // התנתקות ואז ניווט
        }}
        style={({ isActive }) => getLinkStyle(false)} // תמיד false – שלא יקבל עיצוב 'active'
        onMouseOver={(e) => {
          e.currentTarget.style.color = '#ff4e8e'; // הוספת צבע ורוד בהובר
          (e.currentTarget.style as any).WebkitTextFillColor = '#ff4e8e'; // הוספת צבע גם לטקסט
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.color = ''; // החזרת הצבע לברירת המחדל
          (e.currentTarget.style as any).WebkitTextFillColor = ''; // החזרת הצבע לטקסט לברירת המחדל
        }}
      >
        התנתקות
      </NavLink>
    </>
  ) : (
    <>
      <NavLink to="/login" style={({ isActive }) => getLinkStyle(isActive)}>התחבר</NavLink>
      <NavLink to="/" style={({ isActive }) => getLinkStyle(isActive)}>דף הבית</NavLink>
      <NavLink to="/about" style={({ isActive }) => getLinkStyle(isActive)}>עלינו</NavLink>
    </>
  )}
</nav>

        </header>

        <main style={{ width: '100vw', minHeight: '80vh', padding: 0, margin: 0 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/login" element={<LogInPage />} />
            <Route path="/ForumPage" element={<CreateForumPage />} />
            <Route path="/forums/:id" element={<ForumDetailsPage />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/courses/:title" element={<VideoReveal />} />
            <Route path="/jobs" element={<JobPage />} />
            <Route path="/projects/:id" element={<ProjectPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/JobWebsite/:id" element={<JobWebsite />} />

            {user?.role === "manager" && (
              <Route path="/admin" element={<AdminPage />}>
                <Route index element={<div></div>} />
                <Route path="jobs" element={<JobsAdminPage />} />
                <Route path="courses" element={<CoursesAdmin />} />
                <Route path="carousels" element={<CarouselAdmin />} />
              </Route>
            )}
          </Routes>
        </main>

        <footer>
          <EmailIcon style={{ verticalAlign: 'middle' }} /> avigail@diversitech.org.il | DiversiTech אביגיל מיכלסון - מנכ"לית
        </footer>
      </div>
      <ToastContainer />
    </ThemeProvider>
  );
}

export default App;
