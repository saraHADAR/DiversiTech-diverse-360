// import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'; 
// import { useSelector, useDispatch } from 'react-redux';
// import { RootState } from './app/store';
// import { logout } from './features/auth/authSlice';
// import EmailIcon from '@mui/icons-material/Email';
// import './App.css';
// import SignUpPage from './features/auth/SignUpPage';
// import LogInPage from './features/auth/LoginPage';
// import CoursesPage from './features/courses/CoursesPage';
// import ForumDetailsPage from './features/forum/components/ForumDetailsPage';
// import ForumPage from './features/forum/components/forumPage';
// import HomePage from './features/home/HomePage';
// import JobPage from './features/jobs/JobPage';
// import ProjectsAdmin from './features/admin/ProjectsAdmin/ProjectsAdmin';
// import ProjectsCreateForm from './features/admin/ProjectsAdmin/ProjectsCreateForm';


// import CreateForumPage from './features/forum/components/forumPage';
// import AdminPage from './features/admin/AdminPage';
// import JobsAdminPage from './features/admin/jobsAdmin/JobsAdminPage';
// import VideoReveal from './features/courses/components/fileActions';
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// import CoursesAdmin from './features/admin/components/AdminCourses/CoursesAdmin';
// import CarouselAdmin from './features/admin/components/CarouselAdmin';
// import ProjectPage from './features/home/components/ProjectPage';
// import AboutPage from './features/about/AboutPage';
// import { ThemeProvider } from '@mui/material/styles';
// import theme from './globalComponents/ui/muiTheme'; 

// function App() {
//   const { isLoggedIn } = useSelector((state: RootState) => state.auth);
//   const dispatch = useDispatch();

//   const handleLogout = () => {
//     dispatch(logout());
//   };

//   return (
//     <ThemeProvider theme={theme}>
//       <Router>
//         <div className="App">
//           <header className="App-header">
//             <nav>
//               {isLoggedIn ? (
//                 <>
//                   <Link to="/">Home</Link> | <Link to="/ForumPage">Forums</Link> | <Link to="/courses">courses</Link> | <Link to="/jobs">jobs</Link> | <Link to="/admin">Admin</Link> |{' '}
//                   <button
//                     onClick={handleLogout}
//                     style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', textDecoration: 'underline' }}
//                   >
//                     התנתק
//                   </button>
//                 </>
//               ) : (
//                 <>
//                   <Link to="/login">Log In</Link> | <Link to="/">Home</Link> | <Link to="/about">About</Link>
//                 </>
//               )}
//             </nav>
//           </header>

// <<<<<<< HEAD

//           <Link to="/">Home</Link> |
//           <Link to="/signup">Sign Up</Link> |
//           <Link to="/login">Log In</Link>| 
//           <Link to="/ForumPage">Forums</Link> |
//           <Link to="/courses">courses</Link> |
//           <Link to="/jobs">jobs</Link> |
//           <Link to="/projects">ניהול פרויקטים</Link>


// =======
//           <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
//             <Routes>
//               <Route path="/" element={<HomePage />} />
//               <Route path="/signup" element={<SignUpPage />} />
//               <Route path="/login" element={<LogInPage />} />
//               <Route path="/ForumPage" element={<CreateForumPage />} />
//               <Route path="/forums/:id" element={<ForumDetailsPage />} />
//               <Route path="/courses" element={<CoursesPage />} />
//               <Route path="/courses/:title" element={<VideoReveal />} />
//               <Route path="/jobs" element={<JobPage />} />
//               <Route path="/projects/:id" element={<ProjectPage />} />
//               <Route path="/about" element={<AboutPage />} />
// >>>>>>> origin/main

//               <Route path="/admin" element={<AdminPage />}>
//                 <Route index element={<div></div>} />
//                 <Route path="jobs" element={<JobsAdminPage />} />
//                 <Route path="courses" element={<CoursesAdmin />} />
//                 <Route path="carousels" element={<CarouselAdmin />} />
//               </Route>
//             </Routes>
//           </main>

// <<<<<<< HEAD
//         <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
//           <Routes>
//             <Route path="/" element={<HomePage />} />
//             <Route path="/signup" element={<SignUpPage />} />
//             <Route path="/login" element={<LoginPage />} />
//             <Route path="/ForumPage" element={<ForumPage />} />
//             <Route path="/courses" element={<CoursesPage />} />
//             <Route path="/jobs" element={<JobPage />} />
//             <Route path="/projectsAdmin" element={<ProjectsAdmin />} />

//             <Route path="/projects" element={<ProjectsAdmin />} />
//             {/* <Route path="/projects/create" element={<ProjectsCreateForm />} /> */}

//           </Routes>
//         </main>
//         <footer>
//           <EmailIcon style={{ verticalAlign: 'middle' }} /> avigail@diversitech.org.il | DiversiTech אביגיל מיכלסון - מנכ"לית
//         </footer>
//       </div>
//     </BrowserRouter>
// =======
//           <footer>
//             <EmailIcon style={{ verticalAlign: 'middle' }} /> avigail@diversitech.org.il | DiversiTech אביגיל מיכלסון - מנכ"לית
//           </footer>
//         </div>
//         <ToastContainer />
//       </Router>
//     </ThemeProvider>
// >>>>>>> origin/main
//   );
// }

// export default App;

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
      <div className="App">
        <header className="App-header">
          <nav>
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
                <Route path="/projectsAdmin" element={<ProjectsAdmin />} />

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