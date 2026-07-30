import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthLayout } from '../layouts/AuthLayout';
import { AdminLayout } from '../layouts/AdminLayout';
import { CustomerLayout } from '../layouts/CustomerLayout';
import { DealerLayout } from '../layouts/DealerLayout';

import { ProtectedRoute } from './ProtectedRoute';
import { RoleGuard } from './RoleGuard';

import { LoginPage } from '../pages/auth/LoginPage';
import { RegisterPage } from '../pages/auth/RegisterPage';

import { AdminDashboard } from '../pages/dashboard/AdminDashboard';
import { CustomerDashboard } from '../pages/dashboard/CustomerDashboard';
import { DealerDashboard } from '../pages/dashboard/DealerDashboard';

import { EquipmentListPage } from '../pages/equipment/EquipmentListPage';
import { EquipmentDetailPage } from '../pages/equipment/EquipmentDetailPage';

import { RentalListPage } from '../pages/rentals/RentalListPage';
import { RentalDetailPage } from '../pages/rentals/RentalDetailPage';

import { NotificationsPage } from '../pages/notifications/NotificationsPage';
import { FleetMapPage } from '../pages/maps/FleetMapPage';
import { AIChatPage } from '../pages/ai/AIChatPage';
import { ReportsPage } from '../pages/reports/ReportsPage';
import { ProfilePage } from '../pages/profile/ProfilePage';
import { SettingsPage } from '../pages/settings/SettingsPage';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Auth Public Routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        {/* CAT Admin Routes */}
        <Route element={<RoleGuard allowedRoles={['ROLE_CAT_ADMIN']} />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
          </Route>
        </Route>

        {/* Dealer Routes */}
        <Route element={<RoleGuard allowedRoles={['ROLE_DEALER']} />}>
          <Route element={<DealerLayout />}>
            <Route path="/dealer/dashboard" element={<DealerDashboard />} />
          </Route>
        </Route>

        {/* Customer Routes */}
        <Route element={<RoleGuard allowedRoles={['ROLE_CUSTOMER']} />}>
          <Route element={<CustomerLayout />}>
            <Route path="/customer/dashboard" element={<CustomerDashboard />} />
          </Route>
        </Route>

        {/* Common Shared App Layout Routes (Admin, Dealer, Customer) */}
        <Route element={<AdminLayout />}>
          <Route path="/equipment" element={<EquipmentListPage />} />
          <Route path="/equipment/:id" element={<EquipmentDetailPage />} />
          <Route path="/rentals" element={<RentalListPage />} />
          <Route path="/rentals/:id" element={<RentalDetailPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/maps" element={<FleetMapPage />} />
          <Route path="/ai-chat" element={<AIChatPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
      </Route>

      {/* Default Catch-all */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};
