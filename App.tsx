import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { AppLayout } from '@/layouts/AppLayout';
import { LandingPage } from '@/pages/LandingPage';
import { LoginPage } from '@/pages/LoginPage';
import { RegisterPage } from '@/pages/RegisterPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { PredictionPage } from '@/pages/PredictionPage';
import { HealthRiskPage } from '@/pages/HealthRiskPage';
import { HealthDashboardPage } from '@/pages/HealthDashboardPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { ConsultationsPage } from '@/pages/ConsultationsPage';
import { ReportsPage } from '@/pages/ReportsPage';
import { PredictionHistoryPage } from '@/pages/PredictionHistoryPage';
import { ChatPage } from '@/pages/ChatPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { AboutPage } from '@/pages/AboutPage';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/app"
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/app/dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="predict" element={<PredictionPage />} />
            <Route path="health-risk" element={<HealthRiskPage />} />
            <Route path="health-dashboard" element={<HealthDashboardPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="consultations" element={<ConsultationsPage />} />
            <Route path="reports" element={<ReportsPage />} />
            <Route path="predictions" element={<PredictionHistoryPage />} />
            <Route path="chat" element={<ChatPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="about" element={<AboutPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
