import { useState, useCallback } from 'react';
import { AxiosError } from 'axios';

export interface ErrorState {
  error: string | null;
  isRetrying: boolean;
  retryCount: number;
  lastError: Error | null;
}

export interface ErrorHandlerOptions {
  maxRetries?: number;
  retryDelay?: number;
  onError?: (error: Error) => void;
  onRetry?: (retryCount: number) => void;
  onMaxRetriesReached?: () => void;
}

export interface UseErrorHandlerReturn {
  error: string | null;
  isRetrying: boolean;
  retryCount: number;
  setError: (error: string | Error | null) => void;
  clearError: () => void;
  retry: (fn: () => Promise<any>) => Promise<any>;
  handleAsyncError: <T>(fn: () => Promise<T>) => Promise<T | null>;
}

/**
 * Enhanced error handling hook for astrology features
 */
export const useErrorHandler = (options: ErrorHandlerOptions = {}): UseErrorHandlerReturn => {
  const {
    maxRetries = 3,
    retryDelay = 1000,
    onError,
    onRetry,
    onMaxRetriesReached,
  } = options;

  const [errorState, setErrorState] = useState<ErrorState>({
    error: null,
    isRetrying: false,
    retryCount: 0,
    lastError: null,
  });

  const getReadableErrorMessage = useCallback((error: Error | AxiosError | string): string => {
    if (typeof error === 'string') {
      return error;
    }

    // Handle Axios errors
    if ('response' in error && error.response) {
      const status = error.response.status;
      const data = error.response.data;

      switch (status) {
        case 400:
          if (typeof data === 'object' && data.detail) {
            return `Invalid request: ${data.detail}`;
          }
          return 'Invalid birth data provided. Please check your information and try again.';
        
        case 401:
          return 'Authentication required. Please log in to access astrology features.';
        
        case 403:
          return 'Access denied. You may need to upgrade your subscription to access this feature.';
        
        case 404:
          return 'Astrology service not found. Please try again later.';
        
        case 422:
          return 'Invalid birth data format. Please check your birth date, time, and location.';
        
        case 429:
          return 'Too many requests. Please wait a moment before trying again.';
        
        case 500:
          return 'Astrology service error. Our team has been notified and is working on a fix.';
        
        case 502:
        case 503:
        case 504:
          return 'Astrology service is temporarily unavailable. Please try again in a few minutes.';
        
        default:
          return `Service error (${status}). Please try again later.`;
      }
    }

    // Handle network errors
    if ('code' in error) {
      switch (error.code) {
        case 'NETWORK_ERROR':
        case 'ERR_NETWORK':
          return 'Network connection issue. Please check your internet connection.';
        
        case 'TIMEOUT':
        case 'ERR_TIMEOUT':
          return 'Request timed out. The astrology service might be busy. Please try again.';
        
        case 'ERR_CANCELED':
          return 'Request was canceled. Please try again.';
        
        default:
          break;
      }
    }

    // Handle specific astrology-related errors
    const message = error.message?.toLowerCase() || '';
    
    if (message.includes('birth data')) {
      return 'Invalid birth information. Please verify your birth date, time, and location.';
    }
    
    if (message.includes('kerykeion') || message.includes('swiss ephemeris')) {
      return 'Astrology calculation engine error. Please try again or contact support.';
    }
    
    if (message.includes('chart') && message.includes('generation')) {
      return 'Chart generation failed. Please try again with different settings.';
    }
    
    if (message.includes('svg')) {
      return 'Chart visualization error. Please try regenerating the chart.';
    }
    
    if (message.includes('aspect')) {
      return 'Aspect calculation error. Please try again.';
    }
    
    if (message.includes('timezone')) {
      return 'Invalid timezone. Please check your location settings.';
    }
    
    if (message.includes('coordinate')) {
      return 'Invalid coordinates. Please verify your location.';
    }

    // Fallback to original error message or generic message
    return error.message || 'An unexpected error occurred. Please try again.';
  }, []);

  const setError = useCallback((error: string | Error | null) => {
    if (error === null) {
      setErrorState(prev => ({ ...prev, error: null, lastError: null }));
      return;
    }

    const errorObj = typeof error === 'string' ? new Error(error) : error;
    const message = getReadableErrorMessage(errorObj);
    
    setErrorState(prev => ({
      ...prev,
      error: message,
      lastError: errorObj,
    }));

    onError?.(errorObj);
  }, [getReadableErrorMessage, onError]);

  const clearError = useCallback(() => {
    setErrorState(prev => ({
      ...prev,
      error: null,
      lastError: null,
      isRetrying: false,
    }));
  }, []);

  const delay = (ms: number): Promise<void> => {
    return new Promise(resolve => setTimeout(resolve, ms));
  };

  const retry = useCallback(async (fn: () => Promise<any>): Promise<any> => {
    if (errorState.retryCount >= maxRetries) {
      onMaxRetriesReached?.();
      throw new Error(`Maximum retry attempts (${maxRetries}) reached`);
    }

    setErrorState(prev => ({
      ...prev,
      isRetrying: true,
      retryCount: prev.retryCount + 1,
    }));

    onRetry?.(errorState.retryCount + 1);

    try {
      // Add delay before retry (exponential backoff)
      const delayMs = retryDelay * Math.pow(2, errorState.retryCount);
      await delay(delayMs);

      const result = await fn();
      
      // Success - reset error state
      setErrorState(prev => ({
        ...prev,
        error: null,
        isRetrying: false,
        lastError: null,
      }));

      return result;
    } catch (error) {
      setErrorState(prev => ({
        ...prev,
        isRetrying: false,
      }));
      
      throw error;
    }
  }, [errorState.retryCount, maxRetries, retryDelay, onRetry, onMaxRetriesReached]);

  const handleAsyncError = useCallback(async <T>(fn: () => Promise<T>): Promise<T | null> => {
    try {
      clearError();
      return await fn();
    } catch (error) {
      const errorObj = error instanceof Error ? error : new Error(String(error));
      setError(errorObj);
      return null;
    }
  }, [setError, clearError]);

  return {
    error: errorState.error,
    isRetrying: errorState.isRetrying,
    retryCount: errorState.retryCount,
    setError,
    clearError,
    retry,
    handleAsyncError,
  };
};

export default useErrorHandler;