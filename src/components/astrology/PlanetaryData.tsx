import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Alert,
  CircularProgress,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Tooltip
} from '@mui/material';
import { ExpandMore } from '@mui/icons-material';
import { motion } from 'framer-motion';

import { 
  BirthData, 
  AstrologySubjectResponse, 
  AspectsResponse,
  KerykeionPlanet 
} from '@/types/astrology';
import AstrologyApiService from '@/services/astrologyApi';
import AstrologyUtils from '@/utils/astrologyUtils';

interface PlanetaryDataProps {
  birthData: BirthData;
  showAspects?: boolean;
  expanded?: boolean;
}

const PlanetaryData: React.FC<PlanetaryDataProps> = ({
  birthData,
  showAspects = true,
  expanded = false
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [subjectData, setSubjectData] = useState<AstrologySubjectResponse | null>(null);
  const [aspectsData, setAspectsData] = useState<AspectsResponse | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [subjectResponse, aspectsResponse] = await Promise.all([
        AstrologyApiService.getAstrologicalSubject(birthData),
        showAspects ? AstrologyApiService.getAspects(birthData) : Promise.resolve(null)
      ]);

      setSubjectData(subjectResponse);
      setAspectsData(aspectsResponse);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch astrological data';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [birthData, showAspects]);

  const getPlanetaryPoints = (): KerykeionPlanet[] => {
    if (!subjectData) return [];
    
    const subject = subjectData.subject_data;
    return [
      subject.sun,
      subject.moon,
      subject.mercury,
      subject.venus,
      subject.mars,
      subject.jupiter,
      subject.saturn,
      subject.uranus,
      subject.neptune,
      subject.pluto,
      subject.ascendant,
      subject.medium_coeli,
      subject.mean_north_lunar_node
    ].filter(Boolean);
  };

  const getHouses = () => {
    if (!subjectData) return [];
    
    const subject = subjectData.subject_data;
    return [
      subject.first_house,
      subject.second_house,
      subject.third_house,
      subject.fourth_house,
      subject.fifth_house,
      subject.sixth_house,
      subject.seventh_house,
      subject.eighth_house,
      subject.ninth_house,
      subject.tenth_house,
      subject.eleventh_house,
      subject.twelfth_house
    ].filter(Boolean);
  };

  const renderPlanetRow = (planet: KerykeionPlanet, index: number) => (
    <motion.tr
      key={planet.name}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <TableCell>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
            {AstrologyUtils.getPlanetSymbol(planet.name)}
          </Typography>
          <Typography variant="body2">
            {planet.name.replace(/_/g, ' ')}
          </Typography>
          {planet.retrograde && (
            <Chip label="Rx" size="small" color="secondary" sx={{ height: 16, fontSize: '0.7rem' }} />
          )}
        </Box>
      </TableCell>
      <TableCell>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="body2">
            {AstrologyUtils.getSignSymbol(planet.sign)}
          </Typography>
          <Typography variant="body2">
            {planet.sign}
          </Typography>
        </Box>
      </TableCell>
      <TableCell>
        <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
          {AstrologyUtils.formatDegree(planet.position, planet.sign_num)}
        </Typography>
      </TableCell>
      <TableCell>
        <Typography variant="body2">
          {planet.house?.replace(/_/g, ' ') || 'N/A'}
        </Typography>
      </TableCell>
      <TableCell>
        <Chip 
          label={planet.element} 
          size="small" 
          sx={{ 
            bgcolor: planet.element === 'Fire' ? '#ff6b6b' : 
                     planet.element === 'Earth' ? '#4ecdc4' :
                     planet.element === 'Air' ? '#45b7d1' : '#96ceb4',
            color: 'white',
            fontSize: '0.7rem'
          }}
        />
      </TableCell>
      <TableCell>
        <Chip 
          label={planet.quality} 
          size="small" 
          variant="outlined"
          sx={{ fontSize: '0.7rem' }}
        />
      </TableCell>
    </motion.tr>
  );

  if (loading) {
    return (
      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
            <CircularProgress />
          </Box>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent>
          <Alert severity="error">{error}</Alert>
        </CardContent>
      </Card>
    );
  }

  if (!subjectData) {
    return (
      <Card>
        <CardContent>
          <Typography>No astrological data available</Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <Box sx={{ width: '100%' }}>
      {/* Birth Information */}
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Birth Information
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="body2" color="text.secondary">Date</Typography>
              <Typography variant="body1">{subjectData.birth_info.date}</Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="body2" color="text.secondary">Time</Typography>
              <Typography variant="body1">{subjectData.birth_info.time}</Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="body2" color="text.secondary">Location</Typography>
              <Typography variant="body1">{subjectData.birth_info.location}</Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="body2" color="text.secondary">Coordinates</Typography>
              <Typography variant="body1" sx={{ fontFamily: 'monospace', fontSize: '0.9rem' }}>
                {subjectData.birth_info.coordinates}
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Key Planets Summary */}
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Key Placements
          </Typography>
          <Grid container spacing={2}>
            {Object.entries(subjectData.key_planets).map(([planetName, planetData]) => (
              <Grid item xs={12} sm={4} key={planetName}>
                <Box sx={{ p: 2, border: 1, borderColor: 'divider', borderRadius: 1 }}>
                  <Typography variant="subtitle2" sx={{ textTransform: 'capitalize', mb: 1 }}>
                    {AstrologyUtils.getPlanetSymbol(planetName)} {planetName}
                  </Typography>
                  <Typography variant="body2">
                    {AstrologyUtils.getSignSymbol(planetData.sign)} {planetData.sign} • {planetData.house}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8rem' }}>
                    {planetData.degree.toFixed(2)}° • {planetData.element} • {planetData.quality}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      {/* Planetary Positions */}
      <Accordion defaultExpanded={expanded}>
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography variant="h6">Planetary Positions</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <TableContainer component={Paper} variant="outlined">
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell><strong>Planet</strong></TableCell>
                  <TableCell><strong>Sign</strong></TableCell>
                  <TableCell><strong>Position</strong></TableCell>
                  <TableCell><strong>House</strong></TableCell>
                  <TableCell><strong>Element</strong></TableCell>
                  <TableCell><strong>Quality</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {getPlanetaryPoints().map((planet, index) => renderPlanetRow(planet, index))}
              </TableBody>
            </Table>
          </TableContainer>
        </AccordionDetails>
      </Accordion>

      {/* Houses */}
      <Accordion sx={{ mt: 1 }}>
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography variant="h6">House Cusps</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <TableContainer component={Paper} variant="outlined">
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell><strong>House</strong></TableCell>
                  <TableCell><strong>Sign</strong></TableCell>
                  <TableCell><strong>Degree</strong></TableCell>
                  <TableCell><strong>Theme</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {getHouses().map((house, index) => (
                  <TableRow key={house.name}>
                    <TableCell>
                      <Typography variant="body2">
                        {index + 1}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="body2">
                          {AstrologyUtils.getSignSymbol(house.sign)}
                        </Typography>
                        <Typography variant="body2">
                          {house.sign}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                        {house.position.toFixed(2)}°
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {AstrologyUtils.getHouseTheme(index + 1)}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </AccordionDetails>
      </Accordion>

      {/* Aspects */}
      {showAspects && aspectsData && (
        <Accordion sx={{ mt: 1 }}>
          <AccordionSummary expandIcon={<ExpandMore />}>
            <Typography variant="h6">
              Aspects ({aspectsData.total_aspects})
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <TableContainer component={Paper} variant="outlined">
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell><strong>Planet 1</strong></TableCell>
                    <TableCell><strong>Aspect</strong></TableCell>
                    <TableCell><strong>Planet 2</strong></TableCell>
                    <TableCell><strong>Orb</strong></TableCell>
                    <TableCell><strong>Nature</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {aspectsData.aspects.map((aspect, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        <Typography variant="body2">
                          {AstrologyUtils.getPlanetSymbol(aspect.planet1)} {aspect.planet1.replace(/_/g, ' ')}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Tooltip title={AstrologyUtils.formatAspectName(aspect.aspect_type)}>
                          <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                            {AstrologyUtils.getAspectSymbol(aspect.aspect_type)}
                          </Typography>
                        </Tooltip>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {AstrologyUtils.getPlanetSymbol(aspect.planet2)} {aspect.planet2.replace(/_/g, ' ')}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                          {aspect.orb.toFixed(2)}°
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={AstrologyUtils.getAspectNature(aspect.aspect_type)}
                          size="small"
                          color={
                            AstrologyUtils.getAspectNature(aspect.aspect_type) === 'harmonious' ? 'success' :
                            AstrologyUtils.getAspectNature(aspect.aspect_type) === 'challenging' ? 'warning' : 'default'
                          }
                          sx={{ fontSize: '0.7rem' }}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </AccordionDetails>
        </Accordion>
      )}
    </Box>
  );
};

export default PlanetaryData;