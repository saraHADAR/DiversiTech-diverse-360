import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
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
import ProjectsAdmin from './features/admin/ProjectsAdmin/ProjectsAdmin';
import ProjectsCreateForm from './features/admin/ProjectsAdmin/ProjectsCreateForm';
import CreateForumPage from './features/forum/components/forumPage';
import AdminPage from './features/admin/AdminPage';
import JobsAdminPage from './features/admin/jobsAdmin/JobsAdminPage';
import VideoReveal from './features/courses/components/fileActions';
import CoursesAdmin from './features/admin/components/AdminCourses/CoursesAdmin';
import CarouselAdmin from './features/admin/components/CarouselAdmin';
import ProjectPage from './features/home/components/ProjectPage';
import AboutPage from './features/about/AboutPage';
import { ThemeProvider } from '@mui/material/styles';
import theme from './globalComponents/ui/muiTheme';
import { useNavigate } from 'react-router-dom';
import JobWebsite from 'features/jobs/components/JobWebsite';
import { ToastContainer } from 'react-toastify';
import ProfilePage from './features/users/components/ProfilePage';
import Avatar from '@mui/material/Avatar';

function App() {
  const navigate = useNavigate();

  const { isLoggedIn, user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };
  return (
    <ThemeProvider theme={theme}>
          <nav style={{
            display: 'flex',
            alignItems: 'center',
            position: 'relative',
            padding: '0 24px',
            minHeight: 60
            
          }}>
            {/* Profile Avatar on the right */}
            {isLoggedIn && (
              <Link to="/profile" style={{
                display: 'inline-block',
                verticalAlign: 'middle',
                position: 'absolute',
                right: 24,
                // top: '50%',
                transform: 'translateY(-50%)'
              }}>
                <Avatar sx={{ width: 32, height: 32, bgcolor: '#DE1380', display: 'inline-flex', fontSize: 18 }}>
                  {user?.firstName ? user.firstName[0] : user?.email?.[0] || '?'}
                </Avatar>
              </Link>
            )}
            <div style={{
              margin: '0 auto',
              textAlign: 'center',
              width: 'fit-content'
            }}>
              {isLoggedIn ? (
                <>
                  <Link to="/" style={{ fontSize: '1.3em', fontWeight: 'bold', color: 'white', margin: '0 8px', textDecoration: 'none' }}>דף הבית</Link>
                  | <Link to="/ForumPage" style={{ fontSize: '1.3em', fontWeight: 'bold', color: 'white', margin: '0 8px', textDecoration: 'none' }}>פורומים</Link>
                  | <Link to="/courses" style={{ fontSize: '1.3em', fontWeight: 'bold', color: 'white', margin: '0 8px', textDecoration: 'none' }}>קורסים</Link>
                  | <Link to="/jobs" style={{ fontSize: '1.3em', fontWeight: 'bold', color: 'white', margin: '0 8px', textDecoration: 'none' }}>משרות</Link>
                  {user?.role === 'manager' && (<><span> | </span><Link to="/admin" style={{ fontSize: '1.3em', fontWeight: 'bold', color: 'white', margin: '0 8px', textDecoration: 'none' }}>ניהול</Link></>)}
                  <button
                    onClick={handleLogout}
                    style={{ background: 'none', border: 'none', color: '#DE1380', cursor: 'pointer', textDecoration: 'underline', marginLeft: 8, fontSize: '1.2em', fontWeight: 'bold' }}
                  >
                    התנתק
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" style={{ fontSize: '1.3em', fontWeight: 'bold', color: 'white', margin: '0 8px', textDecoration: 'none' }}>התחברות</Link>
                  | <Link to="/" style={{ fontSize: '1.3em', fontWeight: 'bold', color: 'white', margin: '0 8px', textDecoration: 'none' }}>דף הבית</Link>
                  | <Link to="/about" style={{ fontSize: '1.3em', fontWeight: 'bold', color: 'white', margin: '0 8px', textDecoration: 'none' }}>אודות</Link>
                </>
              )}
            </div>
          </nav>
 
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
            <Route path="/profile" element={<ProfilePage />} />

            {user?.role === "manager" && (
              <Route path="/admin" element={<AdminPage />}>
                <Route index element={<div></div>} />
                <Route path="jobs" element={<JobsAdminPage />} />
                <Route path="courses" element={<CoursesAdmin />} />
                <Route path="carousels" element={<CarouselAdmin />} />
                <Route path="projectsAdmin" element={<ProjectsAdmin />} />

              </Route>
            )}

          </Routes>
        </main>

        <footer>
          <EmailIcon style={{ verticalAlign: 'middle' }} /> avigail@diversitech.org.il | DiversiTech אביגיל מיכלסון - מנכ"לית
        </footer>
      <ToastContainer />
    </ThemeProvider>
  );
}

export default App;
