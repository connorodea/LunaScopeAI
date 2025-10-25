import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  Avatar,
  Chip,
  Switch,
  FormControlLabel,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  useTheme,
} from '@mui/material';
import {
  Person,
  Edit,
  Save,
  Cancel,
  Star,
  Notifications,
  Palette,
  Language,
} from '@mui/icons-material';
// Date picker functionality replaced with basic TextField
import { motion } from 'framer-motion';
import { useAppStore } from '@store/useAppStore';

const ProfilePage: React.FC = () => {
  const theme = useTheme();
  const { user, setUser } = useAppStore();
  
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    birthDate: user?.birthDate || new Date(),
    birthTime: user?.birthTime || '',
    birthCity: user?.birthLocation?.city || '',
    birthCountry: user?.birthLocation?.country || '',
    notifications: user?.preferences?.notifications ?? true,
    theme: user?.preferences?.theme || 'auto',
    language: user?.preferences?.language || 'en',
  });

  const handleSave = () => {
    if (user) {
      setUser({
        ...user,
        name: formData.name,
        email: formData.email,
        birthDate: formData.birthDate,
        birthTime: formData.birthTime,
        birthLocation: {
          ...user.birthLocation,
          city: formData.birthCity,
          country: formData.birthCountry,
        },
        preferences: {
          ...user.preferences,
          notifications: formData.notifications,
          theme: formData.theme as 'light' | 'dark' | 'auto',
          language: formData.language,
        },
      });
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      birthDate: user?.birthDate || new Date(),
      birthTime: user?.birthTime || '',
      birthCity: user?.birthLocation?.city || '',
      birthCountry: user?.birthLocation?.country || '',
      notifications: user?.preferences?.notifications ?? true,
      theme: user?.preferences?.theme || 'auto',
      language: user?.preferences?.language || 'en',
    });
    setIsEditing(false);
  };

  const isPremium = user?.subscriptionStatus === 'premium';

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Avatar
            sx={{
              width: 100,
              height: 100,
              bgcolor: theme.palette.primary.main,
              fontSize: '2rem',
              mx: 'auto',
              mb: 2,
            }}
          >
            {user?.name?.charAt(0).toUpperCase()}
          </Avatar>
          <Typography variant="h4" sx={{ mb: 1, fontWeight: 600 }}>
            {user?.name}
          </Typography>
          <Chip
            label={isPremium ? 'Premium Member' : 'Free Member'}
            color={isPremium ? 'primary' : 'default'}
            icon={isPremium ? <Star /> : undefined}
          />
        </Box>
      </motion.div>

      <Grid container spacing={4}>
        {/* Personal Information */}
        <Grid item xs={12} md={8}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card
              sx={{
                background: 'rgba(255, 255, 255, 0.02)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                mb: 4,
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Personal Information
                  </Typography>
                  {!isEditing ? (
                    <Button
                      startIcon={<Edit />}
                      onClick={() => setIsEditing(true)}
                    >
                      Edit
                    </Button>
                  ) : (
                    <Box>
                      <Button
                        startIcon={<Save />}
                        onClick={handleSave}
                        sx={{ mr: 1 }}
                        variant="contained"
                      >
                        Save
                      </Button>
                      <Button
                        startIcon={<Cancel />}
                        onClick={handleCancel}
                      >
                        Cancel
                      </Button>
                    </Box>
                  )}
                </Box>
                
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Full Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      disabled={!isEditing}
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      disabled={!isEditing}
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Birth Date"
                      type="date"
                      value={formData.birthDate ? formData.birthDate.toISOString().split('T')[0] : ''}
                      onChange={(e) => setFormData({ ...formData, birthDate: new Date(e.target.value) })}
                      disabled={!isEditing}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Birth Time"
                      type="time"
                      value={formData.birthTime}
                      onChange={(e) => setFormData({ ...formData, birthTime: e.target.value })}
                      disabled={!isEditing}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Birth City"
                      value={formData.birthCity}
                      onChange={(e) => setFormData({ ...formData, birthCity: e.target.value })}
                      disabled={!isEditing}
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Birth Country"
                      value={formData.birthCountry}
                      onChange={(e) => setFormData({ ...formData, birthCountry: e.target.value })}
                      disabled={!isEditing}
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </motion.div>

          {/* Preferences */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card
              sx={{
                background: 'rgba(255, 255, 255, 0.02)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
                  Preferences
                </Typography>
                
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={formData.notifications}
                          onChange={(e) => setFormData({ ...formData, notifications: e.target.checked })}
                          disabled={!isEditing}
                        />
                      }
                      label={
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Notifications sx={{ mr: 1, fontSize: 20 }} />
                          Enable Notifications
                        </Box>
                      }
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth disabled={!isEditing}>
                      <InputLabel>Theme</InputLabel>
                      <Select
                        value={formData.theme}
                        label="Theme"
                        onChange={(e) => setFormData({ ...formData, theme: e.target.value })}
                        startAdornment={<Palette sx={{ mr: 1, fontSize: 20 }} />}
                      >
                        <MenuItem value="light">Light</MenuItem>
                        <MenuItem value="dark">Dark</MenuItem>
                        <MenuItem value="auto">Auto</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth disabled={!isEditing}>
                      <InputLabel>Language</InputLabel>
                      <Select
                        value={formData.language}
                        label="Language"
                        onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                        startAdornment={<Language sx={{ mr: 1, fontSize: 20 }} />}
                      >
                        <MenuItem value="en">English</MenuItem>
                        <MenuItem value="es">Español</MenuItem>
                        <MenuItem value="fr">Français</MenuItem>
                        <MenuItem value="de">Deutsch</MenuItem>
                        <MenuItem value="it">Italiano</MenuItem>
                        <MenuItem value="pt">Português</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Account Summary */}
        <Grid item xs={12} md={4}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card
              sx={{
                background: 'rgba(255, 255, 255, 0.02)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                mb: 3,
              }}
            >
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                  Account Summary
                </Typography>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="body2">Member Since</Typography>
                  <Typography variant="body2">
                    {user?.createdAt.toLocaleDateString()}
                  </Typography>
                </Box>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="body2">Subscription</Typography>
                  <Chip
                    label={isPremium ? 'Premium' : 'Free'}
                    size="small"
                    color={isPremium ? 'primary' : 'default'}
                  />
                </Box>
                
                {isPremium && user?.subscriptionExpiry && (
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Typography variant="body2">Expires</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {user.subscriptionExpiry.toLocaleDateString()}
                    </Typography>
                  </Box>
                )}
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2">Interests</Typography>
                  <Typography variant="body2">
                    {user?.preferences?.adviceCategories?.length || 0} topics
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </motion.div>

          {/* Astrological Profile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card
              sx={{
                background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(245, 158, 11, 0.1) 100%)',
                border: '1px solid rgba(139, 92, 246, 0.2)',
              }}
            >
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                  🌟 Astrological Profile
                </Typography>
                
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Based on your birth information, we've created your personalized 
                  cosmic profile for accurate insights and guidance.
                </Typography>
                
                <Typography variant="body2" sx={{ mb: 1 }}>
                  <strong>Birth Location:</strong> {user?.birthLocation?.city}, {user?.birthLocation?.country}
                </Typography>
                
                <Typography variant="body2" sx={{ mb: 1 }}>
                  <strong>Birth Time:</strong> {user?.birthTime || 'Not specified'}
                </Typography>
                
                <Typography variant="body2">
                  <strong>Timezone:</strong> {user?.birthLocation?.timezone}
                </Typography>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ProfilePage;