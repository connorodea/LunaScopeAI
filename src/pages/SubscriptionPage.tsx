import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  useTheme,
} from '@mui/material';
import {
  Star,
  Check,
  Psychology,
  Bedtime,
  Favorite,
  AutoAwesome,
  TrendingUp,
  Support,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@store/useAppStore';

const plans = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    interval: 'forever',
    description: 'Perfect for exploring the basics',
    popular: false,
    features: [
      '5 AI advice questions per month',
      'Basic compatibility analysis',
      'Access to birth chart insights',
      'Community support',
    ],
    limitations: [
      'No dream interpretation',
      'Limited detailed reports',
      'No priority support',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 4.99,
    interval: 'month',
    description: 'Unlock your full cosmic potential',
    popular: true,
    features: [
      'Unlimited AI advice questions',
      'Advanced dream interpretation',
      'Detailed compatibility reports',
      'Personalized daily insights',
      'Advanced birth chart analysis',
      'Priority customer support',
      'Early access to new features',
      'Export reports as PDF',
    ],
    limitations: [],
  },
  {
    id: 'premium-yearly',
    name: 'Premium Yearly',
    price: 39.99,
    interval: 'year',
    description: 'Best value - 2 months free!',
    popular: false,
    features: [
      'Everything in Premium',
      '2 months free (33% savings)',
      'Exclusive yearly member perks',
      'Advanced transit predictions',
      'Personalized video insights',
    ],
    limitations: [],
  },
];

const SubscriptionPage: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { user, setUser } = useAppStore();

  const handleUpgrade = (planId: string) => {
    // In a real app, this would integrate with a payment processor
    if (user && (planId === 'premium' || planId === 'premium-yearly')) {
      setUser({
        ...user,
        subscriptionStatus: 'premium',
        subscriptionExpiry: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year from now
      });
      navigate('/dashboard');
    }
  };

  const getPlanButtonText = (plan: any) => {
    if (plan.id === 'free') {
      return user?.subscriptionStatus === 'free' ? 'Current Plan' : 'Downgrade';
    }
    return user?.subscriptionStatus === 'premium' ? 'Current Plan' : 'Upgrade Now';
  };

  const isPlanCurrent = (plan: any) => {
    if (plan.id === 'free') return user?.subscriptionStatus === 'free';
    return user?.subscriptionStatus === 'premium';
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Star sx={{ fontSize: 48, color: theme.palette.secondary.main, mb: 2 }} />
          <Typography variant="h3" sx={{ mb: 2, fontWeight: 600 }}>
            Unlock Your Cosmic Potential
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
            Choose the plan that's right for your spiritual journey. 
            Upgrade anytime to access premium features and deeper insights.
          </Typography>
        </Box>
      </motion.div>

      {/* Pricing Cards */}
      <Grid container spacing={4} sx={{ mb: 8 }}>
        {plans.map((plan, index) => (
          <Grid item xs={12} md={4} key={plan.id}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card
                sx={{
                  height: '100%',
                  position: 'relative',
                  background: plan.popular 
                    ? 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(245, 158, 11, 0.1) 100%)'
                    : 'rgba(255, 255, 255, 0.02)',
                  backdropFilter: 'blur(10px)',
                  border: plan.popular 
                    ? '2px solid rgba(139, 92, 246, 0.5)'
                    : '1px solid rgba(255, 255, 255, 0.1)',
                  transform: plan.popular ? 'scale(1.05)' : 'scale(1)',
                  transition: 'transform 0.2s ease',
                  '&:hover': {
                    transform: plan.popular ? 'scale(1.07)' : 'scale(1.02)',
                  },
                }}
              >
                {plan.popular && (
                  <Chip
                    label="Most Popular"
                    color="primary"
                    sx={{
                      position: 'absolute',
                      top: -10,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      zIndex: 1,
                    }}
                  />
                )}
                
                <CardContent sx={{ p: 4, textAlign: 'center' }}>
                  <Typography variant="h5" sx={{ mb: 1, fontWeight: 600 }}>
                    {plan.name}
                  </Typography>
                  
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    {plan.description}
                  </Typography>
                  
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="h3" sx={{ fontWeight: 700 }}>
                      ${plan.price}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      per {plan.interval}
                    </Typography>
                  </Box>
                  
                  <Button
                    fullWidth
                    variant={plan.popular ? 'contained' : 'outlined'}
                    size="large"
                    onClick={() => handleUpgrade(plan.id)}
                    disabled={isPlanCurrent(plan)}
                    sx={{
                      mb: 3,
                      py: 1.5,
                      ...(plan.popular && {
                        background: 'linear-gradient(45deg, #8B5CF6 30%, #F59E0B 90%)',
                        '&:hover': {
                          background: 'linear-gradient(45deg, #7C3AED 30%, #D97706 90%)',
                        },
                      }),
                    }}
                  >
                    {getPlanButtonText(plan)}
                  </Button>
                  
                  <List dense>
                    {plan.features.map((feature, i) => (
                      <ListItem key={i} sx={{ py: 0.5 }}>
                        <ListItemIcon sx={{ minWidth: 32 }}>
                          <Check sx={{ fontSize: 16, color: 'success.main' }} />
                        </ListItemIcon>
                        <ListItemText 
                          primary={feature}
                          primaryTypographyProps={{ variant: 'body2' }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* Features Comparison */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Typography variant="h4" sx={{ mb: 4, textAlign: 'center', fontWeight: 600 }}>
          What You Get With Premium
        </Typography>
        
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Card
              sx={{
                background: 'rgba(255, 255, 255, 0.02)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                height: '100%',
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <Psychology sx={{ fontSize: 32, color: theme.palette.primary.main, mr: 2 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Unlimited AI Guidance
                  </Typography>
                </Box>
                <Typography variant="body1" color="text.secondary">
                  Ask unlimited questions and receive personalized advice powered by advanced AI 
                  and astrological wisdom. No monthly limits, no restrictions.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Card
              sx={{
                background: 'rgba(255, 255, 255, 0.02)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                height: '100%',
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <Bedtime sx={{ fontSize: 32, color: theme.palette.info.main, mr: 2 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Dream Interpretation
                  </Typography>
                </Box>
                <Typography variant="body1" color="text.secondary">
                  Unlock the mysteries of your subconscious with detailed dream analysis, 
                  symbol interpretation, and personalized insights.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Card
              sx={{
                background: 'rgba(255, 255, 255, 0.02)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                height: '100%',
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <Favorite sx={{ fontSize: 32, color: theme.palette.error.main, mr: 2 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Advanced Compatibility
                  </Typography>
                </Box>
                <Typography variant="body1" color="text.secondary">
                  Get detailed compatibility reports with actionable insights for relationships, 
                  friendships, and professional partnerships.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Card
              sx={{
                background: 'rgba(255, 255, 255, 0.02)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                height: '100%',
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <Support sx={{ fontSize: 32, color: theme.palette.success.main, mr: 2 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Priority Support
                  </Typography>
                </Box>
                <Typography variant="body1" color="text.secondary">
                  Get priority customer support and early access to new features. 
                  Your questions and feedback matter most.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </motion.div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <Card
          sx={{
            mt: 8,
            background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(245, 158, 11, 0.1) 100%)',
            border: '1px solid rgba(139, 92, 246, 0.2)',
            textAlign: 'center',
          }}
        >
          <CardContent sx={{ py: 6 }}>
            <AutoAwesome sx={{ fontSize: 48, color: theme.palette.secondary.main, mb: 2 }} />
            <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
              Start Your Premium Journey Today
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 600, mx: 'auto' }}>
              Join thousands of users who have transformed their lives with LunaScope AI Premium. 
              Cancel anytime, no questions asked.
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={() => handleUpgrade('premium')}
              disabled={user?.subscriptionStatus === 'premium'}
              sx={{
                py: 1.5,
                px: 4,
                background: 'linear-gradient(45deg, #8B5CF6 30%, #F59E0B 90%)',
                '&:hover': {
                  background: 'linear-gradient(45deg, #7C3AED 30%, #D97706 90%)',
                },
              }}
            >
              {user?.subscriptionStatus === 'premium' ? 'You\'re Premium!' : 'Upgrade to Premium'}
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </Container>
  );
};

export default SubscriptionPage;