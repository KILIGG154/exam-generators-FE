import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { UserLayout } from "./components/layout/UserLayout";
import { UserExams } from "./pages/user/UserExams";
import { UserMatrix } from "./pages/user/UserMatrix";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Register from './pages/Register';
import UserProfile from './pages/UserProfile';
import Format from './pages/StructureFormat';
import Admin from './pages/Admin';
import Question from './pages/Question';
import Exam from './pages/Exam';
import { SubjectManagement } from './pages/admin/SubjectManagement';
import { LessonManagement } from './pages/admin/LessonManagement';
import { GradeManagement } from './pages/admin/GradeManagement';
import { TeacherManagement } from './pages/admin/TeacherManagement';
import { MatrixManagement } from './pages/admin/MatrixManagement';
import { QuestionManagement } from './pages/admin/QuestionManagement';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Navigate to="/login" replace /> } />
            <Route path="/login" element={<Login/>} />
            <Route path="/home" element={<Home/>} />
            <Route path="/register" element={<Register/>} />
            <Route path="/user" element={<UserLayout />}>
                <Route path="profile" element={<UserProfile />} />
                <Route path="exams" element={<UserExams />} />
                <Route path="matrix" element={<UserMatrix />} />
            </Route>
            <Route path="/user-profile" element={<UserLayout />}>
                <Route index element={<UserProfile />} />
            </Route>
            <Route path="/format" element={<Format/>} />
            <Route path="/admin" element={<Admin/>}>
                <Route path="subjects" element={<SubjectManagement/>} />
                <Route path="lessons" element={<LessonManagement/>} />
                <Route path="grades" element={<GradeManagement/>} />
                <Route path="teachers" element={<TeacherManagement/>} />
                <Route path="matrix" element={<MatrixManagement/>} />
                <Route path="questions" element={<QuestionManagement/>} />
            </Route>
            <Route path="/question" element={<Question/>} />
            <Route path="/exam" element={<Exam/>} />
        </Routes>      <ToastContainer
        position="top-center"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
        />
    </BrowserRouter>
)


}

export default App
