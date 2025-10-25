import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  Chip,
  useTheme,
} from '@mui/material';
import {
  Dashboard,
  Psychology,
  Favorite,
  Bedtime,
  Person,
  Star,
  TrendingUp,
  DonutLarge,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppStore } from '@store/useAppStore';

interface NavigationItem {
  id: string;
  label: string;
  path: string;
  icon: React.ReactNode;
  premium?: boolean;
  badge?: string;
}

const navigationItems: NavigationItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    path: '/dashboard',
    icon: <Dashboard />,
  },
  {
    id: 'advice',
    label: 'AI Advice',
    path: '/advice',
    icon: <Psychology />,
    badge: 'New',
  },
  {
    id: 'compatibility',
    label: 'Compatibility',
    path: '/compatibility',
    icon: <Favorite />,
  },
  {
    id: 'charts',
    label: 'Astrological Charts',
    path: '/charts',
    icon: <DonutLarge />,
    badge: 'New',
  },
  {
    id: 'dreams',
    label: 'Dream Analysis',
    path: '/dreams',
    icon: <Bedtime />,
    premium: true,
  },
  {
    id: 'profile',
    label: 'Profile',
    path: '/profile',
    icon: <Person />,
  },
  {
    id: 'subscription',
    label: 'Premium',
    path: '/subscription',
    icon: <Star />,
  },
];

const Sidebar: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const { sidebarOpen, user } = useAppStore();

  const isPremium = user?.subscriptionStatus === 'premium';

  return (
    <Drawer
      variant="persistent"
      anchor="left"
      open={sidebarOpen}
      sx={{
        width: 280,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 280,
          boxSizing: 'border-box',
          backgroundColor: theme.palette.background.paper,
          borderRight: '1px solid rgba(255, 255, 255, 0.1)',
          overflow: 'hidden',
        },
      }}
    >
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        >
          <Box
            sx={{
              width: 60,
              height: 60,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #8B5CF6 0%, #F59E0B 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mx: 'auto',
              mb: 2,
            }}
          >
            <TrendingUp sx={{ fontSize: 30, color: 'white' }} />
          </Box>
        </motion.div>
        
        <Typography variant="h6" sx={{ mb: 0.5, fontWeight: 600 }}>
          {user?.name || 'Welcome'}
        </Typography>
        
        <Chip
          label={isPremium ? 'Premium' : 'Free'}
          size="small"
          color={isPremium ? 'primary' : 'default'}
          sx={{ fontSize: '0.75rem' }}
        />
      </Box>

      <List sx={{ px: 2 }}>
        {navigationItems.map((item, index) => {
          const isActive = location.pathname === item.path;
          const isDisabled = item.premium && !isPremium;

          return (
            <motion.div
              key={item.id}
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <ListItem disablePadding sx={{ mb: 1 }}>
                <ListItemButton
                  onClick={() => !isDisabled && navigate(item.path)}
                  disabled={isDisabled}
                  sx={{
                    borderRadius: 2,
                    backgroundColor: isActive ? 'rgba(139, 92, 246, 0.1)' : 'transparent',
                    border: isActive ? '1px solid rgba(139, 92, 246, 0.3)' : '1px solid transparent',
                    '&:hover': {
                      backgroundColor: isActive 
                        ? 'rgba(139, 92, 246, 0.15)' 
                        : 'rgba(255, 255, 255, 0.05)',
                    },
                    '&.Mui-disabled': {
                      opacity: 0.5,
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      color: isActive ? theme.palette.primary.main : 'inherit',
                      minWidth: 40,
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  
                  <ListItemText
                    primary={item.label}
                    sx={{
                      '& .MuiListItemText-primary': {
                        fontWeight: isActive ? 600 : 400,
                        color: isActive ? theme.palette.primary.main : 'inherit',
                      },
                    }}
                  />
                  
                  {item.badge && (
                    <Chip
                      label={item.badge}
                      size="small"
                      color="secondary"
                      sx={{ height: 20, fontSize: '0.7rem' }}
                    />
                  )}
                  
                  {item.premium && !isPremium && (
                    <Star sx={{ fontSize: 16, color: theme.palette.secondary.main }} />
                  )}
                </ListItemButton>
              </ListItem>
            </motion.div>
          );
        })}
      </List>

      {!isPremium && (
        <Box sx={{ p: 2, mt: 'auto' }}>
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Box
              sx={{
                p: 2,
                borderRadius: 2,
                background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(245, 158, 11, 0.1) 100%)',
                border: '1px solid rgba(139, 92, 246, 0.2)',
                textAlign: 'center',
                cursor: 'pointer',
              }}
              onClick={() => navigate('/subscription')}
            >
              <Star sx={{ fontSize: 24, color: theme.palette.secondary.main, mb: 1 }} />
              <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                Upgrade to Premium
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                Unlock dream analysis, detailed insights, and more
              </Typography>
            </Box>
          </motion.div>
        </Box>
      )}
    </Drawer>
  );
};

export default Sidebar;