import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AuthProvider, useAuth } from './context/AuthContext';
import './App.css';

// Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Public Pages
import HomePage from './pages/HomePage';
import SecteursPage from './pages/SecteursPage';
import ServicesPage from './pages/ServicesPage';
import AProposPage from './pages/AProposPage';
import ContactPage from './pages/ContactPage';

// Extranet Pages
import LoginPage from './pages/extranet/LoginPage';
import ExtranetLayout from './pages/extranet/ExtranetLayout';
import DashboardPage from './pages/extranet/DashboardPage';
import DocumentsPage from './pages/extranet/DocumentsPage';
import PhotosPage from './pages/extranet/PhotosPage';
import ComptePage from './pages/extranet/ComptePage';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/extranet/login" replace />;
  }

  return children;
};

// Public Layout Component
const PublicLayout = ({ children }) => {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
};

// App Content with Routes
const AppContent = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route
          path="/"
          element={
            <PublicLayout>
              <HomePage />
            </PublicLayout>
          }
        />
        <Route
          path="/secteurs"
          element={
            <PublicLayout>
              <SecteursPage />
            </PublicLayout>
          }
        />
        <Route
          path="/services"
          element={
            <PublicLayout>
              <ServicesPage />
            </PublicLayout>
          }
        />
        <Route
          path="/a-propos"
          element={
            <PublicLayout>
              <AProposPage />
            </PublicLayout>
          }
        />
        <Route
          path="/contact"
          element={
            <PublicLayout>
              <ContactPage />
            </PublicLayout>
          }
        />

        {/* Extranet Login */}
        <Route path="/extranet/login" element={<LoginPage />} />

        {/* Protected Extranet Routes */}
        <Route
          path="/extranet"
          element={
            <ProtectedRoute>
              <>
                <Navbar />
                <ExtranetLayout />
              </>
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="documents" element={<DocumentsPage />} />
          <Route path="photos" element={<PhotosPage />} />
          <Route path="compte" element={<ComptePage />} />
        </Route>

        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      
      <Toaster position="top-right" richColors />
    </BrowserRouter>
  );
};

// Main App Component
function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
