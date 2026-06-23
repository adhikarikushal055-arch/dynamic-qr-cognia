import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import AuthPage from "./pages/AuthPage";
import WorkspacePage from "./pages/WorkspacePage";
import QRTypePage from "./pages/QRTypePage";
import QRContentPage from "./pages/QRContentPage";
import QRDesignPage from "./pages/QRDesignPage";
import QRViewPage from "./pages/QRViewPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import TemplatesPage from "./pages/TemplatesPage";
import DomainsPage from "./pages/DomainsPage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import SharedWithMePage from "./pages/SharedWithMePage";
import SettingsPage from "./pages/SettingsPage";
import InvitePage from "./pages/InvitePage";
import JoinPage from "./pages/JoinPage";
import EBLLandingPage from "./pages/EBLLandingPage";
import EBLAgricultureLoanPage from "./pages/EBLAgricultureLoanPage";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/ebl" element={<EBLLandingPage />} />
        <Route path="/ebl/loans/agriculture" element={<EBLAgricultureLoanPage />} />
        <Route path="/" element={<AuthPage />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/dashboard" element={<WorkspacePage />} />
        <Route path="/workspace" element={<WorkspacePage />} />
        <Route path="/create/type" element={<QRTypePage />} />
        <Route path="/create/content" element={<QRContentPage />} />
        <Route path="/create/design" element={<QRDesignPage />} />
        <Route path="/qr/:id" element={<QRViewPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/templates" element={<TemplatesPage />} />
        <Route path="/domains" element={<DomainsPage />} />
        <Route path="/projects/:id" element={<ProjectDetailPage />} />
        <Route path="/shared" element={<SharedWithMePage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/invite" element={<InvitePage />} />
        <Route path="/join/:token" element={<JoinPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
