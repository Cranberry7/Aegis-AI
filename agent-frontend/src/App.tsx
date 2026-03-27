import '@fontsource/roboto/300.css';
import React, { useEffect } from 'react';
import './app.scss';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import AppDrawer from './components/AppDrawer';
import AppBar from './components/AppBar';
import MainLoader from './components/MainLoader';
import MainLayout from './layout/MainLayout';
import LandingPage from './pages/LandingPage';
import UploadInterface from './pages/UploadInterface';
import DocumentHistory from './pages/DocumentHistory';
import { ThemeProvider } from '@/components/theme-provider';
import { SidebarProvider } from './components/ui/sidebar';
import { Settings } from './components/Settings';
import ManageUsers from './pages/ManageUsers';
import Conversations from './pages/Conversations';
import { NavigationRoutes } from './enums/global.enum';
import { ReadOnlyConversations } from './components/ReadOnlyConversations';
import { AnimatePresence, LayoutGroup } from 'framer-motion';
import PageNotFound from './pages/PageNotFound';
import ReferencePage from './pages/ReferencePage';
import { useStore } from './store/global';

const App: React.FC = () => {
  const showSettings = useStore((state) => state.showSettings);
  const loading = false; // Auth check completely removed

  // Need for settings Dialog component to close
  useEffect(() => {
    if (!showSettings) {
      document.body.style.pointerEvents = '';
    }
  }, [showSettings]);

  return (
    <LayoutGroup>
      <AnimatePresence mode="wait">
        <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
          {loading ? (
            <MainLoader />
          ) : (
            <Router>
              <SidebarProvider>
                <Routes>
                  <Route path="/" element={<LandingPage />} />
                  <Route path="*" element={
                    <div className="flex h-screen relative w-screen">
                      {!window.location.pathname.includes(NavigationRoutes.REFERENCES) && <AppDrawer />}
                      <div className="flex flex-col flex-1 relative">
                        {!window.location.pathname.includes(NavigationRoutes.REFERENCES) && <AppBar />}
                        <div className="flex-1 relative">
                          <Routes>
                            <Route path="/chat" element={<MainLayout />} />
                            <Route path={NavigationRoutes.TRAIN} element={<UploadInterface />} />
                            <Route path={NavigationRoutes.HISTORY} element={<DocumentHistory />} />
                            <Route path={NavigationRoutes.USERS} element={<ManageUsers />} />
                            <Route path={NavigationRoutes.CONVERSATIONS} element={<Conversations />} />
                            <Route path={`${NavigationRoutes.CONVERSATIONS}/:sessionId`} element={<ReadOnlyConversations />} />
                            <Route path={NavigationRoutes.REFERENCES} element={<ReferencePage />} />
                            <Route path="*" element={<PageNotFound />} />
                          </Routes>
                        </div>
                      </div>
                      {showSettings && <Settings />}
                    </div>
                  } />
                </Routes>
              </SidebarProvider>
            </Router>
          )}
        </ThemeProvider>
      </AnimatePresence>
    </LayoutGroup>
  );
};

export default App;
