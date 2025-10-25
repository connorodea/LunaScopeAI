import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Avatar,
  useTheme,
} from '@mui/material';
import {
  Psychology,
  Favorite,
  Bedtime,
  Star,
  TrendingUp,
  AutoAwesome,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@store/useAppStore';

const features = [
  {
    icon: <Psychology />,
    title: 'AI-Powered Advice',
    description: 'Get personalized guidance for life challenges using advanced AI and astrological insights.',
  },
  {
    icon: <Favorite />,
    title: 'Compatibility Analysis',
    description: 'Discover your compatibility with friends, partners, and colleagues through detailed astrological analysis.',
  },
  {
    icon: <Bedtime />,
    title: 'Dream Interpretation',
    description: 'Unlock the hidden meanings in your dreams with our AI-powered interpretation system.',
  },
  {
    icon: <AutoAwesome />,
    title: 'Personal Growth',
    description: 'Receive actionable insights for personal development based on your unique astrological profile.',
  },
];

const testimonials = [
  {
    name: 'Sarah M.',
    text: 'LunaScope AI has been incredibly helpful in navigating my relationships. The compatibility insights are spot-on!',
    rating: 5,
  },
  {
    name: 'Michael R.',
    text: 'The dream analysis feature helped me understand recurring patterns in my life. Truly transformative.',
    rating: 5,
  },
  {
    name: 'Emma L.',
    text: 'I love how the advice is both practical and spiritually insightful. It feels like having a wise friend.',
    rating: 5,
  },
];

const HomePage: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { isAuthenticated } = useAppStore();

  const handleGetStarted = () => {
    if (isAuthenticated) {
      navigate('/dashboard');
    } else {
      navigate('/onboarding');
    }
  };

  return (
    <Box>
      {/* Hero Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Box textAlign="center" sx={{ mb: 8 }}>
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2.5rem', md: '4rem' },
                fontWeight: 700,
                mb: 2,
                background: 'linear-gradient(45deg, #8B5CF6 30%, #F59E0B 90%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Your Personal AI
              <br />
              Life Advisor
            </Typography>
            
            <Typography
              variant="h5"
              sx={{
                mb: 4,
                color: 'text.secondary',
                maxWidth: 600,
                mx: 'auto',
                lineHeight: 1.6,
              }}
            >
              Get personalized guidance for relationships, career, dreams, and personal growth 
              through the power of AI and astrological wisdom.
            </Typography>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="contained"
                size="large"
                onClick={handleGetStarted}
                sx={{
                  py: 1.5,
                  px: 4,
                  fontSize: '1.1rem',
                  background: 'linear-gradient(45deg, #8B5CF6 30%, #F59E0B 90%)',
                  '&:hover': {
                    background: 'linear-gradient(45deg, #7C3AED 30%, #D97706 90%)',
                  },
                }}
              >
                {isAuthenticated ? 'Go to Dashboard' : 'Start Your Journey'}
              </Button>
            </motion.div>
          </Box>
        </motion.div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Typography
            variant="h3"
            textAlign="center"
            sx={{ mb: 6, fontWeight: 600 }}
          >
            Discover Your Path
          </Typography>
          
          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} md={6} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      background: 'rgba(255, 255, 255, 0.02)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        transition: 'transform 0.3s ease',
                      },
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Avatar
                          sx={{
                            backgroundColor: theme.palette.primary.main,
                            mr: 2,
                            width: 48,
                            height: 48,
                          }}
                        >
                          {feature.icon}
                        </Avatar>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                          {feature.title}
                        </Typography>
                      </Box>
                      <Typography variant="body1" color="text.secondary">
                        {feature.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>

        {/* Testimonials Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Typography
            variant="h3"
            textAlign="center"
            sx={{ mb: 6, mt: 10, fontWeight: 600 }}
          >
            What People Are Saying
          </Typography>
          
          <Grid container spacing={4}>
            {testimonials.map((testimonial, index) => (
              <Grid item xs={12} md={4} key={index}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      background: 'rgba(255, 255, 255, 0.02)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                  >
                    <CardContent sx={{ p: 3, textAlign: 'center' }}>
                      <Box sx={{ mb: 2 }}>
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            sx={{ color: theme.palette.secondary.main, fontSize: 20 }}
                          />
                        ))}
                      </Box>
                      <Typography variant="body1" sx={{ mb: 2, fontStyle: 'italic' }}>
                        "{testimonial.text}"
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        - {testimonial.name}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Box
            sx={{
              textAlign: 'center',
              mt: 10,
              py: 6,
              px: 4,
              borderRadius: 4,
              background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(245, 158, 11, 0.1) 100%)',
              border: '1px solid rgba(139, 92, 246, 0.2)',
            }}
          >
            <Typography variant="h4" sx={{ mb: 2, fontWeight: 600 }}>
              Ready to Transform Your Life?
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
              Join thousands who have found clarity and direction with LunaScope AI
            </Typography>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="contained"
                size="large"
                onClick={handleGetStarted}
                sx={{
                  py: 1.5,
                  px: 4,
                  fontSize: '1.1rem',
                  background: 'linear-gradient(45deg, #8B5CF6 30%, #F59E0B 90%)',
                  '&:hover': {
                    background: 'linear-gradient(45deg, #7C3AED 30%, #D97706 90%)',
                  },
                }}
              >
                {isAuthenticated ? 'Continue Your Journey' : 'Get Started Free'}
              </Button>
            </motion.div>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default HomePage;