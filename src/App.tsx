import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Box } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';

// Layout Components
import Navbar from '@components/common/Navbar';
import Sidebar from '@components/common/Sidebar';

// Pages
import HomePage from '@pages/HomePage';
import OnboardingPage from '@pages/OnboardingPage';
import DashboardPage from '@pages/DashboardPage';
import AdvicePage from '@pages/AdvicePage';
import CompatibilityPage from '@pages/CompatibilityPage';
import ChartsPage from '@pages/ChartsPage';
import DreamsPage from '@pages/DreamsPage';
import ProfilePage from '@pages/ProfilePage';
import SubscriptionPage from '@pages/SubscriptionPage';

// Store
import { useAppStore } from '@store/useAppStore';

const App: React.FC = () => {
  const { sidebarOpen, isAuthenticated } = useAppStore();

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {isAuthenticated && <Sidebar />}
      
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          transition: 'margin 0.3s ease',
          marginLeft: isAuthenticated && sidebarOpen ? '280px' : '0',
        }}
      >
        <Navbar />
        
        <Box sx={{ flexGrow: 1 }}>
          <AnimatePresence mode="wait">
            <Routes>
              <Route
                path="/"
                element={
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <HomePage />
                  </motion.div>
                }
              />
              <Route
                path="/onboarding"
                element={
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <OnboardingPage />
                  </motion.div>
                }
              />
              <Route
                path="/dashboard"
                element={
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <DashboardPage />
                  </motion.div>
                }
              />
              <Route
                path="/advice"
                element={
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <AdvicePage />
                  </motion.div>
                }
              />
              <Route
                path="/compatibility"
                element={
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <CompatibilityPage />
                  </motion.div>
                }
              />
              <Route
                path="/charts"
                element={
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChartsPage />
                  </motion.div>
                }
              />
              <Route
                path="/dreams"
                element={
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <DreamsPage />
                  </motion.div>
                }
              />
              <Route
                path="/profile"
                element={
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ProfilePage />
                  </motion.div>
                }
              />
              <Route
                path="/subscription"
                element={
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <SubscriptionPage />
                  </motion.div>
                }
              />
            </Routes>
          </AnimatePresence>
        </Box>
      </Box>
    </Box>
  );
};

export default App;