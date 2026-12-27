import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/layout/ProtectedRoute';
import DashboardLayout from './components/dashboard/DashboardLayout';
import HostLayout from './components/layout/HostLayout';
import HostRoute from './components/layout/HostRoute';
import AdminRoute from './components/layout/AdminRoute';
import AdminLayout from './components/layout/AdminLayout';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminPropertiesPage from './pages/admin/AdminPropertiesPage';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminHostsPage from './pages/admin/AdminHostsPage';
import AdminBookingsPage from './pages/admin/AdminBookingsPage';
import AdminStayProofPage from './pages/admin/AdminStayProofPage';
import AdminTruePricePage from './pages/admin/AdminTruePricePage';
import AdminStayCarePage from './pages/admin/AdminStayCarePage';
import AdminAnalyticsPage from './pages/admin/AdminAnalyticsPage';
import AdminDestinationsPage from './pages/admin/AdminDestinationsPage';
import AdminDataQualityPage from './pages/admin/AdminDataQualityPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';
import HomePage from './pages/HomePage';
import ExplorePage from './pages/ExplorePage';
import DestinationsPage from './pages/DestinationsPage';
import StatePage from './pages/StatePage';
import PropertyPage from './pages/PropertyPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import AuthPage from './pages/AuthPage';
import ProfilePage from './pages/ProfilePage';
import WishlistPage from './pages/WishlistPage';
import ComparePage from './pages/ComparePage';
import DashboardOverviewPage from './pages/DashboardOverviewPage';
import PersonalInformationPage from './pages/PersonalInformationPage';
import AccountSettingsPage from './pages/AccountSettingsPage';
import BookingFlowPage from './pages/BookingFlowPage';
import BookingConfirmationPage from './pages/BookingConfirmationPage';
import MyBookingsPage from './pages/MyBookingsPage';
import BookingDetailsPage from './pages/BookingDetailsPage';
import BecomeHostPage from './pages/BecomeHostPage';
import HostRegistrationPage from './pages/HostRegistrationPage';
import HostDashboardPage from './pages/HostDashboardPage';
import HostPropertiesPage from './pages/HostPropertiesPage';
import HostPropertyEditorPage from './pages/HostPropertyEditorPage';
import HostBookingsPage from './pages/HostBookingsPage';
import HostAvailabilityPage from './pages/HostAvailabilityPage';
import HostProfilePage from './pages/HostProfilePage';
import NotFoundPage from './pages/NotFoundPage';
import LegalPage from './pages/LegalPage';

export default function App() {
  return (
    <Routes>
      {/* Admin control center (separate shell) */}
      <Route path="admin" element={<Navigate to="/admin/dashboard" replace />} />
      <Route path="admin/login" element={<AdminLoginPage />} />
      <Route element={<AdminRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="admin/dashboard" element={<AdminDashboardPage />} />
          <Route path="admin/properties" element={<AdminPropertiesPage />} />
          <Route path="admin/users" element={<AdminUsersPage />} />
          <Route path="admin/hosts" element={<AdminHostsPage />} />
          <Route path="admin/bookings" element={<AdminBookingsPage />} />
          <Route path="admin/stayproof" element={<AdminStayProofPage />} />
          <Route path="admin/trueprice" element={<AdminTruePricePage />} />
          <Route path="admin/staycare" element={<AdminStayCarePage />} />
          <Route path="admin/analytics" element={<AdminAnalyticsPage />} />
          <Route path="admin/destinations" element={<AdminDestinationsPage />} />
          <Route path="admin/data-quality" element={<AdminDataQualityPage />} />
          <Route path="admin/settings" element={<AdminSettingsPage />} />
        </Route>
      </Route>

      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="explore" element={<ExplorePage />} />
        <Route path="destinations" element={<DestinationsPage />} />
        <Route path="destinations/:stateSlug" element={<StatePage />} />
        <Route path="property/:slug" element={<PropertyPage />} />
        <Route path="stays/:slug" element={<PropertyPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="login" element={<AuthPage key="login" mode="login" />} />
        <Route path="register" element={<AuthPage key="register" mode="register" />} />
        <Route path="wishlist" element={<WishlistPage />} />
        <Route path="compare" element={<ComparePage />} />
        <Route path="become-a-host" element={<BecomeHostPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="profile" element={<ProfilePage />} />
          <Route path="booking/:propertyId" element={<BookingFlowPage />} />
          <Route path="booking-confirmation/:bookingId" element={<BookingConfirmationPage />} />
          <Route element={<DashboardLayout />}>
            <Route path="dashboard" element={<DashboardOverviewPage />} />
            <Route
              path="dashboard/personal-information"
              element={<PersonalInformationPage />}
            />
            <Route path="dashboard/settings" element={<AccountSettingsPage />} />
            <Route path="my-bookings" element={<MyBookingsPage />} />
            <Route path="my-bookings/:bookingId" element={<BookingDetailsPage />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="host/register" element={<HostRegistrationPage />} />
          <Route element={<HostRoute />}>
            <Route element={<HostLayout />}>
              <Route path="host/dashboard" element={<HostDashboardPage />} />
              <Route path="host/properties" element={<HostPropertiesPage />} />
              <Route path="host/add-property" element={<HostPropertyEditorPage />} />
              <Route path="host/edit-property/:id" element={<HostPropertyEditorPage />} />
              <Route path="host/bookings" element={<HostBookingsPage />} />
              <Route path="host/availability" element={<HostAvailabilityPage />} />
              <Route path="host/profile" element={<HostProfilePage />} />
            </Route>
          </Route>
        </Route>

        <Route path="privacy" element={<LegalPage key="privacy" docKey="privacy" />} />
        <Route path="terms" element={<LegalPage key="terms" docKey="terms" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
