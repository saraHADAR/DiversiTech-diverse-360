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
import { useNavigate, useLocation } from 'react-router-dom';
import JobWebsite from 'features/jobs/components/JobWebsite';
import { ToastContainer } from 'react-toastify';
import Modal from './globalComponents/ui/Modal';
// import SavedJobsProvider from './features/jobs/components/SavedJobsProvider';      
import ProfileMenu from 'features/auth/ProfileMenu';  
import ProfilePage from './features/users/components/ProfilePage';
import Avatar from '@mui/material/Avatar';

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const { isLoggedIn, user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();

  // Detect if we are on /login or /signup
  const isLoginModal = location.pathname === '/login';
  const isSignupModal = location.pathname === '/signup';

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

   const userId = user?.id || "guest_user";
  return (
    <ThemeProvider theme={theme}>
      <div className="App">
        <header className="App-header">
          <nav>
                          <ProfileMenu />

            {isLoggedIn ? (
              <>
                <Link to="/">Home</Link> | <Link to="/ForumPage">Forums</Link> | <Link to="/courses">courses</Link> | <Link to="/jobs">jobs</Link>
                | {user?.role === 'manager' && (<><Link to="/admin">Admin</Link></>)}
                <button
                  onClick={handleLogout}
                  style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', textDecoration: 'underline' }}
                >
                  התנתק
                </button>
              </>
            ) : (
              <>
                <Link to="/login">Log In</Link> | <Link to="/">Home</Link> | <Link to="/about">About</Link>
              </>
            )}

          </nav>
        </header>

        <main style={{ width: '100vw', minHeight: '80vh', padding: 0, margin: 0 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/signup" element={null} />
            <Route path="/login" element={null} />
            <Route path="/ForumPage" element={<CreateForumPage />} />
            <Route path="/forums/:id" element={<ForumDetailsPage />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/courses/:title" element={<VideoReveal />} />
            {/* <Route path="/jobs"  element={ <SavedJobsProvider userId={userId}> <JobPage /> </SavedJobsProvider> }/> */}
            <Route path="/projects/:id" element={<ProjectPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/JobWebsite/:id" element={<JobWebsite />} />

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

        {/* Modal for Login */}
        <Modal
          title=""
          isOpen={isLoginModal}
          onClose={() => navigate('/')}
        >
          <LogInPage />
        </Modal>
        {/* Modal for Signup */}
        <Modal
          title=""
          isOpen={isSignupModal}
          onClose={() => navigate('/')}
        >
          <SignUpPage />
        </Modal>

        <footer>
          <EmailIcon style={{ verticalAlign: 'middle' }} /> avigail@diversitech.org.il | DiversiTech אביגיל מיכלסון - מנכ"לית
        </footer>
      </div>
      <ToastContainer />
    </ThemeProvider>
  );
}

export default App;