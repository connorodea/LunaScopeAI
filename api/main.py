from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel
from pathlib import Path
import tempfile
import os
from datetime import datetime
from typing import Optional, List, Dict, Any
import json

# Kerykeion imports
from kerykeion import AstrologicalSubjectFactory, ChartDataFactory, AspectsFactory
from kerykeion.charts.chart_drawer import ChartDrawer
from kerykeion.planetary_return_factory import PlanetaryReturnFactory
from kerykeion.composite_subject_factory import CompositeSubjectFactory
from kerykeion.relationship_score_factory import RelationshipScoreFactory

app = FastAPI(title="LunaScopeAI Astrology API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173", "http://127.0.0.1:5173"],  # React dev servers
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models for API
class BirthData(BaseModel):
    name: str
    year: int
    month: int
    day: int
    hour: int
    minute: int
    latitude: float
    longitude: float
    timezone: str
    city: Optional[str] = None
    country: Optional[str] = None

class ChartRequest(BaseModel):
    birth_data: BirthData
    chart_type: str = "natal"  # natal, transit, solar_return, lunar_return
    theme: str = "classic"
    language: str = "EN"

class SynastryRequest(BaseModel):
    person1: BirthData
    person2: BirthData
    theme: str = "classic"
    language: str = "EN"

class TransitRequest(BaseModel):
    birth_data: BirthData
    transit_date: str  # ISO format
    theme: str = "classic"
    language: str = "EN"

class PlanetaryReturnRequest(BaseModel):
    birth_data: BirthData
    return_type: str  # "Solar" or "Lunar"
    year: int  # Year for the return
    theme: str = "classic"
    language: str = "EN"

# Helper function to create astrological subject
def create_subject(birth_data: BirthData):
    try:
        subject = AstrologicalSubjectFactory.from_birth_data(
            name=birth_data.name,
            year=birth_data.year,
            month=birth_data.month,
            day=birth_data.day,
            hour=birth_data.hour,
            minute=birth_data.minute,
            lng=birth_data.longitude,
            lat=birth_data.latitude,
            tz_str=birth_data.timezone,
            online=False
        )
        return subject
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Invalid birth data: {str(e)}")

@app.get("/")
async def root():
    return {"message": "LunaScopeAI Astrology API", "version": "1.0.0"}

@app.post("/astrology/subject")
async def get_astrological_subject(birth_data: BirthData):
    """Get detailed astrological data for a person"""
    try:
        subject = create_subject(birth_data)
        
        # Convert to dict with additional info
        subject_data = subject.model_dump()
        
        # Add readable format for key planets
        key_planets = {
            "sun": {
                "sign": subject.sun.sign,
                "house": subject.sun.house,
                "degree": round(subject.sun.position, 2),
                "element": subject.sun.element,
                "quality": subject.sun.quality
            },
            "moon": {
                "sign": subject.moon.sign,
                "house": subject.moon.house,
                "degree": round(subject.moon.position, 2),
                "element": subject.moon.element,
                "quality": subject.moon.quality
            },
            "ascendant": {
                "sign": subject.ascendant.sign,
                "degree": round(subject.ascendant.position, 2),
                "element": subject.ascendant.element,
                "quality": subject.ascendant.quality
            }
        }
        
        return {
            "subject_data": subject_data,
            "key_planets": key_planets,
            "birth_info": {
                "date": f"{birth_data.year}-{birth_data.month:02d}-{birth_data.day:02d}",
                "time": f"{birth_data.hour:02d}:{birth_data.minute:02d}",
                "location": f"{birth_data.city or 'Unknown'}, {birth_data.country or 'Unknown'}",
                "coordinates": f"{birth_data.latitude:.4f}, {birth_data.longitude:.4f}"
            }
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/astrology/aspects")
async def get_aspects(birth_data: BirthData):
    """Get astrological aspects for a natal chart"""
    try:
        subject = create_subject(birth_data)
        aspects_result = AspectsFactory.single_chart_aspects(subject)
        
        aspects_data = []
        for aspect in aspects_result.relevant_aspects:
            aspects_data.append({
                "planet1": aspect.p1_name,
                "planet2": aspect.p2_name,
                "aspect_type": aspect.aspect,
                "orb": round(aspect.orbit, 2),
                "aspect_degrees": aspect.aspect_degrees,
                "color": getattr(aspect, 'color', '#888888')
            })
        
        return {
            "aspects": aspects_data,
            "total_aspects": len(aspects_data)
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/astrology/chart")
async def generate_chart(request: ChartRequest):
    """Generate an SVG astrological chart"""
    try:
        subject = create_subject(request.birth_data)
        
        # Create chart data based on type
        if request.chart_type == "natal":
            chart_data = ChartDataFactory.create_natal_chart_data(subject)
        elif request.chart_type == "solar_return":
            # For solar return charts, we need additional data
            raise HTTPException(status_code=400, detail="Use the /astrology/planetary-return endpoint for Solar and Lunar returns")
        elif request.chart_type == "lunar_return":
            # For lunar return charts, we need additional data
            raise HTTPException(status_code=400, detail="Use the /astrology/planetary-return endpoint for Solar and Lunar returns")
        else:
            raise HTTPException(status_code=400, detail=f"Chart type '{request.chart_type}' not yet implemented")
        
        # Create chart drawer
        chart_drawer = ChartDrawer(
            chart_data=chart_data,
            theme=request.theme,
            chart_language=request.language
        )
        
        # Create temporary directory for output
        with tempfile.TemporaryDirectory() as temp_dir:
            output_path = Path(temp_dir)
            filename = f"{request.birth_data.name.replace(' ', '_')}_natal_chart"
            
            # Generate SVG
            chart_drawer.save_svg(output_path=output_path, filename=filename)
            svg_file = output_path / f"{filename}.svg"
            
            # Read SVG content
            with open(svg_file, 'r', encoding='utf-8') as f:
                svg_content = f.read()
            
            return {"svg_content": svg_content}
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating chart: {str(e)}")

@app.post("/astrology/synastry")
async def generate_synastry(request: SynastryRequest):
    """Generate synastry analysis between two people"""
    try:
        subject1 = create_subject(request.person1)
        subject2 = create_subject(request.person2)
        
        # Create synastry chart data
        synastry_data = ChartDataFactory.create_synastry_chart_data(subject1, subject2)
        
        # Get aspects between the two charts
        synastry_aspects = AspectsFactory.dual_chart_aspects(subject1, subject2)
        
        # Get relationship score
        score_factory = RelationshipScoreFactory(subject1, subject2)
        relationship_score = score_factory.calculate_score()
        
        # Create synastry chart
        chart_drawer = ChartDrawer(
            chart_data=synastry_data,
            theme=request.theme,
            chart_language=request.language
        )
        
        # Generate SVG in temporary directory
        with tempfile.TemporaryDirectory() as temp_dir:
            output_path = Path(temp_dir)
            filename = f"{request.person1.name}_{request.person2.name}_synastry"
            
            chart_drawer.save_svg(output_path=output_path, filename=filename)
            svg_file = output_path / f"{filename}.svg"
            
            with open(svg_file, 'r', encoding='utf-8') as f:
                svg_content = f.read()
        
        # Format aspects data
        aspects_data = []
        for aspect in synastry_aspects.relevant_aspects:
            aspects_data.append({
                "planet1": aspect.p1_name,
                "planet2": aspect.p2_name,
                "aspect_type": aspect.aspect,
                "orb": round(aspect.orbit, 2),
                "color": aspect.color
            })
        
        return {
            "svg_content": svg_content,
            "relationship_score": relationship_score,
            "aspects": aspects_data,
            "compatibility_summary": {
                "overall_score": round(relationship_score * 100, 1),
                "total_aspects": len(aspects_data),
                "harmonious_aspects": len([a for a in aspects_data if a["aspect_type"] in ["conjunction", "trine", "sextile"]]),
                "challenging_aspects": len([a for a in aspects_data if a["aspect_type"] in ["square", "opposition"]])
            }
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating synastry: {str(e)}")

@app.post("/astrology/transit")
async def generate_transit(request: TransitRequest):
    """Generate transit chart for a specific date"""
    try:
        # Parse transit date
        transit_date = datetime.fromisoformat(request.transit_date.replace('Z', '+00:00'))
        
        # Create natal subject
        natal_subject = create_subject(request.birth_data)
        
        # Create transit subject for the specified date
        transit_subject = AstrologicalSubjectFactory.from_birth_data(
            name="Transit",
            year=transit_date.year,
            month=transit_date.month,
            day=transit_date.day,
            hour=transit_date.hour,
            minute=transit_date.minute,
            lng=request.birth_data.longitude,
            lat=request.birth_data.latitude,
            tz_str=request.birth_data.timezone,
            online=False
        )
        
        # Create transit chart data
        transit_data = ChartDataFactory.create_transit_chart_data(natal_subject, transit_subject)
        
        # Get transit aspects
        transit_aspects = AspectsFactory.dual_chart_aspects(natal_subject, transit_subject)
        
        # Create chart
        chart_drawer = ChartDrawer(
            chart_data=transit_data,
            theme=request.theme,
            chart_language=request.language
        )
        
        # Generate SVG
        with tempfile.TemporaryDirectory() as temp_dir:
            output_path = Path(temp_dir)
            filename = f"{request.birth_data.name}_transit_{transit_date.strftime('%Y%m%d')}"
            
            chart_drawer.save_svg(output_path=output_path, filename=filename)
            svg_file = output_path / f"{filename}.svg"
            
            with open(svg_file, 'r', encoding='utf-8') as f:
                svg_content = f.read()
        
        # Format aspects
        aspects_data = []
        for aspect in transit_aspects.relevant_aspects:
            aspects_data.append({
                "natal_planet": aspect.p1_name,
                "transiting_planet": aspect.p2_name,
                "aspect_type": aspect.aspect,
                "orb": round(aspect.orbit, 2),
                "color": aspect.color
            })
        
        return {
            "svg_content": svg_content,
            "transit_date": request.transit_date,
            "aspects": aspects_data,
            "summary": {
                "total_aspects": len(aspects_data),
                "active_transits": len([a for a in aspects_data if abs(a["orb"]) < 3.0])
            }
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating transit chart: {str(e)}")

@app.post("/astrology/composite")
async def generate_composite(request: SynastryRequest):
    """Generate composite chart between two people"""
    try:
        subject1 = create_subject(request.person1)
        subject2 = create_subject(request.person2)
        
        # Create composite subject
        composite_factory = CompositeSubjectFactory(subject1, subject2)
        composite_subject = composite_factory.get_midpoint_composite_subject_model()
        
        # Create composite chart data
        chart_data = ChartDataFactory.create_composite_chart_data(composite_subject)
        
        # Create chart
        chart_drawer = ChartDrawer(
            chart_data=chart_data,
            theme=request.theme,
            chart_language=request.language
        )
        
        # Generate SVG
        with tempfile.TemporaryDirectory() as temp_dir:
            output_path = Path(temp_dir)
            filename = f"{request.person1.name}_{request.person2.name}_composite"
            
            chart_drawer.save_svg(output_path=output_path, filename=filename)
            svg_file = output_path / f"{filename}.svg"
            
            with open(svg_file, 'r', encoding='utf-8') as f:
                svg_content = f.read()
        
        return {
            "svg_content": svg_content,
            "composite_info": {
                "name": composite_subject.name,
                "date": composite_subject.iso_formatted_local_datetime,
                "location": f"{composite_subject.lat:.4f}, {composite_subject.lng:.4f}"
            }
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating composite chart: {str(e)}")

@app.post("/astrology/planetary-return")
async def generate_planetary_return(request: PlanetaryReturnRequest):
    """Generate Solar or Lunar return chart for a specific year"""
    try:
        # Validate return type
        if request.return_type not in ["Solar", "Lunar"]:
            raise HTTPException(status_code=400, detail="Return type must be 'Solar' or 'Lunar'")
        
        # Create natal subject
        natal_subject = create_subject(request.birth_data)
        
        # Create planetary return factory
        return_factory = PlanetaryReturnFactory(
            natal_subject,
            lng=request.birth_data.longitude,
            lat=request.birth_data.latitude,
            tz_str=request.birth_data.timezone,
            online=False
        )
        
        # Calculate the return
        return_subject = return_factory.next_return_from_year(request.year, request.return_type)
        
        # Create chart data
        chart_data = ChartDataFactory.create_natal_chart_data(return_subject)
        
        # Create chart drawer
        chart_drawer = ChartDrawer(
            chart_data=chart_data,
            theme=request.theme,
            chart_language=request.language
        )
        
        # Generate SVG
        with tempfile.TemporaryDirectory() as temp_dir:
            output_path = Path(temp_dir)
            filename = f"{request.birth_data.name}_{request.return_type.lower()}_return_{request.year}"
            
            chart_drawer.save_svg(output_path=output_path, filename=filename)
            svg_file = output_path / f"{filename}.svg"
            
            with open(svg_file, 'r', encoding='utf-8') as f:
                svg_content = f.read()
        
        # Get key planetary positions from the return chart
        key_planets = {
            "sun": {
                "sign": return_subject.sun.sign,
                "house": return_subject.sun.house,
                "degree": round(return_subject.sun.position, 2),
                "element": return_subject.sun.element,
                "quality": return_subject.sun.quality
            },
            "moon": {
                "sign": return_subject.moon.sign,
                "house": return_subject.moon.house,
                "degree": round(return_subject.moon.position, 2),
                "element": return_subject.moon.element,
                "quality": return_subject.moon.quality
            },
            "ascendant": {
                "sign": return_subject.ascendant.sign,
                "degree": round(return_subject.ascendant.position, 2),
                "element": return_subject.ascendant.element,
                "quality": return_subject.ascendant.quality
            }
        }
        
        return {
            "svg_content": svg_content,
            "return_info": {
                "type": request.return_type,
                "year": request.year,
                "exact_date": return_subject.iso_formatted_local_datetime,
                "location": f"{request.birth_data.city or 'Unknown'}, {request.birth_data.country or 'Unknown'}",
                "coordinates": f"{request.birth_data.latitude:.4f}, {request.birth_data.longitude:.4f}"
            },
            "key_planets": key_planets,
            "birth_info": {
                "name": request.birth_data.name,
                "natal_date": f"{request.birth_data.year}-{request.birth_data.month:02d}-{request.birth_data.day:02d}",
                "natal_time": f"{request.birth_data.hour:02d}:{request.birth_data.minute:02d}"
            }
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating {request.return_type.lower()} return chart: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8002)