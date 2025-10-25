# LunaScopeAI Astrology API

This is the Python backend API that integrates the Kerykeion astrology library with the LunaScopeAI React application.

## Setup

1. Install Python dependencies:
```bash
cd api
pip install -r requirements.txt
```

2. Start the FastAPI server:
```bash
python main.py
```

The API will be available at `http://localhost:8000`

## API Documentation

Once running, visit `http://localhost:8000/docs` for interactive API documentation.

## Endpoints

### Basic Astrology
- `POST /astrology/subject` - Get detailed astrological data for a person
- `POST /astrology/aspects` - Get natal chart aspects
- `POST /astrology/chart` - Generate natal chart SVG

### Relationship Analysis
- `POST /astrology/synastry` - Generate synastry analysis between two people
- `POST /astrology/composite` - Generate composite chart

### Predictive Astrology
- `POST /astrology/transit` - Generate transit chart for a specific date

## Features

- **Natal Charts**: Complete birth chart generation with SVG visualization
- **Synastry Analysis**: Relationship compatibility with scoring
- **Transit Charts**: Current planetary influences
- **Composite Charts**: Relationship midpoint charts
- **Multiple Themes**: Classic, dark, light, strawberry, etc.
- **Multi-language**: EN, FR, ES, IT, DE, etc.

## Integration with React

The React app communicates with this API to:
1. Generate astrological charts and data
2. Perform compatibility analysis
3. Calculate transits and progressions
4. Provide detailed astrological insights