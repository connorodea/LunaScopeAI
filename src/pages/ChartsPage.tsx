import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Tabs,
  Tab,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Alert,
  Chip,
  Paper
} from '@mui/material';
import { motion } from 'framer-motion';
import {
  AccountCircle,
  Timeline,
  Favorite,
  GroupWork,
  CalendarToday,
  WbSunny
} from '@mui/icons-material';

import { useAppStore } from '@store/useAppStore';
import { BirthData } from '@/types/astrology';
import AstrologyApiService from '@/services/astrologyApi';
import ChartViewer from '@components/astrology/ChartViewer';
import PlanetaryData from '@components/astrology/PlanetaryData';
import SynastryAnalysis from '@components/astrology/SynastryAnalysis';
import CompositeChart from '@components/astrology/CompositeChart';
import PlanetaryReturns from '@components/astrology/PlanetaryReturns';
import AstrologyErrorBoundary from '@components/error/AstrologyErrorBoundary';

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
      id={`chart-tabpanel-${index}`}
      aria-labelledby={`chart-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

const ChartsPage: React.FC = () => {
  const { user } = useAppStore();
  const [tabValue, setTabValue] = useState(0);
  const [birthData, setBirthData] = useState<BirthData | null>(null);
  const [partner2Data, setPartner2Data] = useState<BirthData | null>(null);
  const [transitDate, setTransitDate] = useState<Date>(new Date());
  const [error, setError] = useState<string | null>(null);

  // Initialize birth data from user profile
  useEffect(() => {
    if (user) {
      try {
        const userBirthData = AstrologyApiService.createBirthDataFromUser(user);
        setBirthData(userBirthData);
      } catch (err) {
        setError('Unable to load your birth data. Please check your profile.');
      }
    }
  }, [user]);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
    setError(null);
  };

  const renderBirthDataForm = (
    data: BirthData | null,
    onChange: (data: BirthData) => void,
    title: string
  ) => (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {title}
        </Typography>
        
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Name"
              value={data?.name || ''}
              onChange={(e) => onChange({ ...data!, name: e.target.value })}
              size="small"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="City"
              value={data?.city || ''}
              onChange={(e) => onChange({ ...data!, city: e.target.value })}
              size="small"
            />
          </Grid>
          
          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              label="Year"
              type="number"
              value={data?.year || ''}
              onChange={(e) => onChange({ ...data!, year: parseInt(e.target.value) })}
              size="small"
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              label="Month"
              type="number"
              inputProps={{ min: 1, max: 12 }}
              value={data?.month || ''}
              onChange={(e) => onChange({ ...data!, month: parseInt(e.target.value) })}
              size="small"
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              label="Day"
              type="number"
              inputProps={{ min: 1, max: 31 }}
              value={data?.day || ''}
              onChange={(e) => onChange({ ...data!, day: parseInt(e.target.value) })}
              size="small"
            />
          </Grid>
          
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Hour (24h)"
              type="number"
              inputProps={{ min: 0, max: 23 }}
              value={data?.hour || ''}
              onChange={(e) => onChange({ ...data!, hour: parseInt(e.target.value) })}
              size="small"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Minute"
              type="number"
              inputProps={{ min: 0, max: 59 }}
              value={data?.minute || ''}
              onChange={(e) => onChange({ ...data!, minute: parseInt(e.target.value) })}
              size="small"
            />
          </Grid>
          
          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              label="Latitude"
              type="number"
              inputProps={{ step: 0.0001 }}
              value={data?.latitude || ''}
              onChange={(e) => onChange({ ...data!, latitude: parseFloat(e.target.value) })}
              size="small"
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              label="Longitude"
              type="number"
              inputProps={{ step: 0.0001 }}
              value={data?.longitude || ''}
              onChange={(e) => onChange({ ...data!, longitude: parseFloat(e.target.value) })}
              size="small"
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              label="Timezone"
              value={data?.timezone || ''}
              onChange={(e) => onChange({ ...data!, timezone: e.target.value })}
              placeholder="e.g., America/New_York"
              size="small"
            />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );

  if (!user) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="warning">
          Please log in to access your astrological charts.
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <AstrologyErrorBoundary>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
        <Typography variant="h3" component="h1" gutterBottom>
          Astrological Charts
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
          Explore your natal chart, transits, and relationship compatibility
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <Paper sx={{ mb: 3 }}>
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            sx={{ borderBottom: 1, borderColor: 'divider' }}
          >
            <Tab
              icon={<AccountCircle />}
              label="Natal Chart"
              id="chart-tab-0"
              aria-controls="chart-tabpanel-0"
            />
            <Tab
              icon={<Timeline />}
              label="Planetary Data"
              id="chart-tab-1"
              aria-controls="chart-tabpanel-1"
            />
            <Tab
              icon={<CalendarToday />}
              label="Current Transits"
              id="chart-tab-2"
              aria-controls="chart-tabpanel-2"
            />
            <Tab
              icon={<Favorite />}
              label="Synastry"
              id="chart-tab-3"
              aria-controls="chart-tabpanel-3"
            />
            <Tab
              icon={<GroupWork />}
              label="Composite"
              id="chart-tab-4"
              aria-controls="chart-tabpanel-4"
            />
            <Tab
              icon={<WbSunny />}
              label="Returns"
              id="chart-tab-5"
              aria-controls="chart-tabpanel-5"
            />
          </Tabs>
        </Paper>

        {/* Natal Chart Tab */}
        <TabPanel value={tabValue} index={0}>
          {birthData && (
            <ChartViewer
              birthData={birthData}
              chartType="natal"
              showControls={true}
              onError={setError}
            />
          )}
        </TabPanel>

        {/* Planetary Data Tab */}
        <TabPanel value={tabValue} index={1}>
          {birthData && (
            <PlanetaryData
              birthData={birthData}
              showAspects={true}
              expanded={true}
            />
          )}
        </TabPanel>

        {/* Current Transits Tab */}
        <TabPanel value={tabValue} index={2}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
              {birthData && (
                <ChartViewer
                  birthData={birthData}
                  chartType="transit"
                  showControls={true}
                  onError={setError}
                />
              )}
            </Grid>
            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Transit Date
                  </Typography>
                  <TextField
                    fullWidth
                    label="Transit Date"
                    type="date"
                    value={transitDate.toISOString().split('T')[0]}
                    onChange={(e) => setTransitDate(new Date(e.target.value))}
                    InputLabelProps={{ shrink: true }}
                    sx={{ mb: 2 }}
                  />
                  <Typography variant="body2" color="text.secondary">
                    Current transits show how planetary movements affect your natal chart today.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Synastry Tab */}
        <TabPanel value={tabValue} index={3}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              {renderBirthDataForm(birthData, setBirthData, "Your Birth Data")}
            </Grid>
            <Grid item xs={12} md={6}>
              {renderBirthDataForm(
                partner2Data || {
                  name: '',
                  year: 1990,
                  month: 1,
                  day: 1,
                  hour: 12,
                  minute: 0,
                  latitude: 0,
                  longitude: 0,
                  timezone: 'UTC',
                  city: '',
                  country: ''
                },
                setPartner2Data,
                "Partner's Birth Data"
              )}
            </Grid>
            <Grid item xs={12}>
              {birthData && partner2Data && (
                <SynastryAnalysis
                  person1={birthData}
                  person2={partner2Data}
                  showChart={true}
                />
              )}
            </Grid>
          </Grid>
        </TabPanel>

        {/* Composite Tab */}
        <TabPanel value={tabValue} index={4}>
          <Alert severity="info" sx={{ mb: 2 }}>
            Composite charts show the midpoint between two people's charts, representing the relationship itself.
          </Alert>
          
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              {renderBirthDataForm(birthData, setBirthData, "Person 1 Birth Data")}
            </Grid>
            <Grid item xs={12} md={6}>
              {renderBirthDataForm(
                partner2Data || {
                  name: '',
                  year: 1990,
                  month: 1,
                  day: 1,
                  hour: 12,
                  minute: 0,
                  latitude: 0,
                  longitude: 0,
                  timezone: 'UTC',
                  city: '',
                  country: ''
                },
                setPartner2Data,
                "Person 2 Birth Data"
              )}
            </Grid>
            <Grid item xs={12}>
              {birthData && partner2Data && (
                <CompositeChart
                  person1={birthData}
                  person2={partner2Data}
                  showControls={true}
                  onError={setError}
                />
              )}
            </Grid>
          </Grid>
        </TabPanel>

        {/* Planetary Returns Tab */}
        <TabPanel value={tabValue} index={5}>
          <Alert severity="info" sx={{ mb: 2 }}>
            Solar returns occur annually when the Sun returns to its exact natal position. Lunar returns happen monthly when the Moon returns to its natal position.
          </Alert>
          
          {birthData && (
            <PlanetaryReturns
              birthData={birthData}
              showControls={true}
              onError={setError}
            />
          )}
        </TabPanel>
        </motion.div>
      </AstrologyErrorBoundary>
    </Container>
  );
};

export default ChartsPage;