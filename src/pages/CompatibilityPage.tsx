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
  LinearProgress,
  CircularProgress,
  useTheme,
} from '@mui/material';
import {
  Favorite,
  Person,
  Business,
  Chat,
  Psychology,
  Star,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@store/useAppStore';
import { AIService } from '@services/aiService';

const CompatibilityPage: React.FC = () => {
  const theme = useTheme();
  const { user, addCompatibilityAnalysis, compatibilityAnalyses } = useAppStore();
  
  const [partnerName, setPartnerName] = useState('');
  const [partnerBirthDate, setPartnerBirthDate] = useState('');
  const [partnerBirthTime, setPartnerBirthTime] = useState('');
  const [partnerBirthPlace, setPartnerBirthPlace] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState<any>(null);

  const handleAnalyzeCompatibility = async () => {
    if (!partnerName || !partnerBirthDate) return;

    setIsAnalyzing(true);
    
    const partnerData = {
      id: 'partner-temp',
      name: partnerName,
      birthDate: partnerBirthDate,
      birthTime: partnerBirthTime,
      birthPlace: partnerBirthPlace,
    };

    try {
      const analysis = await AIService.analyzeCompatibility(user, partnerData);
      addCompatibilityAnalysis(analysis);
      setCurrentAnalysis(analysis);
    } catch (error) {
      console.error('Error analyzing compatibility:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return theme.palette.success.main;
    if (score >= 60) return theme.palette.warning.main;
    return theme.palette.error.main;
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    return 'Challenging';
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Favorite sx={{ fontSize: 48, color: theme.palette.error.main, mb: 2 }} />
          <Typography variant="h3" sx={{ mb: 2, fontWeight: 600 }}>
            Compatibility Analysis
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Discover your cosmic connection with others
          </Typography>
        </Box>
      </motion.div>

      <Grid container spacing={4}>
        {/* Input Form */}
        <Grid item xs={12} md={6}>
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
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
                  Partner Information
                </Typography>
                
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Partner's Name"
                      value={partnerName}
                      onChange={(e) => setPartnerName(e.target.value)}
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Birth Date"
                      type="date"
                      value={partnerBirthDate}
                      onChange={(e) => setPartnerBirthDate(e.target.value)}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Birth Time (optional)"
                      type="time"
                      value={partnerBirthTime}
                      onChange={(e) => setPartnerBirthTime(e.target.value)}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Birth Place (optional)"
                      value={partnerBirthPlace}
                      onChange={(e) => setPartnerBirthPlace(e.target.value)}
                      placeholder="City, Country"
                    />
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Button
                      fullWidth
                      variant="contained"
                      size="large"
                      onClick={handleAnalyzeCompatibility}
                      disabled={!partnerName || !partnerBirthDate || isAnalyzing}
                      startIcon={isAnalyzing ? <CircularProgress size={20} /> : <Psychology />}
                      sx={{
                        py: 1.5,
                        background: 'linear-gradient(45deg, #EF4444 30%, #F87171 90%)',
                        '&:hover': {
                          background: 'linear-gradient(45deg, #DC2626 30%, #EF4444 90%)',
                        },
                      }}
                    >
                      {isAnalyzing ? 'Analyzing Connection...' : 'Analyze Compatibility'}
                    </Button>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Results */}
        <Grid item xs={12} md={6}>
          <AnimatePresence mode="wait">
            {currentAnalysis ? (
              <motion.div
                key="analysis"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
              >
                <Card
                  sx={{
                    background: 'rgba(255, 255, 255, 0.02)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    mb: 3,
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="h5" sx={{ mb: 3, fontWeight: 600, textAlign: 'center' }}>
                      Compatibility Results
                    </Typography>
                    
                    {/* Overall Score */}
                    <Box sx={{ textAlign: 'center', mb: 4 }}>
                      <Box sx={{ position: 'relative', display: 'inline-flex', mb: 2 }}>
                        <CircularProgress
                          variant="determinate"
                          value={currentAnalysis.overallScore}
                          size={120}
                          thickness={4}
                          sx={{ color: getScoreColor(currentAnalysis.overallScore) }}
                        />
                        <Box
                          sx={{
                            top: 0,
                            left: 0,
                            bottom: 0,
                            right: 0,
                            position: 'absolute',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexDirection: 'column',
                          }}
                        >
                          <Typography variant="h4" sx={{ fontWeight: 700 }}>
                            {currentAnalysis.overallScore}%
                          </Typography>
                        </Box>
                      </Box>
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        {getScoreLabel(currentAnalysis.overallScore)} Match
                      </Typography>
                    </Box>

                    {/* Category Scores */}
                    <Grid container spacing={2} sx={{ mb: 3 }}>
                      <Grid item xs={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                          <Favorite sx={{ mr: 1, fontSize: 20, color: theme.palette.error.main }} />
                          <Typography variant="body2">Romantic</Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={currentAnalysis.categories.romantic}
                          sx={{ height: 8, borderRadius: 4 }}
                        />
                        <Typography variant="caption" color="text.secondary">
                          {currentAnalysis.categories.romantic}%
                        </Typography>
                      </Grid>
                      
                      <Grid item xs={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                          <Person sx={{ mr: 1, fontSize: 20, color: theme.palette.primary.main }} />
                          <Typography variant="body2">Friendship</Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={currentAnalysis.categories.friendship}
                          sx={{ height: 8, borderRadius: 4 }}
                        />
                        <Typography variant="caption" color="text.secondary">
                          {currentAnalysis.categories.friendship}%
                        </Typography>
                      </Grid>
                      
                      <Grid item xs={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                          <Business sx={{ mr: 1, fontSize: 20, color: theme.palette.success.main }} />
                          <Typography variant="body2">Business</Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={currentAnalysis.categories.business}
                          sx={{ height: 8, borderRadius: 4 }}
                        />
                        <Typography variant="caption" color="text.secondary">
                          {currentAnalysis.categories.business}%
                        </Typography>
                      </Grid>
                      
                      <Grid item xs={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                          <Chat sx={{ mr: 1, fontSize: 20, color: theme.palette.warning.main }} />
                          <Typography variant="body2">Communication</Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={currentAnalysis.categories.communication}
                          sx={{ height: 8, borderRadius: 4 }}
                        />
                        <Typography variant="caption" color="text.secondary">
                          {currentAnalysis.categories.communication}%
                        </Typography>
                      </Grid>
                    </Grid>

                    {/* Advice */}
                    <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.6 }}>
                      {currentAnalysis.advice}
                    </Typography>

                    {/* Strengths */}
                    <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 600 }}>
                      💝 Strengths
                    </Typography>
                    {currentAnalysis.strengths.map((strength: string, index: number) => (
                      <Typography key={index} variant="body2" sx={{ mb: 0.5, color: 'success.main' }}>
                        • {strength}
                      </Typography>
                    ))}

                    {/* Challenges */}
                    <Typography variant="subtitle1" sx={{ mb: 1, mt: 2, fontWeight: 600 }}>
                      🚧 Areas to Work On
                    </Typography>
                    {currentAnalysis.challenges.map((challenge: string, index: number) => (
                      <Typography key={index} variant="body2" sx={{ mb: 0.5, color: 'warning.main' }}>
                        • {challenge}
                      </Typography>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            ) : (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Card
                  sx={{
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    textAlign: 'center',
                    py: 6,
                  }}
                >
                  <Favorite sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                  <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
                    Ready to Explore?
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Enter your partner's information to discover your cosmic connection
                  </Typography>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </Grid>
      </Grid>

      {/* Previous Analyses */}
      {compatibilityAnalyses.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Typography variant="h5" sx={{ mb: 3, mt: 6, fontWeight: 600 }}>
            Previous Analyses
          </Typography>
          
          <Grid container spacing={3}>
            {compatibilityAnalyses.slice(-6).reverse().map((analysis, index) => (
              <Grid item xs={12} sm={6} md={4} key={analysis.id}>
                <Card
                  sx={{
                    background: 'rgba(255, 255, 255, 0.02)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    cursor: 'pointer',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      transition: 'transform 0.2s ease',
                    },
                  }}
                  onClick={() => setCurrentAnalysis(analysis)}
                >
                  <CardContent sx={{ textAlign: 'center' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
                      <Avatar sx={{ backgroundColor: theme.palette.primary.main, mr: 1 }}>
                        {user?.name?.charAt(0)}
                      </Avatar>
                      <Favorite sx={{ mx: 1, mt: 1, color: 'error.main' }} />
                      <Avatar sx={{ backgroundColor: theme.palette.secondary.main }}>
                        P
                      </Avatar>
                    </Box>
                    <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                      {analysis.overallScore}%
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {analysis.createdAt.toLocaleDateString()}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </motion.div>
      )}
    </Container>
  );
};

export default CompatibilityPage;