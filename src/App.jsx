import { Navigate, Route, Routes } from "react-router-dom";
import PublicLayout from "./layouts/PublicLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import ProtectedRoute from "./components/common/ProtectedRoute";
import HomePage from "./pages/public/HomePage";
import AboutPage from "./pages/public/AboutPage";
import ServicesPage from "./pages/public/ServicesPage";
import ContactPage from "./pages/public/ContactPage";
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import StudentRegisterSearchPage from "./pages/cardRoom/StudentRegisterSearchPage";
import CardRoomQueuePage from "./pages/cardRoom/CardRoomQueuePage";
import EmergencyRoomPage from "./pages/emergency/EmergencyRoomPage";
import LaboratoryPage from "./pages/laboratory/LaboratoryPage";
import InjectionDressingPage from "./pages/injectionDressing/InjectionDressingPage";
import DispensaryPage from "./pages/dispensary/DispensaryPage";
import DrugStoreStockPage from "./pages/drugStore/DrugStoreStockPage";
import VisitRecordsPage from "./pages/records/VisitRecordsPage";
import OpdRegisterPage from "./pages/records/OpdRegisterPage";
import ReferralLogPage from "./pages/records/ReferralLogPage";
import ReportsDashboardPage from "./pages/clinicHead/ReportsDashboardPage";
import UserRoleManagementPage from "./pages/admin/UserRoleManagementPage";

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Route>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/card-room/search" element={<StudentRegisterSearchPage />} />
          <Route path="/card-room/queue" element={<CardRoomQueuePage />} />
          <Route path="/emergency" element={<EmergencyRoomPage />} />
          <Route path="/laboratory" element={<LaboratoryPage />} />
          <Route path="/injection-dressing" element={<InjectionDressingPage />} />
          <Route path="/dispensary" element={<DispensaryPage />} />
          <Route path="/drug-store" element={<DrugStoreStockPage />} />
          <Route path="/records/visits" element={<VisitRecordsPage />} />
          <Route path="/records/opd" element={<OpdRegisterPage />} />
          <Route path="/records/referrals" element={<ReferralLogPage />} />
          <Route path="/reports" element={<ReportsDashboardPage />} />
          <Route path="/admin/users" element={<UserRoleManagementPage />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
