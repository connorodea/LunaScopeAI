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
  Chip,
  Avatar,
  CircularProgress,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useTheme,
} from '@mui/material';
import {
  Psychology,
  Favorite,
  Work,
  SelfImprovement,
  HealthAndSafety,
  AttachMoney,
  AutoAwesome,
  Home,
  Bedtime,
  Send,
  ExpandMore,
  CheckCircle,
  TrendingUp,
  Lightbulb,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { v4 as uuidv4 } from 'uuid';
import { useAppStore } from '@store/useAppStore';
import { AIService } from '@services/aiService';
import { AdviceCategory, AdviceRequest } from '@types/index';

const categories = [
  { value: 'relationships' as AdviceCategory, label: 'Relationships', icon: <Favorite />, color: '#EF4444' },
  { value: 'career' as AdviceCategory, label: 'Career', icon: <Work />, color: '#3B82F6' },
  { value: 'personal-growth' as AdviceCategory, label: 'Personal Growth', icon: <SelfImprovement />, color: '#8B5CF6' },
  { value: 'health' as AdviceCategory, label: 'Health', icon: <HealthAndSafety />, color: '#10B981' },
  { value: 'finance' as AdviceCategory, label: 'Finance', icon: <AttachMoney />, color: '#F59E0B' },
  { value: 'spirituality' as AdviceCategory, label: 'Spirituality', icon: <AutoAwesome />, color: '#6366F1' },
  { value: 'family' as AdviceCategory, label: 'Family', icon: <Home />, color: '#EC4899' },
  { value: 'dreams' as AdviceCategory, label: 'Dreams', icon: <Bedtime />, color: '#06B6D4' },
];

const AdvicePage: React.FC = () => {
  const theme = useTheme();
  const { 
    user, 
    isGeneratingAdvice, 
    setGeneratingAdvice, 
    addAdviceRequest, 
    addAdviceResponse,
    adviceRequests,
    adviceResponses 
  } = useAppStore();

  const [selectedCategory, setSelectedCategory] = useState<AdviceCategory>('relationships');
  const [question, setQuestion] = useState('');
  const [context, setContext] = useState('');

  const handleSubmitQuestion = async () => {
    if (!question.trim()) return;

    const request: AdviceRequest = {
      id: uuidv4(),
      userId: user?.id || '',
      category: selectedCategory,
      question: question.trim(),
      context: context.trim() || undefined,
      createdAt: new Date(),
      priority: 'medium',
    };

    addAdviceRequest(request);
    setGeneratingAdvice(true);

    try {
      const response = await AIService.generateAdvice(request);
      addAdviceResponse(response);
    } catch (error) {
      console.error('Error generating advice:', error);
    } finally {
      setGeneratingAdvice(false);
    }

    setQuestion('');
    setContext('');
  };

  const getRecentAdvice = () => {
    return adviceRequests
      .slice(-5)
      .reverse()
      .map(request => {
        const response = adviceResponses.find(r => r.requestId === request.id);
        return { request, response };
      });
  };

  const getCategoryData = (category: AdviceCategory) => {
    return categories.find(c => c.value === category);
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
          <Psychology sx={{ fontSize: 48, color: theme.palette.primary.main, mb: 2 }} />
          <Typography variant="h3" sx={{ mb: 2, fontWeight: 600 }}>
            AI Life Advisor
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Get personalized guidance powered by AI and astrological wisdom
          </Typography>
        </Box>
      </motion.div>

      <Grid container spacing={4}>
        {/* Ask Question Section */}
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
                <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
                  What's on your mind?
                </Typography>

                {/* Category Selection */}
                <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 500 }}>
                  Choose a category:
                </Typography>
                <Box sx={{ mb: 3 }}>
                  <Grid container spacing={2}>
                    {categories.map((category) => (
                      <Grid item xs={6} sm={4} md={3} key={category.value}>
                        <Chip
                          icon={category.icon}
                          label={category.label}
                          clickable
                          color={selectedCategory === category.value ? 'primary' : 'default'}
                          variant={selectedCategory === category.value ? 'filled' : 'outlined'}
                          sx={{
                            width: '100%',
                            height: 48,
                            '& .MuiChip-icon': {
                              color: selectedCategory === category.value ? 'white' : category.color,
                            },
                            '&:hover': {
                              transform: 'scale(1.02)',
                            },
                          }}
                          onClick={() => setSelectedCategory(category.value)}
                        />
                      </Grid>
                    ))}
                  </Grid>
                </Box>

                {/* Question Input */}
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  label="Your question"
                  placeholder="Ask anything about your life, relationships, career, or personal growth..."
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  sx={{ mb: 3 }}
                />

                {/* Context Input */}
                <TextField
                  fullWidth
                  multiline
                  rows={2}
                  label="Additional context (optional)"
                  placeholder="Provide any additional background that might help with your question..."
                  value={context}
                  onChange={(e) => setContext(e.target.value)}
                  sx={{ mb: 3 }}
                />

                {/* Submit Button */}
                <Box sx={{ textAlign: 'center' }}>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      variant="contained"
                      size="large"
                      onClick={handleSubmitQuestion}
                      disabled={!question.trim() || isGeneratingAdvice}
                      startIcon={isGeneratingAdvice ? <CircularProgress size={20} /> : <Send />}
                      sx={{
                        py: 1.5,
                        px: 4,
                        background: 'linear-gradient(45deg, #8B5CF6 30%, #F59E0B 90%)',
                        '&:hover': {
                          background: 'linear-gradient(45deg, #7C3AED 30%, #D97706 90%)',
                        },
                        '&:disabled': {
                          background: 'rgba(255, 255, 255, 0.1)',
                        },
                      }}
                    >
                      {isGeneratingAdvice ? 'Generating Wisdom...' : 'Get Guidance'}
                    </Button>
                  </motion.div>
                </Box>
              </CardContent>
            </Card>
          </motion.div>

          {/* Recent Advice */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
              Your Recent Guidance
            </Typography>
            
            <AnimatePresence>
              {getRecentAdvice().map(({ request, response }, index) => {
                const categoryData = getCategoryData(request.category);
                
                return (
                  <motion.div
                    key={request.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Accordion
                      sx={{
                        mb: 2,
                        background: 'rgba(255, 255, 255, 0.02)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        '&:before': { display: 'none' },
                      }}
                    >
                      <AccordionSummary expandIcon={<ExpandMore />}>
                        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                          <Avatar
                            sx={{
                              backgroundColor: categoryData?.color,
                              width: 32,
                              height: 32,
                              mr: 2,
                            }}
                          >
                            {categoryData?.icon}
                          </Avatar>
                          <Box sx={{ flexGrow: 1 }}>
                            <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                              {request.question.substring(0, 80)}
                              {request.question.length > 80 && '...'}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {categoryData?.label} • {request.createdAt.toLocaleDateString()}
                            </Typography>
                          </Box>
                          {response && (
                            <CheckCircle sx={{ color: 'success.main', ml: 2 }} />
                          )}
                        </Box>
                      </AccordionSummary>
                      
                      {response && (
                        <AccordionDetails>
                          <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.7 }}>
                            {response.content}
                          </Typography>
                          
                          {response.astrologyInsights && (
                            <Box sx={{ mb: 3 }}>
                              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600, display: 'flex', alignItems: 'center' }}>
                                <AutoAwesome sx={{ mr: 1, fontSize: 18 }} />
                                Astrological Insights
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                {response.astrologyInsights}
                              </Typography>
                            </Box>
                          )}

                          <Grid container spacing={3}>
                            <Grid item xs={12} md={6}>
                              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600, display: 'flex', alignItems: 'center' }}>
                                <CheckCircle sx={{ mr: 1, fontSize: 18 }} />
                                Action Steps
                              </Typography>
                              <List dense>
                                {response.actionSteps.slice(0, 3).map((step, i) => (
                                  <ListItem key={i} sx={{ py: 0.5 }}>
                                    <ListItemIcon sx={{ minWidth: 32 }}>
                                      <TrendingUp sx={{ fontSize: 16, color: 'primary.main' }} />
                                    </ListItemIcon>
                                    <ListItemText 
                                      primary={step}
                                      primaryTypographyProps={{ variant: 'body2' }}
                                    />
                                  </ListItem>
                                ))}
                              </List>
                            </Grid>
                            
                            <Grid item xs={12} md={6}>
                              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600, display: 'flex', alignItems: 'center' }}>
                                <Lightbulb sx={{ mr: 1, fontSize: 18 }} />
                                Related Topics
                              </Typography>
                              <Box>
                                {response.relatedTopics.slice(0, 4).map((topic, i) => (
                                  <Chip
                                    key={i}
                                    label={topic}
                                    size="small"
                                    variant="outlined"
                                    sx={{ mr: 1, mb: 1 }}
                                  />
                                ))}
                              </Box>
                            </Grid>
                          </Grid>
                        </AccordionDetails>
                      )}
                    </Accordion>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {getRecentAdvice().length === 0 && (
              <Card
                sx={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  textAlign: 'center',
                  py: 4,
                }}
              >
                <Psychology sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h6" color="text.secondary">
                  No questions asked yet
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Ask your first question to receive personalized guidance
                </Typography>
              </Card>
            )}
          </motion.div>
        </Grid>

        {/* Sidebar */}
        <Grid item xs={12} md={4}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {/* Tips Card */}
            <Card
              sx={{
                background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(245, 158, 11, 0.1) 100%)',
                border: '1px solid rgba(139, 92, 246, 0.2)',
                mb: 3,
              }}
            >
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                  💡 Tips for Better Guidance
                </Typography>
                <List dense>
                  <ListItem sx={{ py: 0.5 }}>
                    <ListItemText
                      primary="Be specific about your situation"
                      primaryTypographyProps={{ variant: 'body2' }}
                    />
                  </ListItem>
                  <ListItem sx={{ py: 0.5 }}>
                    <ListItemText
                      primary="Include relevant context or background"
                      primaryTypographyProps={{ variant: 'body2' }}
                    />
                  </ListItem>
                  <ListItem sx={{ py: 0.5 }}>
                    <ListItemText
                      primary="Ask open-ended questions for deeper insights"
                      primaryTypographyProps={{ variant: 'body2' }}
                    />
                  </ListItem>
                  <ListItem sx={{ py: 0.5 }}>
                    <ListItemText
                      primary="Trust your intuition when applying advice"
                      primaryTypographyProps={{ variant: 'body2' }}
                    />
                  </ListItem>
                </List>
              </CardContent>
            </Card>

            {/* Stats Card */}
            <Card
              sx={{
                background: 'rgba(255, 255, 255, 0.02)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                  Your Journey
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="body2">Questions Asked</Typography>
                  <Typography variant="h6">{adviceRequests.length}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="body2">Guidance Received</Typography>
                  <Typography variant="h6">{adviceResponses.length}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2">Most Asked Category</Typography>
                  <Typography variant="body2" color="primary.main">
                    {adviceRequests.length > 0 ? 'Relationships' : 'None yet'}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      </Grid>
    </Container>
  );
};

export default AdvicePage;