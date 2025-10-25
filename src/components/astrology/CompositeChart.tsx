import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  CircularProgress,
  Alert,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Paper,
  Divider
} from '@mui/material';
import { Timeline, People, DateRange } from '@mui/icons-material';

import { BirthData, CompositeResponse, CHART_THEMES, CHART_LANGUAGES } from '@/types/astrology';
import AstrologyApiService from '@/services/astrologyApi';

interface CompositeChartProps {
  person1: BirthData;
  person2: BirthData;
  showControls?: boolean;
  onError?: (error: string) => void;
}

const CompositeChart: React.FC<CompositeChartProps> = ({
  person1,
  person2,
  showControls = true,
  onError
}) => {
  const [compositeData, setCompositeData] = useState<CompositeResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState('classic');
  const [language, setLanguage] = useState('EN');
  const [error, setError] = useState<string | null>(null);

  const generateComposite = async () => {
    try {
      setLoading(true);
      setError(null);

      // Validate birth data
      const person1Errors = AstrologyApiService.validateBirthData(person1);
      const person2Errors = AstrologyApiService.validateBirthData(person2);
      
      if (person1Errors.length > 0) {
        throw new Error(`Person 1 data errors: ${person1Errors.join(', ')}`);
      }
      
      if (person2Errors.length > 0) {
        throw new Error(`Person 2 data errors: ${person2Errors.join(', ')}`);
      }

      const response = await AstrologyApiService.generateComposite({
        person1,
        person2,
        theme,
        language
      });

      setCompositeData(response);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate composite chart';
      setError(errorMessage);
      onError?.(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Auto-generate when component mounts and data is valid
  useEffect(() => {
    if (person1 && person2 && person1.name && person2.name) {
      generateComposite();
    }
  }, [person1, person2, theme, language]);

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme);
  };

  const handleLanguageChange = (newLanguage: string) => {
    setLanguage(newLanguage);
  };

  return (
    <Box>
      {/* Controls */}
      {showControls && (
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Composite Chart Settings
            </Typography>
            
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} sm={4}>
                <FormControl fullWidth size="small">
                  <InputLabel>Theme</InputLabel>
                  <Select
                    value={theme}
                    label="Theme"
                    onChange={(e) => handleThemeChange(e.target.value)}
                  >
                    {CHART_THEMES.map((theme) => (
                      <MenuItem key={theme.value} value={theme.value}>
                        {theme.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid item xs={12} sm={4}>
                <FormControl fullWidth size="small">
                  <InputLabel>Language</InputLabel>
                  <Select
                    value={language}
                    label="Language"
                    onChange={(e) => handleLanguageChange(e.target.value)}
                  >
                    {CHART_LANGUAGES.map((lang) => (
                      <MenuItem key={lang.value} value={lang.value}>
                        {lang.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid item xs={12} sm={4}>
                <Button
                  variant="contained"
                  onClick={generateComposite}
                  disabled={loading || !person1?.name || !person2?.name}
                  fullWidth
                  startIcon={loading ? <CircularProgress size={20} /> : <Timeline />}
                >
                  {loading ? 'Generating...' : 'Regenerate Chart'}
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      )}

      {/* Error Display */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Composite Chart Display */}
      {compositeData && (
        <Grid container spacing={3}>
          {/* Chart Information */}
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <People color="primary" />
                  Composite Chart Info
                </Typography>
                
                <Divider sx={{ my: 2 }} />
                
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Relationship Between:
                  </Typography>
                  <Typography variant="body1" gutterBottom>
                    {person1.name} & {person2.name}
                  </Typography>
                </Box>

                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Composite Name:
                  </Typography>
                  <Typography variant="body1" gutterBottom>
                    {compositeData.composite_info.name}
                  </Typography>
                </Box>

                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <DateRange fontSize="small" />
                    Midpoint Date:
                  </Typography>
                  <Typography variant="body1" gutterBottom>
                    {new Date(compositeData.composite_info.date).toLocaleDateString()}
                  </Typography>
                </Box>

                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Midpoint Location:
                  </Typography>
                  <Typography variant="body1" gutterBottom>
                    {compositeData.composite_info.location}
                  </Typography>
                </Box>

                <Paper sx={{ p: 2, mt: 2, bgcolor: 'background.default' }}>
                  <Typography variant="body2" color="text.secondary">
                    <strong>About Composite Charts:</strong> This chart represents the midpoint between two individuals' birth charts, showing the essence of the relationship itself rather than how the individuals interact.
                  </Typography>
                </Paper>
              </CardContent>
            </Card>
          </Grid>

          {/* SVG Chart */}
          <Grid item xs={12} md={8}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Composite Chart Visualization
                </Typography>
                
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    minHeight: '400px',
                    bgcolor: 'background.default',
                    borderRadius: 1,
                    overflow: 'auto'
                  }}
                >
                  <div
                    dangerouslySetInnerHTML={{ __html: compositeData.svg_content }}
                    style={{
                      width: '100%',
                      height: 'auto',
                      maxWidth: '600px'
                    }}
                  />
                </Box>

                <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  <Chip
                    label={`Theme: ${CHART_THEMES.find(t => t.value === theme)?.label}`}
                    size="small"
                    variant="outlined"
                  />
                  <Chip
                    label={`Language: ${CHART_LANGUAGES.find(l => l.value === language)?.label}`}
                    size="small"
                    variant="outlined"
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* Loading State */}
      {loading && !compositeData && (
        <Card>
          <CardContent>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                py: 6
              }}
            >
              <CircularProgress size={60} sx={{ mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                Generating Composite Chart
              </Typography>
              <Typography variant="body2" color="text.secondary" textAlign="center">
                Calculating midpoint positions and creating chart visualization...
              </Typography>
            </Box>
          </CardContent>
        </Card>
      )}

      {/* Empty State */}
      {!loading && !compositeData && !error && (
        <Card>
          <CardContent>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                py: 6
              }}
            >
              <People sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                Ready to Generate Composite Chart
              </Typography>
              <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ mb: 3 }}>
                Please ensure both birth data forms are complete, then click "Generate Composite Chart"
              </Typography>
              <Button
                variant="contained"
                onClick={generateComposite}
                disabled={!person1?.name || !person2?.name}
                startIcon={<Timeline />}
              >
                Generate Composite Chart
              </Button>
            </Box>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default CompositeChart;