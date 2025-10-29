
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ChildRegister from "./pages/ChildRegister";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import ChildDashboard from "./pages/ChildDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import ViewUsers from "./pages/ViewUsers";
import ViewTeachers from "./pages/ViewTeachers";
import CreateComplaint from "./pages/CreateComplaint";
import ViewComplaints from "./pages/ViewComplaints";
import ComplaintDetails from "./pages/ComplaintDetails";
import ChildProfile from "./pages/ChildProfile";
import ViewOwnComplaints from "./pages/ViewOwnComplaints";
import ReviewForm from "./pages/ReviewForm";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/child/register" element={<ChildRegister />} />
        <Route path="/admin/children" element={<ViewUsers />} />
        <Route path="/admin/teachers" element={<ViewTeachers/>}/>
         <Route path="/complaintreg" element={<CreateComplaint />} />
         <Route path="/view-complaints" element={<ViewComplaints />} />
         <Route path="/complaints/:id" element={<ComplaintDetails />} />
         <Route path="/child-profile" element={<ChildProfile />} />
         <Route path="/viewOwnComplaint" element={<ViewOwnComplaints />} />
        <Route path="/review-form" element={<ReviewForm />} />

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/teacher/dashboard"
          element={
            <ProtectedRoute allowedRoles={['teacher']}>
              <TeacherDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/child/dashboard"
          element={
            <ProtectedRoute allowedRoles={['child']}>
              <ChildDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
