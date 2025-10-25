import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Chip,
  LinearProgress,
  Alert,
  CircularProgress,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Button
} from '@mui/material';
import {
  ExpandMore,
  Favorite,
  Group,
  Psychology,
  TrendingUp,
  Warning
} from '@mui/icons-material';
import { motion } from 'framer-motion';

import { 
  BirthData, 
  SynastryRequest, 
  SynastryResponse,
  AstrologicalAspect
} from '@/types/astrology';
import AstrologyApiService from '@/services/astrologyApi';
import AstrologyUtils from '@/utils/astrologyUtils';
import ChartViewer from './ChartViewer';

interface SynastryAnalysisProps {
  person1: BirthData;
  person2: BirthData;
  showChart?: boolean;
}

const SynastryAnalysis: React.FC<SynastryAnalysisProps> = ({
  person1,
  person2,
  showChart = true
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [synastryData, setSynastryData] = useState<SynastryResponse | null>(null);

  const fetchSynastryData = async () => {
    try {
      setLoading(true);
      setError(null);

      const request: SynastryRequest = {
        person1,
        person2,
        theme: 'classic',
        language: 'EN'
      };

      const response = await AstrologyApiService.generateSynastry(request);
      setSynastryData(response);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate synastry analysis';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSynastryData();
  }, [person1, person2]);

  const getCompatibilityLevel = (score: number): { label: string; color: string } => {
    if (score >= 80) return { label: 'Excellent', color: '#4caf50' };
    if (score >= 70) return { label: 'Very Good', color: '#8bc34a' };
    if (score >= 60) return { label: 'Good', color: '#cddc39' };
    if (score >= 50) return { label: 'Moderate', color: '#ffc107' };
    if (score >= 40) return { label: 'Challenging', color: '#ff9800' };
    return { label: 'Difficult', color: '#f44336' };
  };

  const groupAspectsByNature = (aspects: AstrologicalAspect[]) => {
    const harmonious = aspects.filter(a => AstrologyUtils.getAspectNature(a.aspect_type) === 'harmonious');
    const challenging = aspects.filter(a => AstrologyUtils.getAspectNature(a.aspect_type) === 'challenging');
    const neutral = aspects.filter(a => AstrologyUtils.getAspectNature(a.aspect_type) === 'neutral');
    
    return { harmonious, challenging, neutral };
  };

  const renderAspectsList = (aspects: AstrologicalAspect[], title: string, icon: React.ReactNode) => (
    <Accordion>
      <AccordionSummary expandIcon={<ExpandMore />}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {icon}
          <Typography variant="subtitle1">
            {title} ({aspects.length})
          </Typography>
        </Box>
      </AccordionSummary>
      <AccordionDetails>
        <List dense>
          {aspects.map((aspect, index) => (
            <ListItem key={index} divider={index < aspects.length - 1}>
              <ListItemIcon sx={{ minWidth: 40 }}>
                <Typography variant="h6" sx={{ color: aspect.color }}>
                  {AstrologyUtils.getAspectSymbol(aspect.aspect_type)}
                </Typography>
              </ListItemIcon>
              <ListItemText
                primary={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="body2">
                      {AstrologyUtils.getPlanetSymbol(aspect.planet1)} {aspect.planet1.replace(/_/g, ' ')}
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                      {AstrologyUtils.formatAspectName(aspect.aspect_type)}
                    </Typography>
                    <Typography variant="body2">
                      {AstrologyUtils.getPlanetSymbol(aspect.planet2)} {aspect.planet2.replace(/_/g, ' ')}
                    </Typography>
                  </Box>
                }
                secondary={`Orb: ${aspect.orb.toFixed(2)}°`}
              />
            </ListItem>
          ))}
        </List>
      </AccordionDetails>
    </Accordion>
  );

  if (loading) {
    return (
      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', p: 4 }}>
            <Box sx={{ textAlign: 'center' }}>
              <CircularProgress sx={{ mb: 2 }} />
              <Typography variant="body2" color="text.secondary">
                Analyzing compatibility...
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent>
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
          <Button onClick={fetchSynastryData} variant="outlined">
            Try Again
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (!synastryData) {
    return (
      <Card>
        <CardContent>
          <Typography>No synastry data available</Typography>
        </CardContent>
      </Card>
    );
  }

  const compatibility = getCompatibilityLevel(synastryData.compatibility_summary.overall_score);
  const { harmonious, challenging, neutral } = groupAspectsByNature(synastryData.aspects);

  return (
    <Box sx={{ width: '100%' }}>
      {/* Header */}
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Synastry Analysis
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" gutterBottom>
            {person1.name} & {person2.name}
          </Typography>
          
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="text.secondary">Person 1</Typography>
              <Typography variant="body1">{person1.name}</Typography>
              <Typography variant="body2">
                {person1.year}-{person1.month.toString().padStart(2, '0')}-{person1.day.toString().padStart(2, '0')} • {person1.city}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="text.secondary">Person 2</Typography>
              <Typography variant="body1">{person2.name}</Typography>
              <Typography variant="body2">
                {person2.year}-{person2.month.toString().padStart(2, '0')}-{person2.day.toString().padStart(2, '0')} • {person2.city}
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Compatibility Score */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Overall Compatibility
            </Typography>
            
            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                <Typography variant="h4" sx={{ color: compatibility.color, fontWeight: 'bold' }}>
                  {synastryData.compatibility_summary.overall_score.toFixed(1)}%
                </Typography>
                <Chip 
                  label={compatibility.label} 
                  sx={{ 
                    bgcolor: compatibility.color, 
                    color: 'white',
                    fontWeight: 'bold'
                  }} 
                />
              </Box>
              <LinearProgress 
                variant="determinate" 
                value={synastryData.compatibility_summary.overall_score} 
                sx={{ 
                  height: 8, 
                  borderRadius: 4,
                  bgcolor: 'grey.200',
                  '& .MuiLinearProgress-bar': {
                    bgcolor: compatibility.color
                  }
                }}
              />
            </Box>

            <Grid container spacing={2}>
              <Grid item xs={6} sm={3}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" color="success.main">
                    {synastryData.compatibility_summary.harmonious_aspects}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Harmonious
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" color="warning.main">
                    {synastryData.compatibility_summary.challenging_aspects}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Challenging
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" color="primary.main">
                    {synastryData.compatibility_summary.total_aspects}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Aspects
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" color="secondary.main">
                    {((synastryData.compatibility_summary.harmonious_aspects / synastryData.compatibility_summary.total_aspects) * 100).toFixed(0)}%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Harmony Ratio
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </motion.div>

      {/* Aspects Analysis */}
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Astrological Aspects
          </Typography>
          
          <Box sx={{ mb: 2 }}>
            {renderAspectsList(harmonious, 'Harmonious Aspects', <Favorite color="success" />)}
            {renderAspectsList(challenging, 'Challenging Aspects', <Warning color="warning" />)}
            {neutral.length > 0 && renderAspectsList(neutral, 'Neutral Aspects', <Psychology color="primary" />)}
          </Box>
        </CardContent>
      </Card>

      {/* Synastry Chart */}
      {showChart && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Synastry Chart
              </Typography>
              <Divider sx={{ mb: 2 }} />
              
              <Box
                sx={{
                  width: '100%',
                  height: 600,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  '& svg': {
                    maxWidth: '100%',
                    maxHeight: '100%',
                    height: 'auto',
                    width: 'auto'
                  }
                }}
                dangerouslySetInnerHTML={{ __html: synastryData.svg_content }}
              />
            </CardContent>
          </Card>
        </motion.div>
      )}
    </Box>
  );
};

export default SynastryAnalysis;