import React from "react";
import { BrowserRouter as Router, Routes, Route, useParams, useNavigate } from "react-router-dom";

import TestPage from "./TestPage";
import AuthForm from "./AuthPage/AuthForm";
import AdminForm from "./AdminPage/AdminFrom";
import UserPage from "./UserPage/UserPage";
import AdminCourseManagerPage from "./AdminPage/manage-course/AdminCourseManagerPage";
import ManageStudentPage from "./AdminPage/manage-course/course-student/ManageStudentPage";
import MyCourseDetailPage from "./UserPage/my-course/MyCourseDetailPage";

// Admin Pages
import AdminProfile from "./AdminPage/AdminProfile";
import AdminMailbox from "./AdminPage/AdminMailbox";
import Notification from "./AdminPage/Notification";
import SystemSettings from "./AdminPage/SystemSettings";
import ManageCourse from "./AdminPage/manage-course/ManageCourse";
import ManagePart from "./AdminPage/manage-part/ManagePart";
import ManageQuestion from "./AdminPage/manage-question/ManageQuestion";
import ManageTests from "./AdminPage/manage-tests/ManageTests";
import ExamResults from "./AdminPage/manage-tests/ExamResults";
import ManageUser from "./AdminPage/manage-user/ManageUser";

// User Pages
import UserProfile from "./UserPage/UserProfile";
import UserMailbox from "./UserPage/UserMailbox";
import UserNotification from "./UserPage/UserNotification";
import UserCourseTests from "./UserPage/my-course/tests/UserCourseTests";
import UserCourseResults from "./UserPage/my-course/results/UserCourseResults";
import UserForm from "./UserPage/my-course/user-test/UserForm";
import ExamResultDetail from "./UserPage/my-course/user-test/ExamResultDetail";

import FeatureSection from "./Homepage/FeatureSection";
import HeroSection from "./Homepage/HeroSection";
import Navbar from "./Homepage/Navbar";
import Footer from "./Homepage/Footer";

// ===== HOME PAGE UI =====
function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar onAuthClick={() => {}} />
      <HeroSection />
      <FeatureSection />
      <Footer />
    </div>
  );
}

// ===== LOGIN PAGE UI =====
function LoginPage() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <AuthForm onClose={() => {}} />
    </div>
  );
}

// ===== WRAPPER COMPONENTS =====
function UserCourseTestsWrapper() {
  const { courseId } = useParams<{ courseId: string }>();
  return <UserCourseTests courseId={courseId || ""} />;
}

function UserCourseResultsWrapper() {
  const { courseId } = useParams<{ courseId: string }>();
  return <UserCourseResults courseId={courseId || ""} />;
}

function UserFormWrapper() {
  const { partId } = useParams<{ partId: string }>();
  const navigate = useNavigate();
  return <UserForm partId={partId || ""} onBack={() => navigate(-1)} />;
}

function ExamResultDetailWrapper() {
  const { resultId } = useParams<{ resultId: string }>();
  const navigate = useNavigate();
  // Mock data for UI
  const mockDetails = [
    { questionId: '1', correct: true, point: 1, optionIds: '1', question: 'Câu hỏi mẫu' }
  ];
  return (
    <ExamResultDetail 
      details={mockDetails} 
      score={8} 
      totalScore={10} 
      onClose={() => navigate(-1)}
      onExitToResults={() => navigate(-1)}
    />
  );
}

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* Test page */}
        <Route path="/test" element={<TestPage />} />

        {/* Trang chủ */}
        <Route path="/" element={<HomePage />} />

        {/* Login */}
        <Route path="/login" element={<LoginPage />} />

        {/* Admin UI */}
        <Route path="/admin" element={<AdminForm />} />
        <Route path="/admin/course/:id" element={<AdminCourseManagerPage />} />
        <Route path="/admin/manage-students" element={<ManageStudentPage />} />
        
        {/* Admin Standalone Pages */}
        <Route path="/admin/profile" element={<AdminProfile />} />
        <Route path="/admin/mailbox" element={<AdminMailbox />} />
        <Route path="/admin/notifications" element={<Notification />} />
        <Route path="/admin/settings" element={<SystemSettings />} />
        <Route path="/admin/manage-courses" element={<ManageCourse />} />
        <Route path="/admin/manage-parts" element={<ManagePart />} />
        <Route path="/admin/manage-parts/:courseId" element={<ManagePart />} />
        <Route path="/admin/manage-questions" element={<ManageQuestion />} />
        <Route path="/admin/manage-questions/:courseId" element={<ManageQuestion />} />
        <Route path="/admin/manage-tests" element={<ManageTests />} />
        <Route path="/admin/manage-tests/:courseId" element={<ManageTests />} />
        <Route path="/admin/exam-results" element={<ExamResults />} />
        <Route path="/admin/exam-results/:courseId" element={<ExamResults />} />
        <Route path="/admin/manage-users" element={<ManageUser />} />

        {/* User UI */}
        <Route path="/user" element={<UserPage />} />
        <Route path="/my-course/:id/*" element={<MyCourseDetailPage />} />
        
        {/* User Standalone Pages */}
        <Route path="/user/profile" element={<UserProfile />} />
        <Route path="/user/mailbox" element={<UserMailbox onUnreadCountChange={() => {}} />} />
        <Route path="/user/notifications" element={<UserNotification />} />
        <Route path="/user/course/:courseId/tests" element={<UserCourseTestsWrapper />} />
        <Route path="/user/course/:courseId/results" element={<UserCourseResultsWrapper />} />
        <Route path="/user/test/:partId" element={<UserFormWrapper />} />
        <Route path="/user/exam-result/:resultId" element={<ExamResultDetailWrapper />} />
      </Routes>
    </Router>
  );
};

export default App;
