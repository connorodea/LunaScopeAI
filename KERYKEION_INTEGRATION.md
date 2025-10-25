# Kerykeion Integration Guide

This document describes the integration of the Kerykeion astrology library into LunaScopeAI.

## Overview

The integration consists of:
1. **Python FastAPI Backend** - Provides astrology calculations and chart generation
2. **TypeScript Client** - Interfaces with the Python API from React
3. **React Components** - Displays charts and astrological data
4. **Enhanced Navigation** - New charts section in the app

## Architecture

```
┌─────────────────┐    HTTP/JSON    ┌──────────────────┐
│   React App     │◄────────────────►│  FastAPI Server │
│  (TypeScript)   │                 │    (Python)      │
└─────────────────┘                 └──────────────────┘
                                             │
                                             ▼
                                    ┌──────────────────┐
                                    │   Kerykeion      │
                                    │   Library        │
                                    └──────────────────┘
```

## Setup Instructions

### 1. Install Python Dependencies

```bash
cd api
pip install -r requirements.txt
```

### 2. Start the Astrology API

```bash
cd api
python main.py
```

The API will be available at `http://localhost:8000`

### 3. Start the React Development Server

```bash
npm run dev
```

### 4. Environment Configuration

Create a `.env` file in the root directory:

```env
REACT_APP_ASTROLOGY_API_URL=http://localhost:8000
```

## Features Implemented

### 🌟 Natal Charts
- Full birth chart generation with SVG visualization
- Planetary positions with signs, houses, elements, and qualities
- Customizable themes (Classic, Dark, Light, Strawberry, etc.)
- Multi-language support (EN, FR, ES, IT, DE, PT, RU, TR, CN)
- Downloadable SVG charts

### 🔄 Planetary Data
- Detailed planetary positions table
- House cusps with themes
- Astrological aspects with orbs and nature classification
- Element and quality distributions
- Real-time declination and speed data

### 💕 Synastry Analysis
- Relationship compatibility scoring
- Dual-chart aspect analysis
- Harmonious vs challenging aspects breakdown
- Interactive synastry chart visualization
- Relationship strength indicators

### 🔮 Transit Charts
- Current planetary transits vs natal chart
- Configurable transit dates
- Transit aspect analysis
- Active transit highlighting

### 🎯 Future Features
- Composite charts (relationship midpoint charts)
- Solar and Lunar returns
- Progression charts
- Element/quality analysis visualizations

## API Endpoints

### Core Endpoints

#### `POST /astrology/subject`
Get detailed astrological data for a person
```json
{
  "name": "John Doe",
  "year": 1990,
  "month": 5,
  "day": 15,
  "hour": 14,
  "minute": 30,
  "latitude": 40.7128,
  "longitude": -74.0060,
  "timezone": "America/New_York",
  "city": "New York",
  "country": "US"
}
```

#### `POST /astrology/chart`
Generate natal chart SVG
```json
{
  "birth_data": { /* birth data object */ },
  "chart_type": "natal",
  "theme": "classic",
  "language": "EN"
}
```

#### `POST /astrology/synastry`
Generate synastry analysis
```json
{
  "person1": { /* birth data object */ },
  "person2": { /* birth data object */ },
  "theme": "classic",
  "language": "EN"
}
```

#### `POST /astrology/transit`
Generate transit chart
```json
{
  "birth_data": { /* birth data object */ },
  "transit_date": "2024-01-15T12:00:00Z",
  "theme": "classic",
  "language": "EN"
}
```

## React Components

### `ChartViewer`
Main component for displaying astrological charts
- Props: `birthData`, `chartType`, `showControls`, `height`
- Features: Theme selection, language options, download functionality

### `PlanetaryData`
Displays detailed planetary positions and aspects
- Props: `birthData`, `showAspects`, `expanded`
- Features: Collapsible sections, sortable tables, aspect analysis

### `SynastryAnalysis`
Relationship compatibility analysis component
- Props: `person1`, `person2`, `showChart`
- Features: Compatibility scoring, aspect categorization, chart visualization

## TypeScript Types

### Core Types
- `BirthData` - Birth information for astrological calculations
- `AstrologicalSubjectData` - Complete Kerykeion subject data
- `AstrologicalAspect` - Aspect between celestial points
- `ChartRequest/Response` - API request/response models

### Utility Functions
- `AstrologyApiService` - API client with error handling
- `AstrologyUtils` - Formatting and calculation helpers

## Navigation Updates

The charts functionality is integrated into the main navigation:

1. **New Charts Page** (`/charts`) - Tabbed interface with:
   - Natal Chart visualization
   - Planetary Data tables
   - Current Transits
   - Synastry Analysis
   - Composite Charts (coming soon)

2. **Updated Sidebar** - New "Astrological Charts" menu item with "New" badge

## Error Handling

The integration includes comprehensive error handling:

- **API Validation** - Birth data validation before API calls
- **Network Errors** - Graceful handling of connection issues
- **User Feedback** - Clear error messages and loading states
- **Fallback UI** - Default states when data is unavailable

## Performance Optimizations

- **Lazy Loading** - Chart components load on demand
- **Caching** - API responses cached for repeated requests
- **Async Operations** - Non-blocking chart generation
- **Progressive Enhancement** - Core functionality works without charts

## Security Considerations

- **Input Validation** - All birth data validated before processing
- **CORS Configuration** - Proper cross-origin resource sharing
- **No Sensitive Data** - No personal information stored in API
- **Rate Limiting** - API calls throttled to prevent abuse

## Development Tips

### Testing the Integration

1. **Start Both Servers**:
   ```bash
   # Terminal 1: React app
   npm run dev
   
   # Terminal 2: Python API
   cd api && python main.py
   ```

2. **Test API Directly**:
   Visit `http://localhost:8000/docs` for interactive API documentation

3. **Check Browser Network Tab**:
   Monitor API calls for debugging

### Common Issues

1. **CORS Errors**: Ensure the Python API includes the React dev server URL in CORS origins
2. **Missing Dependencies**: Run `pip install -r api/requirements.txt`
3. **Port Conflicts**: Check that ports 3000 (React) and 8000 (Python) are available
4. **Timezone Issues**: Ensure valid timezone strings (e.g., "America/New_York")

## Future Enhancements

### Phase 2 Features
- [ ] Composite chart implementation
- [ ] Solar/Lunar return charts
- [ ] Progression analysis
- [ ] Chart comparison tools
- [ ] Aspect pattern recognition

### Phase 3 Features
- [ ] Chart animations and transitions
- [ ] Interactive chart elements
- [ ] Print-friendly chart layouts
- [ ] Chart sharing and export options
- [ ] Advanced aspect tables with descriptions

### Performance Improvements
- [ ] Chart caching and pregeneration
- [ ] WebSocket for real-time updates
- [ ] Chart rendering optimization
- [ ] Mobile-responsive chart layouts

## Contributing

When adding new astrology features:

1. **Add API Endpoints** - Extend the FastAPI service
2. **Update TypeScript Types** - Add new data models
3. **Create React Components** - Build reusable UI components
4. **Update Navigation** - Add new routes and menu items
5. **Write Documentation** - Update this guide

## License

This integration maintains compatibility with both:
- Kerykeion's AGPL-3.0 license
- LunaScopeAI's project license

Ensure all contributions comply with both licensing requirements.