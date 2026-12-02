import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getDashboardPathByRole, ROLES } from '../data/demoAccounts';

import LandingPage from '../pages/public/LandingPage';
import LoginPage from '../pages/public/LoginPage';

import MemberLayout from '../pages/member/MemberLayout';
import MemberOverviewPage from '../pages/member/MemberOverviewPage';
import MemberProfilePage from '../pages/member/MemberProfilePage';
import MemberRecommendationsPage from '../pages/member/MemberRecommendationsPage';
import MemberPlannerPage from '../pages/member/MemberPlannerPage';
import MemberActivitiesPage from '../pages/member/MemberActivitiesPage';
import MemberProgressPage from '../pages/member/MemberProgressPage';
import MemberNutritionPage from '../pages/member/MemberNutritionPage';
import MemberEventsPage from '../pages/member/MemberEventsPage';
import MemberVenuesPage from '../pages/member/MemberVenuesPage';
import MemberBookingsPage from '../pages/member/MemberBookingsPage';
import MemberMembershipPage from '../pages/member/MemberMembershipPage';

import ManagerLayout from '../pages/manager/ManagerLayout';
import ManagerOverviewPage from '../pages/manager/ManagerOverviewPage';
import ManagerVenuesPage from '../pages/manager/ManagerVenuesPage';
import ManagerSlotsPage from '../pages/manager/ManagerSlotsPage';
import ManagerBookingsPage from '../pages/manager/ManagerBookingsPage';

import AdminLayout from '../pages/admin/AdminLayout';
import AdminOverviewPage from '../pages/admin/AdminOverviewPage';
import AdminVenuesPage from '../pages/admin/AdminVenuesPage';
import AdminResetPage from '../pages/admin/AdminResetPage';

function ProtectedRoute({ allowedRole, children }) {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== allowedRole) {
    return <Navigate to={getDashboardPathByRole(user.role)} replace />;
  }

  return children;
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* Member Routes (Free & Premium) */}
        <Route
          path="/member"
          element={
            <ProtectedRoute allowedRole={ROLES.MEMBER}>
              <MemberLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<MemberOverviewPage />} />
          <Route path="profile" element={<MemberProfilePage />} />
          <Route path="recommendations" element={<MemberRecommendationsPage />} />
          <Route path="planner" element={<MemberPlannerPage />} />
          <Route path="activities" element={<MemberActivitiesPage />} />
          <Route path="progress" element={<MemberProgressPage />} />
          <Route path="nutrition" element={<MemberNutritionPage />} />
          <Route path="events" element={<MemberEventsPage />} />
          <Route path="venues" element={<MemberVenuesPage />} />
          <Route path="bookings" element={<MemberBookingsPage />} />
          <Route path="membership" element={<MemberMembershipPage />} />
        </Route>

        {/* Field Manager Routes */}
        <Route
          path="/manager"
          element={
            <ProtectedRoute allowedRole={ROLES.MANAGER}>
              <ManagerLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<ManagerOverviewPage />} />
          <Route path="venues" element={<ManagerVenuesPage />} />
          <Route path="slots" element={<ManagerSlotsPage />} />
          <Route path="bookings" element={<ManagerBookingsPage />} />
        </Route>

        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRole={ROLES.ADMIN}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminOverviewPage />} />
          <Route path="venues" element={<AdminVenuesPage />} />
          <Route path="reset" element={<AdminResetPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
