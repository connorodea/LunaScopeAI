import React, { useState } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Stepper,
  Step,
  StepLabel,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Grid,
  Autocomplete,
  FormControlLabel,
  Checkbox,
  useTheme,
} from '@mui/material';
// Date and time picker functionality replaced with basic TextField
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import { useAppStore } from '@store/useAppStore';
import { OnboardingFormData, AdviceCategory, User } from '@types/index';

const steps = ['Personal Info', 'Birth Details', 'Interests', 'Complete'];

const adviceCategories: { value: AdviceCategory; label: string }[] = [
  { value: 'relationships', label: 'Relationships & Love' },
  { value: 'career', label: 'Career & Success' },
  { value: 'personal-growth', label: 'Personal Growth' },
  { value: 'health', label: 'Health & Wellness' },
  { value: 'finance', label: 'Finance & Money' },
  { value: 'spirituality', label: 'Spirituality' },
  { value: 'family', label: 'Family & Home' },
  { value: 'dreams', label: 'Dreams & Subconscious' },
];

// Mock city data - in a real app, this would come from an API
const cities = [
  'New York, NY, USA',
  'Los Angeles, CA, USA',
  'Chicago, IL, USA',
  'Houston, TX, USA',
  'Phoenix, AZ, USA',
  'Philadelphia, PA, USA',
  'San Antonio, TX, USA',
  'San Diego, CA, USA',
  'Dallas, TX, USA',
  'San Jose, CA, USA',
  'London, UK',
  'Paris, France',
  'Tokyo, Japan',
  'Sydney, Australia',
  'Toronto, Canada',
];

const OnboardingPage: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { setUser, setAuthenticated, setSidebarOpen } = useAppStore();
  
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState<OnboardingFormData>({
    name: '',
    email: '',
    birthDate: '',
    birthTime: '',
    birthCity: '',
    birthCountry: '',
    interests: [],
    agreeToTerms: false,
  });

  const handleNext = () => {
    if (activeStep === steps.length - 1) {
      handleComplete();
    } else {
      setActiveStep((prevActiveStep) => prevActiveStep + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleComplete = () => {
    // Create user object
    const user: User = {
      id: uuidv4(),
      name: formData.name,
      email: formData.email,
      birthDate: new Date(formData.birthDate),
      birthTime: formData.birthTime,
      birthLocation: {
        city: formData.birthCity.split(',')[0],
        country: formData.birthCountry,
        latitude: 40.7128, // Mock coordinates - would be fetched in real app
        longitude: -74.0060,
        timezone: 'America/New_York',
      },
      subscriptionStatus: 'free',
      createdAt: new Date(),
      preferences: {
        notifications: true,
        theme: 'auto',
        language: 'en',
        adviceCategories: formData.interests,
      },
    };

    setUser(user);
    setAuthenticated(true);
    setSidebarOpen(true);
    navigate('/dashboard');
  };

  const isStepValid = (step: number): boolean => {
    switch (step) {
      case 0:
        return formData.name.length > 0 && formData.email.length > 0;
      case 1:
        return formData.birthDate.length > 0 && formData.birthTime.length > 0 && formData.birthCity.length > 0;
      case 2:
        return formData.interests.length > 0 && formData.agreeToTerms;
      default:
        return true;
    }
  };

  const renderStepContent = (step: number) => {
    switch (step) {
      case 0:
        return (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
              Let's get to know you
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Email Address"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  variant="outlined"
                />
              </Grid>
            </Grid>
          </motion.div>
        );

      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
              Birth Information
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              We need your birth details to create your personalized astrological profile.
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Birth Date"
                  type="date"
                  value={formData.birthDate ? formData.birthDate.split('T')[0] : ''}
                  onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Birth Time"
                  type="time"
                  value={formData.birthTime || ''}
                  onChange={(e) => setFormData({ ...formData, birthTime: e.target.value })}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12}>
                <Autocomplete
                  options={cities}
                  value={formData.birthCity}
                  onChange={(_, value) => 
                    setFormData({ 
                      ...formData, 
                      birthCity: value || '',
                      birthCountry: value?.split(', ').pop() || '',
                    })
                  }
                  renderInput={(params) => (
                    <TextField {...params} label="Birth City" fullWidth />
                  )}
                />
              </Grid>
            </Grid>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
              What interests you most?
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Select the areas where you'd like personalized guidance and advice.
            </Typography>
            <Grid container spacing={2} sx={{ mb: 4 }}>
              {adviceCategories.map((category) => (
                <Grid item xs={12} sm={6} md={4} key={category.value}>
                  <Chip
                    label={category.label}
                    clickable
                    color={formData.interests.includes(category.value) ? 'primary' : 'default'}
                    variant={formData.interests.includes(category.value) ? 'filled' : 'outlined'}
                    sx={{ 
                      width: '100%', 
                      height: 48,
                      '&:hover': {
                        transform: 'scale(1.02)',
                      },
                    }}
                    onClick={() => {
                      const interests = formData.interests.includes(category.value)
                        ? formData.interests.filter(i => i !== category.value)
                        : [...formData.interests, category.value];
                      setFormData({ ...formData, interests });
                    }}
                  />
                </Grid>
              ))}
            </Grid>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.agreeToTerms}
                  onChange={(e) => setFormData({ ...formData, agreeToTerms: e.target.checked })}
                />
              }
              label="I agree to the Terms of Service and Privacy Policy"
            />
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Box textAlign="center">
              <Typography variant="h4" sx={{ mb: 2, fontWeight: 600 }}>
                Welcome to LunaScope AI!
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
                Your personalized cosmic journey begins now.
              </Typography>
              <Box
                sx={{
                  p: 4,
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(245, 158, 11, 0.1) 100%)',
                  border: '1px solid rgba(139, 92, 246, 0.2)',
                  mb: 4,
                }}
              >
                <Typography variant="body1" sx={{ mb: 2 }}>
                  <strong>What's next?</strong>
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  • Explore your personalized dashboard<br />
                  • Ask your first AI-powered question<br />
                  • Discover compatibility with others<br />
                  • Analyze your dreams and symbols
                </Typography>
              </Box>
            </Box>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper
        elevation={0}
        sx={{
          p: 4,
          background: 'rgba(255, 255, 255, 0.02)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: 3,
        }}
      >
        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <Box sx={{ minHeight: 400 }}>
          <AnimatePresence mode="wait">
            {renderStepContent(activeStep)}
          </AnimatePresence>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
          <Button
            disabled={activeStep === 0}
            onClick={handleBack}
            sx={{ visibility: activeStep === 0 ? 'hidden' : 'visible' }}
          >
            Back
          </Button>
          
          <Button
            variant="contained"
            onClick={handleNext}
            disabled={!isStepValid(activeStep)}
            sx={{
              background: isStepValid(activeStep) 
                ? 'linear-gradient(45deg, #8B5CF6 30%, #F59E0B 90%)'
                : undefined,
            }}
          >
            {activeStep === steps.length - 1 ? 'Complete Setup' : 'Next'}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default OnboardingPage;