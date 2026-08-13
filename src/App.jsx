// import React, { useEffect } from 'react';
// import { Routes, Route, Navigate } from 'react-router-dom';
// import { useDispatch } from 'react-redux';
// import { checkAuth } from './features/auth/authSlice';
// import  Layout  from './components/layout/Layout'
// import ProtectedRoute from './components/layout/ProtectedRoute';

// // Common Pages
// import Login from './pages/common/Login';
// import Register from './pages/common/Register';
// import Profile from './pages/common/Profile';
// import Notifications from './pages/common/Notifications';
// import ProjectDetails from './pages/common/ProjectDetails';
// import TaskDetails from './pages/common/TaskDetails';

// // Admin Pages
// import AdminDashboard from './pages/admin/Dashboard';
// import AdminUsers from './pages/admin/Users';
// import AdminProjects from './pages/admin/Projects';

// // Manager Pages
// import ManagerDashboard from './pages/manager/Dashboard';
// import ManagerProjects from './pages/manager/MyProjects';
// import MemberTasks from './pages/member/MyTasks';

// // Member Pages
// import MemberDashboard from './pages/member/Dashboard';
// import MemberProjects from './pages/member/MyProjects';

// function App() {
//   const dispatch = useDispatch();

//   useEffect(() => {
//     dispatch(checkAuth());
    
//     const theme = localStorage.getItem('theme');
//     if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
//       document.documentElement.classList.add('dark');
//     }
//   }, [dispatch]);

//   return (
//     <Routes>
//       <Route path="/login" element={<Login />} />
//       <Route path="/register" element={<Register />} />
      
//       <Route element={<Layout />}>
//         <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
//         <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
//         <Route path="/projects/:projectId" element={<ProtectedRoute><ProjectDetails /></ProtectedRoute>} />
//         <Route path="/tasks/:taskId" element={<ProtectedRoute><TaskDetails /></ProtectedRoute>} />
        
//         <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
//         <Route path="/admin/users" element={<ProtectedRoute allowedRoles={['admin']}><AdminUsers /></ProtectedRoute>} />
//         <Route path="/admin/projects" element={<ProtectedRoute allowedRoles={['admin']}><AdminProjects /></ProtectedRoute>} />
        
//         <Route path="/manager/dashboard" element={<ProtectedRoute allowedRoles={['manager']}><ManagerDashboard /></ProtectedRoute>} />
//         <Route path="/manager/projects" element={<ProtectedRoute allowedRoles={['manager']}><ManagerProjects /></ProtectedRoute>} />
//         <Route path="/manager/tasks" element={<ProtectedRoute allowedRoles={['manager']}><MemberTasks /></ProtectedRoute>} />
        
//         <Route path="/member/dashboard" element={<ProtectedRoute allowedRoles={['member']}><MemberDashboard /></ProtectedRoute>} />
//         <Route path="/member/tasks" element={<ProtectedRoute allowedRoles={['member']}><MemberTasks /></ProtectedRoute>} />
//         <Route path="/member/projects" element={<ProtectedRoute allowedRoles={['member']}><MemberProjects /></ProtectedRoute>} />
//       </Route>
      
//       <Route path="/" element={<Navigate to="/login" replace />} />
//       <Route path="*" element={<Navigate to="/login" replace />} />
//     </Routes>
//   );
// }

// export default App;




 import React, { useEffect } from 'react';
 import { Routes, Route, Navigate } from 'react-router-dom';
 import { useDispatch,useSelector } from 'react-redux';
 import { checkAuth } from './features/auth/authSlice';
 import  Layout  from './components/layout/Layout'
 import ProtectedRoute from './components/layout/ProtectedRoute';


 import { setTheme } from './features/theme/themeSlice';

 // Common Pages
 import Login from './pages/common/Login';
 import Register from './pages/common/Register';
 import Profile from './pages/common/Profile';
 import Notifications from './pages/common/Notifications';
 import ProjectDetails from './pages/common/ProjectDetails';
 import TaskDetails from './pages/common/TaskDetails';

// Admin Pages
 import AdminDashboard from './pages/admin/Dashboard';
 import AdminUsers from './pages/admin/Users';
 import AdminProjects from './pages/admin/Projects';
import LandingPage from './pages/landing/LandingPage';
 // Manager Pages
 import ManagerDashboard from './pages/manager/Dashboard';
 import ManagerProjects from './pages/manager/MyProjects';
 import MemberTasks from './pages/member/MyTasks';

// // Member Pages
 import MemberDashboard from './pages/member/Dashboard';
 import MemberProjects from './pages/member/MyProjects';
import ContactPage from './pages/common/ContactPage';

function App() {
  const dispatch = useDispatch();
   const { mode } = useSelector((state) => state.theme);

  useEffect(() => {
    dispatch(checkAuth());

    // Initialize theme on mount — applies dark class to <html>
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      dispatch(setTheme(savedTheme));
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      dispatch(setTheme('dark'));
    } else {
      dispatch(setTheme('light'));
    }
  }, [dispatch]);

  return (

    
    <Routes>
      {/* Public Routes — no Layout wrapper */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path='/contact' element={<ContactPage/>}/>

      {/* Protected App Routes — inside Layout */}
      <Route element={<Layout />}>
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
        <Route path="/projects/:projectId" element={<ProtectedRoute><ProjectDetails /></ProtectedRoute>} />
        <Route path="/tasks/:taskId" element={<ProtectedRoute><TaskDetails /></ProtectedRoute>} />

        {/* Admin */}
        <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute allowedRoles={['admin']}><AdminUsers /></ProtectedRoute>} />
        <Route path="/admin/projects" element={<ProtectedRoute allowedRoles={['admin']}><AdminProjects /></ProtectedRoute>} />

        {/* Manager */}
        <Route path="/manager/dashboard" element={<ProtectedRoute allowedRoles={['manager']}><ManagerDashboard /></ProtectedRoute>} />
        <Route path="/manager/projects" element={<ProtectedRoute allowedRoles={['manager']}><ManagerProjects /></ProtectedRoute>} />
        <Route path="/manager/tasks" element={<ProtectedRoute allowedRoles={['manager']}><MemberTasks /></ProtectedRoute>} />

        {/* Member */}
        <Route path="/member/dashboard" element={<ProtectedRoute allowedRoles={['member']}><MemberDashboard /></ProtectedRoute>} />
        <Route path="/member/tasks" element={<ProtectedRoute allowedRoles={['member']}><MemberTasks /></ProtectedRoute>} />
        <Route path="/member/projects" element={<ProtectedRoute allowedRoles={['member']}><MemberProjects /></ProtectedRoute>} />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;