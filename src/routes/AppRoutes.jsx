import { Navigate, Route, Routes } from 'react-router-dom';
import { PublicLayout } from '../layouts/PublicLayout.jsx';
import { AdminLayout } from '../layouts/AdminLayout.jsx';
import { LandingPage } from '../pages/LandingPage.jsx';
import { LoginPage } from '../pages/LoginPage.jsx';
import { CertificateFormPage } from '../pages/CertificateFormPage.jsx';
import { CertificatesPage } from '../pages/CertificatesPage.jsx';
import { DashboardPage } from '../pages/DashboardPage.jsx';
import { EventFormPage } from '../pages/EventFormPage.jsx';
import { EventsPage } from '../pages/EventsPage.jsx';
import { EventPreviewPage } from '../pages/EventPreviewPage.jsx';
import { PeopleManagementPage } from '../pages/PeopleManagementPage.jsx';
import { ResponsibleFormPage } from '../pages/ResponsibleFormPage.jsx';
import { SupportPage } from '../pages/SupportPage.jsx';
import { NotFoundPage } from '../pages/NotFoundPage.jsx';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/cadastro" element={<LoginPage initialMode="signup" />} />
      </Route>

      <Route element={<AdminLayout />}>
        <Route path="/home" element={<DashboardPage />} />
        <Route path="/eventos" element={<EventsPage />} />
        <Route path="/eventos/novo" element={<EventFormPage mode="create" />} />
        <Route path="/eventos/:id/editar" element={<EventFormPage mode="edit" />} />
        <Route path="/eventos/preview" element={<EventPreviewPage />} />
        <Route path="/responsaveis" element={<PeopleManagementPage />} />
        <Route path="/responsaveis/novo" element={<ResponsibleFormPage />} />
        <Route path="/certificados" element={<CertificatesPage />} />
        <Route path="/certificados/novo" element={<CertificateFormPage />} />
        <Route path="/suporte" element={<SupportPage />} />
      </Route>

      <Route path="/index.php" element={<Navigate to="/" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
