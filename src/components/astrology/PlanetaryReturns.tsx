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
  TextField,
  Chip,
  Paper,
  Divider,
  Tabs,
  Tab
} from '@mui/material';
import { WbSunny, NightsStay, DateRange, TrendingUp } from '@mui/icons-material';

import { BirthData, PlanetaryReturnResponse, CHART_THEMES, CHART_LANGUAGES } from '@/types/astrology';
import AstrologyApiService from '@/services/astrologyApi';

interface PlanetaryReturnsProps {
  birthData: BirthData;
  showControls?: boolean;
  onError?: (error: string) => void;
}

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`return-tabpanel-${index}`}
      aria-labelledby={`return-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

const PlanetaryReturns: React.FC<PlanetaryReturnsProps> = ({
  birthData,
  showControls = true,
  onError
}) => {
  const [returnData, setReturnData] = useState<PlanetaryReturnResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [returnType, setReturnType] = useState<'Solar' | 'Lunar'>('Solar');
  const [year, setYear] = useState(new Date().getFullYear());
  const [theme, setTheme] = useState('classic');
  const [language, setLanguage] = useState('EN');
  const [error, setError] = useState<string | null>(null);
  const [tabValue, setTabValue] = useState(0);

  const generateReturn = async () => {
    try {
      setLoading(true);
      setError(null);

      // Validate birth data
      const errors = AstrologyApiService.validateBirthData(birthData);
      if (errors.length > 0) {
        throw new Error(`Birth data errors: ${errors.join(', ')}`);
      }

      const response = await AstrologyApiService.generatePlanetaryReturn({
        birth_data: birthData,
        return_type: returnType,
        year,
        theme,
        language
      });

      setReturnData(response);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate planetary return chart';
      setError(errorMessage);
      onError?.(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Auto-generate when component mounts or key parameters change
  useEffect(() => {
    if (birthData && birthData.name) {
      generateReturn();
    }
  }, [birthData, returnType, year, theme, language]);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
    setReturnType(newValue === 0 ? 'Solar' : 'Lunar');
  };

  const currentYear = new Date().getFullYear();
  const yearOptions = Array.from({ length: 10 }, (_, i) => currentYear - 5 + i);

  return (
    <Box>
      {/* Return Type Tabs */}
      <Paper sx={{ mb: 3 }}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          variant="fullWidth"
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab
            icon={<WbSunny />}
            label="Solar Return"
            id="return-tab-0"
            aria-controls="return-tabpanel-0"
          />
          <Tab
            icon={<NightsStay />}
            label="Lunar Return"
            id="return-tab-1"
            aria-controls="return-tabpanel-1"
          />
        </Tabs>
      </Paper>

      {/* Controls */}
      {showControls && (
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              {returnType} Return Settings
            </Typography>
            
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} sm={3}>
                <FormControl fullWidth size="small">
                  <InputLabel>Year</InputLabel>
                  <Select
                    value={year}
                    label="Year"
                    onChange={(e) => setYear(Number(e.target.value))}
                  >
                    {yearOptions.map((yearOption) => (
                      <MenuItem key={yearOption} value={yearOption}>
                        {yearOption}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid item xs={12} sm={3}>
                <FormControl fullWidth size="small">
                  <InputLabel>Theme</InputLabel>
                  <Select
                    value={theme}
                    label="Theme"
                    onChange={(e) => setTheme(e.target.value)}
                  >
                    {CHART_THEMES.map((theme) => (
                      <MenuItem key={theme.value} value={theme.value}>
                        {theme.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid item xs={12} sm={3}>
                <FormControl fullWidth size="small">
                  <InputLabel>Language</InputLabel>
                  <Select
                    value={language}
                    label="Language"
                    onChange={(e) => setLanguage(e.target.value)}
                  >
                    {CHART_LANGUAGES.map((lang) => (
                      <MenuItem key={lang.value} value={lang.value}>
                        {lang.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid item xs={12} sm={3}>
                <Button
                  variant="contained"
                  onClick={generateReturn}
                  disabled={loading || !birthData?.name}
                  fullWidth
                  startIcon={loading ? <CircularProgress size={20} /> : <TrendingUp />}
                >
                  {loading ? 'Generating...' : 'Generate'}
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

      {/* Return Chart Display */}
      {returnData && (
        <>
          {/* Solar Return Content */}
          <TabPanel value={tabValue} index={0}>
            <Grid container spacing={3}>
              {/* Chart Information */}
              <Grid item xs={12} md={4}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <WbSunny color="primary" />
                      Solar Return Info
                    </Typography>
                    
                    <Divider sx={{ my: 2 }} />
                    
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Chart for:
                      </Typography>
                      <Typography variant="body1" gutterBottom>
                        {returnData.birth_info.name}
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Return Year:
                      </Typography>
                      <Typography variant="body1" gutterBottom>
                        {returnData.return_info.year}
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="subtitle2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <DateRange fontSize="small" />
                        Exact Return Time:
                      </Typography>
                      <Typography variant="body1" gutterBottom>
                        {new Date(returnData.return_info.exact_date).toLocaleString()}
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Location:
                      </Typography>
                      <Typography variant="body1" gutterBottom>
                        {returnData.return_info.location}
                      </Typography>
                    </Box>

                    <Paper sx={{ p: 2, mt: 2, bgcolor: 'background.default' }}>
                      <Typography variant="body2" color="text.secondary">
                        <strong>Solar Returns</strong> occur annually when the Sun returns to its exact natal position. This chart shows themes and influences for the year ahead.
                      </Typography>
                    </Paper>
                  </CardContent>
                </Card>

                {/* Key Planetary Positions */}
                <Card sx={{ mt: 2 }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Key Positions
                    </Typography>
                    
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Sun (☉):
                      </Typography>
                      <Typography variant="body2">
                        {returnData.key_planets.sun.degree}° {returnData.key_planets.sun.sign} in {returnData.key_planets.sun.house}
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Moon (☽):
                      </Typography>
                      <Typography variant="body2">
                        {returnData.key_planets.moon.degree}° {returnData.key_planets.moon.sign} in {returnData.key_planets.moon.house}
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Ascendant (AC):
                      </Typography>
                      <Typography variant="body2">
                        {returnData.key_planets.ascendant.degree}° {returnData.key_planets.ascendant.sign}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              {/* SVG Chart */}
              <Grid item xs={12} md={8}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Solar Return Chart - {returnData.return_info.year}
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
                        dangerouslySetInnerHTML={{ __html: returnData.svg_content }}
                        style={{
                          width: '100%',
                          height: 'auto',
                          maxWidth: '600px'
                        }}
                      />
                    </Box>

                    <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      <Chip
                        label={`${returnData.return_info.type} Return ${returnData.return_info.year}`}
                        color="primary"
                        size="small"
                      />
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
          </TabPanel>

          {/* Lunar Return Content */}
          <TabPanel value={tabValue} index={1}>
            <Grid container spacing={3}>
              {/* Chart Information */}
              <Grid item xs={12} md={4}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <NightsStay color="primary" />
                      Lunar Return Info
                    </Typography>
                    
                    <Divider sx={{ my: 2 }} />
                    
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Chart for:
                      </Typography>
                      <Typography variant="body1" gutterBottom>
                        {returnData.birth_info.name}
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Return Year:
                      </Typography>
                      <Typography variant="body1" gutterBottom>
                        {returnData.return_info.year}
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="subtitle2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <DateRange fontSize="small" />
                        Exact Return Time:
                      </Typography>
                      <Typography variant="body1" gutterBottom>
                        {new Date(returnData.return_info.exact_date).toLocaleString()}
                      </Typography>
                    </Box>

                    <Paper sx={{ p: 2, mt: 2, bgcolor: 'background.default' }}>
                      <Typography variant="body2" color="text.secondary">
                        <strong>Lunar Returns</strong> occur monthly when the Moon returns to its exact natal position. This chart shows themes and influences for the month ahead.
                      </Typography>
                    </Paper>
                  </CardContent>
                </Card>

                {/* Key Planetary Positions for Lunar */}
                <Card sx={{ mt: 2 }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Key Positions
                    </Typography>
                    
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Moon (☽):
                      </Typography>
                      <Typography variant="body2">
                        {returnData.key_planets.moon.degree}° {returnData.key_planets.moon.sign} in {returnData.key_planets.moon.house}
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Sun (☉):
                      </Typography>
                      <Typography variant="body2">
                        {returnData.key_planets.sun.degree}° {returnData.key_planets.sun.sign} in {returnData.key_planets.sun.house}
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Ascendant (AC):
                      </Typography>
                      <Typography variant="body2">
                        {returnData.key_planets.ascendant.degree}° {returnData.key_planets.ascendant.sign}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              {/* SVG Chart for Lunar */}
              <Grid item xs={12} md={8}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Lunar Return Chart - {returnData.return_info.year}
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
                        dangerouslySetInnerHTML={{ __html: returnData.svg_content }}
                        style={{
                          width: '100%',
                          height: 'auto',
                          maxWidth: '600px'
                        }}
                      />
                    </Box>

                    <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      <Chip
                        label={`${returnData.return_info.type} Return ${returnData.return_info.year}`}
                        color="primary"
                        size="small"
                      />
                      <Chip
                        label={`Theme: ${CHART_THEMES.find(t => t.value === theme)?.label}`}
                        size="small"
                        variant="outlined"
                      />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </TabPanel>
        </>
      )}

      {/* Loading State */}
      {loading && !returnData && (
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
                Generating {returnType} Return Chart
              </Typography>
              <Typography variant="body2" color="text.secondary" textAlign="center">
                Calculating precise return moment and creating chart visualization...
              </Typography>
            </Box>
          </CardContent>
        </Card>
      )}

      {/* Empty State */}
      {!loading && !returnData && !error && (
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
              <WbSunny sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                Ready to Generate {returnType} Return
              </Typography>
              <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ mb: 3 }}>
                Select a year and click generate to see your {returnType.toLowerCase()} return chart
              </Typography>
              <Button
                variant="contained"
                onClick={generateReturn}
                disabled={!birthData?.name}
                startIcon={<TrendingUp />}
              >
                Generate {returnType} Return
              </Button>
            </Box>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default PlanetaryReturns;