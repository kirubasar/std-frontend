import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './routes/ProtectedRoute';
import Students from './pages/Students';
import Attendance from './pages/Attendance';
import Homework from './pages/Homework';
import AddStudent from './pages/AddStudent';
import UpdateStudent from './pages/UpdateStudent';
import AttendanceReport from './pages/AttendanceReport';
import CreateHomework from './pages/CreateHomewrork';
import SubmitHomework from './pages/SubmitHomework';
import GradeHomework from './pages/GradeHomework';
import Profile from './pages/Profile';

const App = () => {
  const router = createBrowserRouter([
    {
      path:'/',
      element:<Login/>
    },
    {
      path:'/register',
      element:<Register/>
    },
    {
      path:'/dashboard',
      element:(
      <ProtectedRoute>
        <Dashboard/>
      </ProtectedRoute>
      ), 
    },
    {
  path: "/students",
  element: (
    <ProtectedRoute>
      <Students/>
    </ProtectedRoute>
  )
},
{
  path: "/attendance",
  element: (
    <ProtectedRoute>
      <Attendance />
    </ProtectedRoute>
  )
},
{
  path: "/homework",
  element: (
    <ProtectedRoute>
      <Homework />
    </ProtectedRoute>
  )
},
{
  path:"/students/add",
  element:(
    <ProtectedRoute>
      <AddStudent/>
    </ProtectedRoute>
  )
},
{
  path:"/students/update/:id",
  element:(
    <ProtectedRoute>
      <UpdateStudent/>
    </ProtectedRoute>
  ),
},
{
   path: "/profile", 
   element: 
   <ProtectedRoute>
     <Profile/>
   </ProtectedRoute> 

},
{
  path: "/attendance/report",
  element: (
    <ProtectedRoute>
      <AttendanceReport />
    </ProtectedRoute>
  ),
},
{
  path: "/homework/create",
  element: (
    <ProtectedRoute>
      <CreateHomework />
    </ProtectedRoute>
  ),
},

{
  path: "/homework/submit/:homeworkId",
  element: (
    <ProtectedRoute>
      <SubmitHomework />
    </ProtectedRoute>
  ),
},
{
  path: "/homework/grade/:homeworkId",
  element: (
    <ProtectedRoute>
      <GradeHomework />
    </ProtectedRoute>
  ),
},
  ])
  return (
    <RouterProvider router={router}/>
  )
}

export default App