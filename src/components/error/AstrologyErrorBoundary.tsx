import React, { Component, ErrorInfo, ReactNode } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Alert,
  AlertTitle,
  Collapse,
  IconButton,
  Divider
} from '@mui/material';
import {
  Error as ErrorIcon,
  Refresh,
  ExpandMore,
  ExpandLess,
  BugReport,
  Home
} from '@mui/icons-material';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  showDetails?: boolean;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
  showDetails: boolean;
  retryCount: number;
}

class AstrologyErrorBoundary extends Component<Props, State> {
  private maxRetries = 3;

  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      showDetails: false,
      retryCount: 0,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Astrology Error Boundary caught an error:', error, errorInfo);
    
    this.setState({
      error,
      errorInfo,
    });

    // Log error to monitoring service (e.g., Sentry)
    this.logErrorToService(error, errorInfo);
  }

  private logErrorToService = (error: Error, errorInfo: ErrorInfo) => {
    // In a real app, you would send this to your error monitoring service
    const errorData = {
      message: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      url: window.location.href,
    };
    
    console.log('Error logged:', errorData);
    // Example: Sentry.captureException(error, { extra: errorData });
  };

  private handleRetry = () => {
    if (this.state.retryCount < this.maxRetries) {
      this.setState(prevState => ({
        hasError: false,
        error: null,
        errorInfo: null,
        showDetails: false,
        retryCount: prevState.retryCount + 1,
      }));
    }
  };

  private handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
      showDetails: false,
      retryCount: 0,
    });
  };

  private toggleDetails = () => {
    this.setState(prevState => ({
      showDetails: !prevState.showDetails,
    }));
  };

  private getErrorMessage = (error: Error): string => {
    const message = error.message.toLowerCase();
    
    if (message.includes('network') || message.includes('fetch')) {
      return 'Network connection issue. Please check your internet connection and try again.';
    }
    
    if (message.includes('timeout')) {
      return 'The request timed out. The astrology service might be busy. Please try again.';
    }
    
    if (message.includes('invalid birth data')) {
      return 'Invalid birth information provided. Please check your birth date, time, and location.';
    }
    
    if (message.includes('kerykeion') || message.includes('astrology')) {
      return 'Astrology calculation error. This might be a temporary issue with the calculation service.';
    }
    
    if (message.includes('chart') || message.includes('svg')) {
      return 'Chart generation failed. Please try generating the chart again.';
    }
    
    return 'An unexpected error occurred while processing your astrology data.';
  };

  private getErrorSeverity = (error: Error): 'error' | 'warning' => {
    const message = error.message.toLowerCase();
    
    if (message.includes('network') || message.includes('timeout')) {
      return 'warning';
    }
    
    return 'error';
  };

  render() {
    if (this.state.hasError && this.state.error) {
      // Show custom fallback if provided
      if (this.props.fallback) {
        return this.props.fallback;
      }

      const canRetry = this.state.retryCount < this.maxRetries;
      const errorMessage = this.getErrorMessage(this.state.error);
      const severity = this.getErrorSeverity(this.state.error);

      return (
        <Box sx={{ p: 2 }}>
          <Card>
            <CardContent>
              <Alert 
                severity={severity} 
                icon={<ErrorIcon />}
                sx={{ mb: 2 }}
              >
                <AlertTitle>
                  {severity === 'error' ? 'Astrology Service Error' : 'Connection Issue'}
                </AlertTitle>
                {errorMessage}
              </Alert>

              <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
                {canRetry && (
                  <Button
                    variant="contained"
                    startIcon={<Refresh />}
                    onClick={this.handleRetry}
                    color={severity === 'error' ? 'error' : 'warning'}
                  >
                    Retry ({this.maxRetries - this.state.retryCount} attempts left)
                  </Button>
                )}
                
                <Button
                  variant="outlined"
                  startIcon={<Home />}
                  onClick={this.handleReset}
                >
                  Reset
                </Button>

                {this.props.showDetails !== false && (
                  <Button
                    variant="text"
                    startIcon={this.state.showDetails ? <ExpandLess /> : <ExpandMore />}
                    onClick={this.toggleDetails}
                    size="small"
                  >
                    {this.state.showDetails ? 'Hide' : 'Show'} Details
                  </Button>
                )}
              </Box>

              <Collapse in={this.state.showDetails}>
                <Divider sx={{ mb: 2 }} />
                
                <Alert severity="info" icon={<BugReport />} sx={{ mb: 2 }}>
                  <AlertTitle>Technical Details</AlertTitle>
                  If this error persists, please contact support with these details.
                </Alert>

                <Box sx={{ bgcolor: 'background.default', p: 2, borderRadius: 1, mb: 2 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    Error Message:
                  </Typography>
                  <Typography 
                    variant="body2" 
                    component="pre" 
                    sx={{ 
                      fontFamily: 'monospace', 
                      fontSize: '0.875rem',
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word'
                    }}
                  >
                    {this.state.error.message}
                  </Typography>
                </Box>

                {this.state.error.stack && (
                  <Box sx={{ bgcolor: 'background.default', p: 2, borderRadius: 1 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      Stack Trace:
                    </Typography>
                    <Typography 
                      variant="body2" 
                      component="pre" 
                      sx={{ 
                        fontFamily: 'monospace', 
                        fontSize: '0.75rem',
                        whiteSpace: 'pre-wrap',
                        wordBreak: 'break-word',
                        maxHeight: '200px',
                        overflow: 'auto'
                      }}
                    >
                      {this.state.error.stack}
                    </Typography>
                  </Box>
                )}

                <Box sx={{ mt: 2 }}>
                  <Typography variant="caption" color="text.secondary">
                    Error occurred at: {new Date().toLocaleString()}
                  </Typography>
                  <br />
                  <Typography variant="caption" color="text.secondary">
                    Retry count: {this.state.retryCount}/{this.maxRetries}
                  </Typography>
                </Box>
              </Collapse>
            </CardContent>
          </Card>
        </Box>
      );
    }

    return this.props.children;
  }
}

export default AstrologyErrorBoundary;