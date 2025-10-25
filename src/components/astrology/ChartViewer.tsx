import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Grid,
  Chip,
  Divider
} from '@mui/material';
import { motion } from 'framer-motion';
import { Download, Refresh } from '@mui/icons-material';

import { 
  BirthData, 
  ChartRequest, 
  ChartResponse, 
  CHART_THEMES, 
  CHART_LANGUAGES 
} from '@/types/astrology';
import AstrologyApiService from '@/services/astrologyApi';

interface ChartViewerProps {
  birthData: BirthData;
  chartType?: 'natal' | 'transit' | 'solar_return' | 'lunar_return';
  showControls?: boolean;
  height?: string | number;
  onError?: (error: string) => void;
  onSuccess?: (data: ChartResponse) => void;
}

const ChartViewer: React.FC<ChartViewerProps> = ({
  birthData,
  chartType = 'natal',
  showControls = true,
  height = 600,
  onError,
  onSuccess
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [chartData, setChartData] = useState<ChartResponse | null>(null);
  const [theme, setTheme] = useState<string>('classic');
  const [language, setLanguage] = useState<string>('EN');

  const generateChart = async () => {
    try {
      setLoading(true);
      setError(null);

      // Validate birth data
      const validationErrors = AstrologyApiService.validateBirthData(birthData);
      if (validationErrors.length > 0) {
        throw new Error(validationErrors.join(', '));
      }

      const request: ChartRequest = {
        birth_data: birthData,
        chart_type: chartType,
        theme: theme as any,
        language: language as any
      };

      const response = await AstrologyApiService.generateChart(request);
      setChartData(response);
      onSuccess?.(response);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate chart';
      setError(errorMessage);
      onError?.(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const downloadChart = () => {
    if (!chartData?.svg_content) return;

    const blob = new Blob([chartData.svg_content], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${birthData.name}_${chartType}_chart.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    generateChart();
  }, [birthData, chartType, theme, language]);

  const renderSVGChart = () => {
    if (!chartData?.svg_content) return null;

    return (
      <Box
        sx={{
          width: '100%',
          height: height,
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
        dangerouslySetInnerHTML={{ __html: chartData.svg_content }}
      />
    );
  };

  return (
    <Card sx={{ width: '100%', mb: 2 }}>
      <CardContent>
        {/* Header */}
        <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="h5" component="h2" gutterBottom>
              {chartType.charAt(0).toUpperCase() + chartType.slice(1)} Chart
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              {birthData.name}
            </Typography>
            <Box sx={{ mt: 1, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              <Chip 
                label={`${birthData.year}-${birthData.month.toString().padStart(2, '0')}-${birthData.day.toString().padStart(2, '0')}`}
                size="small"
                variant="outlined"
              />
              <Chip 
                label={`${birthData.hour.toString().padStart(2, '0')}:${birthData.minute.toString().padStart(2, '0')}`}
                size="small"
                variant="outlined"
              />
              <Chip 
                label={birthData.city || 'Unknown Location'}
                size="small"
                variant="outlined"
              />
            </Box>
          </Box>
          
          {showControls && (
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              <Button
                startIcon={<Refresh />}
                onClick={generateChart}
                disabled={loading}
                variant="outlined"
                size="small"
              >
                Refresh
              </Button>
              <Button
                startIcon={<Download />}
                onClick={downloadChart}
                disabled={!chartData}
                variant="outlined"
                size="small"
              >
                Download
              </Button>
            </Box>
          )}
        </Box>

        {/* Controls */}
        {showControls && (
          <Box sx={{ mb: 3 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth size="small">
                  <InputLabel>Theme</InputLabel>
                  <Select
                    value={theme}
                    label="Theme"
                    onChange={(e) => setTheme(e.target.value)}
                    disabled={loading}
                  >
                    {CHART_THEMES.map((themeOption) => (
                      <MenuItem key={themeOption.value} value={themeOption.value}>
                        {themeOption.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth size="small">
                  <InputLabel>Language</InputLabel>
                  <Select
                    value={language}
                    label="Language"
                    onChange={(e) => setLanguage(e.target.value)}
                    disabled={loading}
                  >
                    {CHART_LANGUAGES.map((langOption) => (
                      <MenuItem key={langOption.value} value={langOption.value}>
                        {langOption.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </Box>
        )}

        <Divider sx={{ mb: 2 }} />

        {/* Chart Content */}
        <Box sx={{ position: 'relative' }}>
          {loading && (
            <Box
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                bgcolor: 'rgba(255, 255, 255, 0.8)',
                zIndex: 1,
                minHeight: 200
              }}
            >
              <CircularProgress />
            </Box>
          )}

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {!loading && !error && chartData && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              {renderSVGChart()}
            </motion.div>
          )}

          {!loading && !error && !chartData && (
            <Box
              sx={{
                height: 200,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                color: 'text.secondary'
              }}
            >
              <Typography>No chart data available</Typography>
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default ChartViewer;