import React, { useState } from 'react';
import { AdminAuthProvider, useAdminAuth } from './AdminAuthContext';
import { AdminLayout, AdminTab } from './AdminLayout';
import { LoginPage } from './pages/LoginPage';
import { SetupPage } from './pages/SetupPage';
import { DashboardPage } from './pages/DashboardPage';
import { HeroManagerPage } from './pages/HeroManagerPage';
import { ToursManagerPage } from './pages/ToursManagerPage';
import { DestinationsManagerPage } from './pages/DestinationsManagerPage';
import { ServicesManagerPage } from './pages/ServicesManagerPage';
import { MediaLibraryPage } from './pages/MediaLibraryPage';
import { SignLanguagePage } from './pages/SignLanguagePage';
import { TestimonialsManagerPage } from './pages/TestimonialsManagerPage';
import { BookingsManagerPage } from './pages/BookingsManagerPage';
import { MessagesManagerPage } from './pages/MessagesManagerPage';
import { ActivityLogsPage } from './pages/ActivityLogsPage';
import { UsersManagerPage } from './pages/UsersManagerPage';
import { SettingsManagerPage } from './pages/SettingsManagerPage';
import { HomePageManagerPage } from './pages/HomePageManagerPage';
import { GalleryManagerPage } from './pages/GalleryManagerPage';

interface AdminRootProps {
  onExitAdmin: () => void;
}

const AdminRootContent: React.FC<AdminRootProps> = ({ onExitAdmin }) => {
  const { isAuthenticated, isLoading, setupRequired, checkAuth } = useAdminAuth();
  const [currentTab, setCurrentTab] = useState<AdminTab>('dashboard');
  const [isForcedSetup, setIsForcedSetup] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F5F7FB] flex flex-col items-center justify-center p-6 font-sans">
        <div className="w-12 h-12 border-3 border-brand-blue border-t-transparent rounded-full animate-spin mb-4"></div>
        <div className="text-sm font-extrabold text-[#102B50] tracking-tight">AB Travel Surdo Admin</div>
        <div className="text-xs text-slate-400 mt-1">Xavfsiz ulanish tekshirilmoqda...</div>
      </div>
    );
  }

  // 1. Initial Setup screen if no admin exists
  if (setupRequired || isForcedSetup) {
    return (
      <SetupPage
        onSuccess={() => {
          setIsForcedSetup(false);
          checkAuth();
        }}
        onExit={onExitAdmin}
      />
    );
  }

  // 2. Login screen if not authenticated
  if (!isAuthenticated) {
    return (
      <LoginPage
        onGoToSetup={() => setIsForcedSetup(true)}
        onExit={onExitAdmin}
      />
    );
  }

  // 3. Authenticated Super Admin Dashboard & Modules
  return (
    <AdminLayout
      currentTab={currentTab}
      onSelectTab={setCurrentTab}
      onExitAdmin={onExitAdmin}
    >
      {currentTab === 'dashboard' && <DashboardPage onNavigateTab={setCurrentTab} />}
      {currentTab === 'home' && <HomePageManagerPage />}
      {currentTab === 'hero' && <HeroManagerPage />}
      {currentTab === 'tours' && <ToursManagerPage />}
      {currentTab === 'destinations' && <DestinationsManagerPage />}
      {currentTab === 'services' && <ServicesManagerPage />}
      {currentTab === 'media' && <MediaLibraryPage />}
      {currentTab === 'gallery' && <GalleryManagerPage />}
      {currentTab === 'sign-language' && <SignLanguagePage />}
      {currentTab === 'testimonials' && <TestimonialsManagerPage />}
      {currentTab === 'bookings' && <BookingsManagerPage />}
      {currentTab === 'messages' && <MessagesManagerPage />}
      {currentTab === 'activity-log' && <ActivityLogsPage />}
      {currentTab === 'users' && <UsersManagerPage />}
      {currentTab === 'settings' && <SettingsManagerPage />}
    </AdminLayout>
  );
};

export const AdminApp: React.FC<AdminRootProps> = (props) => {
  return (
    <AdminAuthProvider>
      <AdminRootContent {...props} />
    </AdminAuthProvider>
  );
};

export default AdminApp;
