import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
  LinearProgress,
  Chip,
  Button,
  useTheme,
} from '@mui/material';
import {
  Psychology,
  Favorite,
  Bedtime,
  TrendingUp,
  Star,
  Calendar,
  AutoAwesome,
  Timeline,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@store/useAppStore';

const DashboardPage: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { user, adviceRequests, dreams, compatibilityAnalyses } = useAppStore();

  const isPremium = user?.subscriptionStatus === 'premium';

  const stats = [
    {
      title: 'Questions Asked',
      value: adviceRequests.length,
      icon: <Psychology />,
      color: theme.palette.primary.main,
      action: () => navigate('/advice'),
    },
    {
      title: 'Compatibility Checks',
      value: compatibilityAnalyses.length,
      icon: <Favorite />,
      color: theme.palette.error.main,
      action: () => navigate('/compatibility'),
    },
    {
      title: 'Dreams Analyzed',
      value: dreams.length,
      icon: <Bedtime />,
      color: theme.palette.info.main,
      action: () => navigate('/dreams'),
      premium: true,
    },
    {
      title: 'Insights Gained',
      value: Math.floor(Math.random() * 50) + 20,
      icon: <AutoAwesome />,
      color: theme.palette.success.main,
    },
  ];

  const recentActivities = [
    {
      type: 'advice',
      title: 'Asked about career transition',
      time: '2 hours ago',
      icon: <Psychology />,
    },
    {
      type: 'compatibility',
      title: 'Checked compatibility with Sarah',
      time: '1 day ago',
      icon: <Favorite />,
    },
    {
      type: 'dream',
      title: 'Analyzed flying dream',
      time: '3 days ago',
      icon: <Bedtime />,
    },
  ];

  const quickActions = [
    {
      title: 'Ask AI Advisor',
      description: 'Get instant guidance on any life question',
      icon: <Psychology />,
      action: () => navigate('/advice'),
      gradient: 'linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)',
    },
    {
      title: 'Check Compatibility',
      description: 'Analyze your connection with someone',
      icon: <Favorite />,
      action: () => navigate('/compatibility'),
      gradient: 'linear-gradient(135deg, #EF4444 0%, #F87171 100%)',
    },
    {
      title: 'Interpret Dream',
      description: 'Unlock hidden meanings in your dreams',
      icon: <Bedtime />,
      action: () => navigate('/dreams'),
      gradient: 'linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)',
      premium: true,
    },
  ];

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" sx={{ mb: 1, fontWeight: 600 }}>
            Welcome back, {user?.name?.split(' ')[0] || 'Seeker'}! ✨
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Your cosmic insights and guidance await. What would you like to explore today?
          </Typography>
        </Box>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {stats.map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  cursor: stat.action ? 'pointer' : 'default',
                  transition: 'transform 0.2s ease',
                  '&:hover': {
                    transform: stat.action ? 'translateY(-2px)' : 'none',
                  },
                }}
                onClick={stat.action}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box>
                      <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
                        {stat.premium && !isPremium ? '—' : stat.value}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {stat.title}
                        {stat.premium && !isPremium && (
                          <Chip 
                            label="Premium" 
                            size="small" 
                            sx={{ ml: 1, height: 20 }}
                            color="secondary"
                          />
                        )}
                      </Typography>
                    </Box>
                    <Avatar sx={{ backgroundColor: stat.color, width: 48, height: 48 }}>
                      {stat.icon}
                    </Avatar>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </motion.div>

      <Grid container spacing={4}>
        {/* Quick Actions */}
        <Grid item xs={12} md={8}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
              Quick Actions
            </Typography>
            <Grid container spacing={3}>
              {quickActions.map((action, index) => (
                <Grid item xs={12} md={4} key={index}>
                  <Card
                    sx={{
                      background: action.gradient,
                      cursor: 'pointer',
                      transition: 'transform 0.2s ease',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                      },
                      opacity: action.premium && !isPremium ? 0.6 : 1,
                      position: 'relative',
                    }}
                    onClick={() => {
                      if (action.premium && !isPremium) {
                        navigate('/subscription');
                      } else {
                        action.action();
                      }
                    }}
                  >
                    <CardContent sx={{ textAlign: 'center', py: 3 }}>
                      <Avatar
                        sx={{
                          backgroundColor: 'rgba(255, 255, 255, 0.2)',
                          width: 56,
                          height: 56,
                          mx: 'auto',
                          mb: 2,
                        }}
                      >
                        {action.icon}
                      </Avatar>
                      <Typography variant="h6" sx={{ mb: 1, fontWeight: 600, color: 'white' }}>
                        {action.title}
                        {action.premium && !isPremium && (
                          <Star sx={{ ml: 1, fontSize: 16 }} />
                        )}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                        {action.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </motion.div>
        </Grid>

        {/* Recent Activity */}
        <Grid item xs={12} md={4}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
              Recent Activity
            </Typography>
            <Card
              sx={{
                background: 'rgba(255, 255, 255, 0.02)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              <CardContent>
                {recentActivities.length > 0 ? (
                  recentActivities.map((activity, index) => (
                    <Box
                      key={index}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        mb: index < recentActivities.length - 1 ? 2 : 0,
                      }}
                    >
                      <Avatar
                        sx={{
                          backgroundColor: theme.palette.primary.main,
                          width: 32,
                          height: 32,
                          mr: 2,
                        }}
                      >
                        {activity.icon}
                      </Avatar>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {activity.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {activity.time}
                        </Typography>
                      </Box>
                    </Box>
                  ))
                ) : (
                  <Box sx={{ textAlign: 'center', py: 2 }}>
                    <Timeline sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
                    <Typography variant="body2" color="text.secondary">
                      No recent activity yet.
                      <br />
                      Start exploring to see your journey!
                    </Typography>
                  </Box>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      </Grid>

      {/* Upgrade Banner for Free Users */}
      {!isPremium && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Card
            sx={{
              mt: 4,
              background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(245, 158, 11, 0.1) 100%)',
              border: '1px solid rgba(139, 92, 246, 0.2)',
              cursor: 'pointer',
            }}
            onClick={() => navigate('/subscription')}
          >
            <CardContent sx={{ textAlign: 'center', py: 3 }}>
              <Star sx={{ fontSize: 48, color: theme.palette.secondary.main, mb: 2 }} />
              <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                Unlock Your Full Potential
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Upgrade to Premium for unlimited questions, dream analysis, 
                detailed compatibility reports, and priority support.
              </Typography>
              <Button
                variant="contained"
                sx={{
                  background: 'linear-gradient(45deg, #8B5CF6 30%, #F59E0B 90%)',
                  '&:hover': {
                    background: 'linear-gradient(45deg, #7C3AED 30%, #D97706 90%)',
                  },
                }}
              >
                Upgrade Now
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </Container>
  );
};

export default DashboardPage;