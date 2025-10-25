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
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  CircularProgress,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  useTheme,
} from '@mui/material';
import {
  Bedtime,
  Add,
  Psychology,
  ExpandMore,
  AutoAwesome,
  Lightbulb,
  TrendingUp,
  Star,
} from '@mui/icons-material';
// Date picker functionality replaced with basic TextField
import { motion, AnimatePresence } from 'framer-motion';
import { v4 as uuidv4 } from 'uuid';
import { useAppStore } from '@store/useAppStore';
import { AIService } from '@services/aiService';
import { Dream } from '@types/index';

const commonEmotions = [
  'Happy', 'Anxious', 'Peaceful', 'Confused', 'Excited', 'Scared', 
  'Sad', 'Angry', 'Curious', 'Loved', 'Lost', 'Powerful'
];

const DreamsPage: React.FC = () => {
  const theme = useTheme();
  const { user, dreams, addDream, updateDream } = useAppStore();
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dreamDate, setDreamDate] = useState<Date | null>(new Date());
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([]);
  const [isInterpreting, setIsInterpreting] = useState<string | null>(null);

  const isPremium = user?.subscriptionStatus === 'premium';

  const handleSaveDream = async () => {
    if (!title.trim() || !description.trim()) return;

    const dream: Dream = {
      id: uuidv4(),
      userId: user?.id || '',
      title: title.trim(),
      description: description.trim(),
      date: dreamDate || new Date(),
      emotions: selectedEmotions,
      symbols: [], // Would be extracted by AI
    };

    addDream(dream);

    if (isPremium) {
      setIsInterpreting(dream.id);
      try {
        const interpretation = await AIService.interpretDream(dream);
        updateDream(dream.id, { interpretation });
      } catch (error) {
        console.error('Error interpreting dream:', error);
      } finally {
        setIsInterpreting(null);
      }
    }

    // Reset form
    setTitle('');
    setDescription('');
    setDreamDate(new Date());
    setSelectedEmotions([]);
  };

  const handleInterpretDream = async (dream: Dream) => {
    if (!isPremium) return;

    setIsInterpreting(dream.id);
    try {
      const interpretation = await AIService.interpretDream(dream);
      updateDream(dream.id, { interpretation });
    } catch (error) {
      console.error('Error interpreting dream:', error);
    } finally {
      setIsInterpreting(null);
    }
  };

  const toggleEmotion = (emotion: string) => {
    setSelectedEmotions(prev => 
      prev.includes(emotion)
        ? prev.filter(e => e !== emotion)
        : [...prev, emotion]
    );
  };

  if (!isPremium) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card
            sx={{
              background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(245, 158, 11, 0.1) 100%)',
              border: '1px solid rgba(139, 92, 246, 0.2)',
              textAlign: 'center',
              py: 8,
            }}
          >
            <Bedtime sx={{ fontSize: 64, color: theme.palette.info.main, mb: 2 }} />
            <Typography variant="h4" sx={{ mb: 2, fontWeight: 600 }}>
              Dream Analysis
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
              Premium Feature
            </Typography>
            <Typography variant="body1" sx={{ mb: 4, maxWidth: 600, mx: 'auto' }}>
              Unlock the mysteries of your subconscious with AI-powered dream interpretation. 
              Our advanced analysis reveals hidden meanings, symbols, and messages from your dreams.
            </Typography>
            <Button
              variant="contained"
              size="large"
              startIcon={<Star />}
              sx={{
                py: 1.5,
                px: 4,
                background: 'linear-gradient(45deg, #8B5CF6 30%, #F59E0B 90%)',
                '&:hover': {
                  background: 'linear-gradient(45deg, #7C3AED 30%, #D97706 90%)',
                },
              }}
            >
              Upgrade to Premium
            </Button>
          </Card>
        </motion.div>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Bedtime sx={{ fontSize: 48, color: theme.palette.info.main, mb: 2 }} />
          <Typography variant="h3" sx={{ mb: 2, fontWeight: 600 }}>
            Dream Analysis
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Unlock the wisdom of your subconscious mind
          </Typography>
        </Box>
      </motion.div>

      <Grid container spacing={4}>
        {/* Add Dream Form */}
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
                  Record Your Dream
                </Typography>
                
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Dream Title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Give your dream a memorable title..."
                    />
                  </Grid>
                  
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Dream Date"
                      type="date"
                      value={dreamDate ? dreamDate.toISOString().split('T')[0] : ''}
                      onChange={(e) => setDreamDate(new Date(e.target.value))}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      multiline
                      rows={6}
                      label="Dream Description"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Describe your dream in as much detail as you can remember. Include people, places, objects, colors, and any other details..."
                    />
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 500 }}>
                      How did the dream make you feel?
                    </Typography>
                    <Box>
                      {commonEmotions.map((emotion) => (
                        <Chip
                          key={emotion}
                          label={emotion}
                          clickable
                          color={selectedEmotions.includes(emotion) ? 'primary' : 'default'}
                          variant={selectedEmotions.includes(emotion) ? 'filled' : 'outlined'}
                          sx={{ mr: 1, mb: 1 }}
                          onClick={() => toggleEmotion(emotion)}
                        />
                      ))}
                    </Box>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Button
                      fullWidth
                      variant="contained"
                      size="large"
                      onClick={handleSaveDream}
                      disabled={!title.trim() || !description.trim()}
                      startIcon={<Add />}
                      sx={{
                        py: 1.5,
                        background: 'linear-gradient(45deg, #3B82F6 30%, #60A5FA 90%)',
                        '&:hover': {
                          background: 'linear-gradient(45deg, #2563EB 30%, #3B82F6 90%)',
                        },
                      }}
                    >
                      Save & Analyze Dream
                    </Button>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Dream Tips */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card
              sx={{
                background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(96, 165, 250, 0.1) 100%)',
                border: '1px solid rgba(59, 130, 246, 0.2)',
                mb: 3,
              }}
            >
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                  💡 Dream Recording Tips
                </Typography>
                <List dense>
                  <ListItem sx={{ py: 0.5 }}>
                    <ListItemText
                      primary="Record dreams immediately upon waking"
                      primaryTypographyProps={{ variant: 'body2' }}
                    />
                  </ListItem>
                  <ListItem sx={{ py: 0.5 }}>
                    <ListItemText
                      primary="Include as many details as possible"
                      primaryTypographyProps={{ variant: 'body2' }}
                    />
                  </ListItem>
                  <ListItem sx={{ py: 0.5 }}>
                    <ListItemText
                      primary="Note colors, emotions, and sensations"
                      primaryTypographyProps={{ variant: 'body2' }}
                    />
                  </ListItem>
                  <ListItem sx={{ py: 0.5 }}>
                    <ListItemText
                      primary="Don't worry about making sense - record everything"
                      primaryTypographyProps={{ variant: 'body2' }}
                    />
                  </ListItem>
                </List>
              </CardContent>
            </Card>

            <Card
              sx={{
                background: 'rgba(255, 255, 255, 0.02)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                  Your Dream Journey
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="body2">Dreams Recorded</Typography>
                  <Typography variant="h6">{dreams.length}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="body2">Dreams Analyzed</Typography>
                  <Typography variant="h6">
                    {dreams.filter(d => d.interpretation).length}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2">This Month</Typography>
                  <Typography variant="body2" color="primary.main">
                    {dreams.filter(d => 
                      new Date(d.date).getMonth() === new Date().getMonth()
                    ).length}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      </Grid>

      {/* Dreams List */}
      {dreams.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Typography variant="h5" sx={{ mb: 3, mt: 6, fontWeight: 600 }}>
            Your Dream Journal
          </Typography>
          
          <AnimatePresence>
            {dreams
              .slice()
              .reverse()
              .map((dream, index) => (
              <motion.div
                key={dream.id}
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
                          backgroundColor: theme.palette.info.main,
                          width: 32,
                          height: 32,
                          mr: 2,
                        }}
                      >
                        <Bedtime />
                      </Avatar>
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                          {dream.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {new Date(dream.date).toLocaleDateString()}
                          {dream.emotions.length > 0 && (
                            <> • {dream.emotions.slice(0, 3).join(', ')}</>
                          )}
                        </Typography>
                      </Box>
                      {isInterpreting === dream.id ? (
                        <CircularProgress size={20} />
                      ) : dream.interpretation ? (
                        <AutoAwesome sx={{ color: 'success.main' }} />
                      ) : (
                        <Button
                          size="small"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleInterpretDream(dream);
                          }}
                          startIcon={<Psychology />}
                        >
                          Analyze
                        </Button>
                      )}
                    </Box>
                  </AccordionSummary>
                  
                  <AccordionDetails>
                    <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.7 }}>
                      {dream.description}
                    </Typography>
                    
                    {dream.emotions.length > 0 && (
                      <Box sx={{ mb: 3 }}>
                        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                          Emotions:
                        </Typography>
                        {dream.emotions.map((emotion) => (
                          <Chip 
                            key={emotion} 
                            label={emotion} 
                            size="small" 
                            sx={{ mr: 1, mb: 1 }} 
                          />
                        ))}
                      </Box>
                    )}

                    {dream.interpretation && (
                      <Box>
                        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                          🔮 Dream Analysis
                        </Typography>
                        
                        {/* Main Themes */}
                        <Box sx={{ mb: 3 }}>
                          <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                            Main Themes:
                          </Typography>
                          {dream.interpretation.mainThemes.map((theme, i) => (
                            <Chip 
                              key={i} 
                              label={theme} 
                              variant="outlined" 
                              sx={{ mr: 1, mb: 1 }} 
                            />
                          ))}
                        </Box>

                        {/* Symbol Meanings */}
                        {dream.interpretation.symbolMeanings.length > 0 && (
                          <Box sx={{ mb: 3 }}>
                            <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                              Symbol Meanings:
                            </Typography>
                            <List dense>
                              {dream.interpretation.symbolMeanings.map((symbolMeaning, i) => (
                                <ListItem key={i} sx={{ py: 0.5 }}>
                                  <ListItemIcon sx={{ minWidth: 32 }}>
                                    <Lightbulb sx={{ fontSize: 16, color: 'warning.main' }} />
                                  </ListItemIcon>
                                  <ListItemText 
                                    primary={`${symbolMeaning.symbol}: ${symbolMeaning.meaning}`}
                                    primaryTypographyProps={{ variant: 'body2' }}
                                  />
                                </ListItem>
                              ))}
                            </List>
                          </Box>
                        )}

                        {/* Emotional Significance */}
                        <Box sx={{ mb: 3 }}>
                          <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                            Emotional Significance:
                          </Typography>
                          <Typography variant="body2">
                            {dream.interpretation.emotionalSignificance}
                          </Typography>
                        </Box>

                        {/* Life Connections */}
                        <Box sx={{ mb: 3 }}>
                          <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                            Life Connections:
                          </Typography>
                          <Typography variant="body2">
                            {dream.interpretation.lifeConnections}
                          </Typography>
                        </Box>

                        {/* Action Items */}
                        <Box>
                          <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                            Reflection Points:
                          </Typography>
                          <List dense>
                            {dream.interpretation.actionItems.map((item, i) => (
                              <ListItem key={i} sx={{ py: 0.5 }}>
                                <ListItemIcon sx={{ minWidth: 32 }}>
                                  <TrendingUp sx={{ fontSize: 16, color: 'primary.main' }} />
                                </ListItemIcon>
                                <ListItemText 
                                  primary={item}
                                  primaryTypographyProps={{ variant: 'body2' }}
                                />
                              </ListItem>
                            ))}
                          </List>
                        </Box>
                      </Box>
                    )}
                  </AccordionDetails>
                </Accordion>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </Container>
  );
};

export default DreamsPage;