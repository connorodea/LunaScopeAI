import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  Chip,
  Alert,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle
} from '@mui/material';
import {
  Storage,
  Delete,
  Refresh,
  Speed,
  AccessTime,
  DataUsage
} from '@mui/icons-material';

import AstrologyApiService from '@/services/astrologyApi';

interface CacheStats {
  totalEntries: number;
  totalSize: string;
  oldestEntry: Date | null;
  newestEntry: Date | null;
}

const CacheSettings: React.FC = () => {
  const [stats, setStats] = useState<CacheStats | null>(null);
  const [clearDialogOpen, setClearDialogOpen] = useState(false);
  const [lastCleared, setLastCleared] = useState<Date | null>(null);

  const loadStats = () => {
    const cacheStats = AstrologyApiService.getCacheStats();
    setStats(cacheStats);
  };

  useEffect(() => {
    loadStats();
  }, []);

  const handleClearCache = () => {
    AstrologyApiService.clearCache();
    setLastCleared(new Date());
    setClearDialogOpen(false);
    loadStats();
  };

  const handleRefreshStats = () => {
    loadStats();
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Storage color="primary" />
        Chart Cache Settings
      </Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Chart caching improves performance by storing generated charts locally. 
        Cached charts are automatically refreshed based on their type and age.
      </Typography>

      {/* Cache Statistics */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <DataUsage color="primary" />
            Cache Statistics
          </Typography>

          {stats && (
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ textAlign: 'center', p: 2 }}>
                  <Typography variant="h4" color="primary">
                    {stats.totalEntries}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Cached Charts
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ textAlign: 'center', p: 2 }}>
                  <Typography variant="h4" color="secondary">
                    {stats.totalSize}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Storage Used
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ textAlign: 'center', p: 2 }}>
                  <Typography variant="h6" color="text.primary">
                    {stats.oldestEntry ? stats.oldestEntry.toLocaleDateString() : 'N/A'}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Oldest Entry
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ textAlign: 'center', p: 2 }}>
                  <Typography variant="h6" color="text.primary">
                    {stats.newestEntry ? stats.newestEntry.toLocaleDateString() : 'N/A'}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Newest Entry
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          )}

          <Box sx={{ mt: 2, display: 'flex', gap: 2, justifyContent: 'center' }}>
            <Button
              variant="outlined"
              startIcon={<Refresh />}
              onClick={handleRefreshStats}
            >
              Refresh Stats
            </Button>
            <Button
              variant="contained"
              color="warning"
              startIcon={<Delete />}
              onClick={() => setClearDialogOpen(true)}
              disabled={!stats || stats.totalEntries === 0}
            >
              Clear Cache
            </Button>
          </Box>

          {lastCleared && (
            <Alert severity="success" sx={{ mt: 2 }}>
              Cache cleared successfully at {lastCleared.toLocaleString()}
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Cache Benefits */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Speed color="primary" />
            Cache Benefits
          </Typography>

          <List>
            <ListItem>
              <ListItemIcon>
                <Speed color="success" />
              </ListItemIcon>
              <ListItemText
                primary="Faster Chart Loading"
                secondary="Cached charts load instantly without API calls"
              />
            </ListItem>

            <ListItem>
              <ListItemIcon>
                <DataUsage color="info" />
              </ListItemIcon>
              <ListItemText
                primary="Reduced Bandwidth Usage"
                secondary="Saves data by avoiding repeated downloads"
              />
            </ListItem>

            <ListItem>
              <ListItemIcon>
                <AccessTime color="warning" />
              </ListItemIcon>
              <ListItemText
                primary="Offline Availability"
                secondary="View recently generated charts even when offline"
              />
            </ListItem>
          </List>
        </CardContent>
      </Card>

      {/* Cache Types and TTL */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Cache Types & Expiration
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Different chart types have different cache durations based on how frequently they change.
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <List dense>
                <ListItem>
                  <ListItemText
                    primary="Natal Charts"
                    secondary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Chip label="24 hours" size="small" color="success" />
                        <Typography variant="caption">Never change</Typography>
                      </Box>
                    }
                  />
                </ListItem>
                <Divider />
                <ListItem>
                  <ListItemText
                    primary="Planetary Returns"
                    secondary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Chip label="24 hours" size="small" color="success" />
                        <Typography variant="caption">Stable for year/month</Typography>
                      </Box>
                    }
                  />
                </ListItem>
                <Divider />
                <ListItem>
                  <ListItemText
                    primary="Aspects"
                    secondary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Chip label="24 hours" size="small" color="success" />
                        <Typography variant="caption">Stable calculations</Typography>
                      </Box>
                    }
                  />
                </ListItem>
              </List>
            </Grid>

            <Grid item xs={12} sm={6}>
              <List dense>
                <ListItem>
                  <ListItemText
                    primary="Synastry Charts"
                    secondary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Chip label="12 hours" size="small" color="info" />
                        <Typography variant="caption">Relationship analysis</Typography>
                      </Box>
                    }
                  />
                </ListItem>
                <Divider />
                <ListItem>
                  <ListItemText
                    primary="Composite Charts"
                    secondary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Chip label="24 hours" size="small" color="success" />
                        <Typography variant="caption">Midpoint calculations</Typography>
                      </Box>
                    }
                  />
                </ListItem>
                <Divider />
                <ListItem>
                  <ListItemText
                    primary="Transit Charts"
                    secondary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Chip label="5 minutes" size="small" color="warning" />
                        <Typography variant="caption">Changes frequently</Typography>
                      </Box>
                    }
                  />
                </ListItem>
              </List>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Clear Cache Confirmation Dialog */}
      <Dialog
        open={clearDialogOpen}
        onClose={() => setClearDialogOpen(false)}
        aria-labelledby="clear-cache-dialog-title"
        aria-describedby="clear-cache-dialog-description"
      >
        <DialogTitle id="clear-cache-dialog-title">
          Clear Chart Cache?
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="clear-cache-dialog-description">
            This will remove all cached charts ({stats?.totalEntries || 0} items, {stats?.totalSize || '0 KB'}).
            Charts will need to be regenerated when accessed again, which may take longer.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setClearDialogOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleClearCache} color="warning" variant="contained">
            Clear Cache
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default CacheSettings;