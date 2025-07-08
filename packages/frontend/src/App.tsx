import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from './app/store';
import { logout } from './features/auth/authSlice';
import { Settings } from "lucide-react";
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
import JobWebsite from 'features/jobs/components/JobWebsite';
import { ToastContainer } from 'react-toastify';
import Modal from './globalComponents/ui/Modal';

// import SavedJobsProvider from './features/jobs/components/SavedJobsProvider';      
import { SavedJobsProvider } from 'features/jobs/components/addJobFicher/SavedJobsContext';
import ProfileMenu from 'features/auth/ProfileMenu';
import ProfilePage from './features/users/components/ProfilePage';
import Avatar from '@mui/material/Avatar';

import UsersList from 'features/userss/UsersList';
import ForumMessageSocket from 'features/forumMessage/forumMessageSocket';
import SettingPage from 'features/admin/setting/SettingPage';

import UsersList from 'features/users/components/UsersList';


function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isLoggedIn, user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();

  const isLoginModal = location.pathname === '/login';
  const isSignupModal = location.pathname === '/signup';

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const userId = user?.id || "guest_user";

  return (
    <>

      <nav className={
        ['/courses', '/jobs', '/ForumPage', '/'].includes(location.pathname)
          ? 'main-nav transparent'
          : 'main-nav'
      }>
        <Link to="/" style={{ position: 'absolute', left: 20, top: 3, zIndex: 1000 }}>
          <img src="/logo.png" alt="Logo" style={{ height: 50 }} />
        </Link>

      <nav className={location.pathname === '/courses' ? 'main-nav transparent' : 'main-nav'}>

        <ProfileMenu />
        {isLoggedIn ? (
          <>
            <Link to="/">דף הבית</Link>
            <span>|</span>
            <Link to="/about">אודות</Link>
            <span>|</span>
            <Link to="/ForumPage">פורומים</Link>
            <span>|</span>
            <Link to="/courses">קורסים</Link>
            <span>|</span>
            <Link to="/jobs">משרות</Link>
            {user?.role === 'manager' && (
              <>
                <span>|</span>
                <Link to="/admin">ניהול</Link>
                <span>|</span>
                <Link to="/setting"><Settings className="relative top-1" style={{ marginTop: "1vh" }} /></Link>
              </>
            )}
            <button onClick={handleLogout}>התנתק</button>
          </>
        ) : (
          <>
            <Link to="/login">התחברות</Link>
            <span>|</span>
            <Link to="/">דף הבית</Link>
            <span>|</span>
            <Link to="/about">אודות</Link>
          </>
        )}
      </nav>


      <main style={{ width: '100vw', minHeight: '80vh', padding: 0, margin: 0 }}>
        <ForumSocket />
        <ForumMessageSocket />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/signup" element={null} />
          <Route path="/login" element={null} />
          <Route path="/ForumPage" element={<CreateForumPage />} />
          <Route path="/forums/:id" element={<ForumDetailsPage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/:title" element={<VideoReveal />} />
          <Route path="/jobs" element={<SavedJobsProvider userId={userId}> <JobPage /> </SavedJobsProvider>} />
          <Route path="/projects/:id" element={<ProjectPage />} />
          <Route path="/about" element={<AboutPage />} />

          <main style={{ width: '100vw', minHeight: '80vh', padding: 0, margin: 0 }}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/signup" element={null} />
              <Route path="/login" element={null} />
              <Route path="/ForumPage" element={<CreateForumPage />} />
              <Route path="/forums/:id" element={<ForumDetailsPage />} />
              <Route path="/courses" element={<CoursesPage />} />
              <Route path="/courses/:title" element={<VideoReveal />} />
              <Route path="/jobs" element={<SavedJobsProvider userId={userId}> <JobPage /> </SavedJobsProvider>} />
              <Route path="/projects/:id" element={<ProjectPage />} />
              <Route path="/about" element={<AboutPage />} />
              {/* <Route path="/profile" element={<ProfilePage />} /> */}
              {user?.role === "manager" && (
                <Route path="/admin" element={<AdminPage />}>
                  <Route index element={<div></div>} />
                  <Route path="jobs" element={<JobsAdminPage />} />
                  <Route path="courses" element={<CoursesAdmin />} />
                  <Route path="carousels" element={<CarouselAdmin />} />
                  <Route path="projectsAdmin" element={<ProjectsAdmin />} />
                  <Route path="users" element={<UsersList />} />


          {/* <Route path="/profile" element={<ProfilePage />} /> */}
          {user?.role === "manager" && (
            <>
              <Route path="/setting" element={<SettingPage />} />
              <Route path="/admin" element={<AdminPage />}>
                <Route index element={<div></div>} />
                <Route path="jobs" element={<JobsAdminPage />} />
                <Route path="courses" element={<CoursesAdmin />} />
                <Route path="carousels" element={<CarouselAdmin />} />
                <Route path="projectsAdmin" element={<ProjectsAdmin />} />
                <Route path="users" element={<UsersList />} />
              </Route>
            </>
          )}
        </Routes>
      </main>
      <Modal title="" isOpen={isLoginModal} onClose={() => navigate('/')}> <LogInPage /> </Modal>
      <Modal title="" isOpen={isSignupModal} onClose={() => navigate('/')}> <SignUpPage /> </Modal>
      <footer>
        <EmailIcon style={{ verticalAlign: 'middle' }} /> avigail@diversitech.org.il | DiversiTech אביגיל מיכלסון - מנכ"לית
      </footer>
      <ToastContainer />
    </>

  );
}

export default App;
