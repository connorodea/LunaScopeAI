import { 
  AstrologicalAspect, 
  ElementDistribution, 
  QualityDistribution,
  ZODIAC_SIGNS,
  ELEMENTS,
  QUALITIES 
} from '@/types/astrology';

/**
 * Utility functions for astrology calculations and formatting
 */

export class AstrologyUtils {
  /**
   * Format degree to display with sign and degree
   */
  static formatDegree(position: number, signNum: number): string {
    const sign = ZODIAC_SIGNS[signNum];
    const degree = Math.floor(position);
    const minutes = Math.floor((position - degree) * 60);
    return `${degree}°${minutes.toString().padStart(2, '0')}' ${sign}`;
  }

  /**
   * Get zodiac sign from degree position
   */
  static getSignFromDegree(degree: number): string {
    const signIndex = Math.floor(degree / 30);
    return ZODIAC_SIGNS[signIndex] || 'Unknown';
  }

  /**
   * Get element for a zodiac sign
   */
  static getElementForSign(sign: string): string {
    const fireSigns = ['Aries', 'Leo', 'Sagittarius'];
    const earthSigns = ['Taurus', 'Virgo', 'Capricorn'];
    const airSigns = ['Gemini', 'Libra', 'Aquarius'];
    const waterSigns = ['Cancer', 'Scorpio', 'Pisces'];

    if (fireSigns.includes(sign)) return 'Fire';
    if (earthSigns.includes(sign)) return 'Earth';
    if (airSigns.includes(sign)) return 'Air';
    if (waterSigns.includes(sign)) return 'Water';
    return 'Unknown';
  }

  /**
   * Get quality (modality) for a zodiac sign
   */
  static getQualityForSign(sign: string): string {
    const cardinalSigns = ['Aries', 'Cancer', 'Libra', 'Capricorn'];
    const fixedSigns = ['Taurus', 'Leo', 'Scorpio', 'Aquarius'];
    const mutableSigns = ['Gemini', 'Virgo', 'Sagittarius', 'Pisces'];

    if (cardinalSigns.includes(sign)) return 'Cardinal';
    if (fixedSigns.includes(sign)) return 'Fixed';
    if (mutableSigns.includes(sign)) return 'Mutable';
    return 'Unknown';
  }

  /**
   * Format aspect name for display
   */
  static formatAspectName(aspectType: string): string {
    const aspectNames: Record<string, string> = {
      'conjunction': 'Conjunction',
      'sextile': 'Sextile',
      'square': 'Square',
      'trine': 'Trine',
      'opposition': 'Opposition',
      'quincunx': 'Quincunx',
      'semisquare': 'Semi-Square',
      'sesquiquadrate': 'Sesqui-Square'
    };
    return aspectNames[aspectType] || aspectType;
  }

  /**
   * Get aspect symbol
   */
  static getAspectSymbol(aspectType: string): string {
    const aspectSymbols: Record<string, string> = {
      'conjunction': '☌',
      'sextile': '⚹',
      'square': '□',
      'trine': '△',
      'opposition': '☍',
      'quincunx': '⚻',
      'semisquare': '∠',
      'sesquiquadrate': '⚼'
    };
    return aspectSymbols[aspectType] || '•';
  }

  /**
   * Determine if aspect is harmonious or challenging
   */
  static getAspectNature(aspectType: string): 'harmonious' | 'challenging' | 'neutral' {
    const harmonious = ['conjunction', 'sextile', 'trine'];
    const challenging = ['square', 'opposition', 'quincunx'];
    
    if (harmonious.includes(aspectType)) return 'harmonious';
    if (challenging.includes(aspectType)) return 'challenging';
    return 'neutral';
  }

  /**
   * Get color for aspect type
   */
  static getAspectColor(aspectType: string): string {
    const colors: Record<string, string> = {
      'conjunction': '#FF6B6B',
      'sextile': '#4ECDC4',
      'square': '#FF8E53',
      'trine': '#45B7D1',
      'opposition': '#96CEB4',
      'quincunx': '#FFEAA7',
      'semisquare': '#DDA0DD',
      'sesquiquadrate': '#F8B500'
    };
    return colors[aspectType] || '#888888';
  }

  /**
   * Calculate orb strength (closer to exact = stronger)
   */
  static getOrbStrength(orb: number, maxOrb: number = 10): number {
    return Math.max(0, (maxOrb - Math.abs(orb)) / maxOrb);
  }

  /**
   * Group aspects by type
   */
  static groupAspectsByType(aspects: AstrologicalAspect[]): Record<string, AstrologicalAspect[]> {
    return aspects.reduce((groups, aspect) => {
      const type = aspect.aspect_type;
      if (!groups[type]) {
        groups[type] = [];
      }
      groups[type].push(aspect);
      return groups;
    }, {} as Record<string, AstrologicalAspect[]>);
  }

  /**
   * Sort aspects by orb (tightest first)
   */
  static sortAspectsByOrb(aspects: AstrologicalAspect[]): AstrologicalAspect[] {
    return [...aspects].sort((a, b) => Math.abs(a.orb) - Math.abs(b.orb));
  }

  /**
   * Filter aspects by maximum orb
   */
  static filterAspectsByOrb(aspects: AstrologicalAspect[], maxOrb: number): AstrologicalAspect[] {
    return aspects.filter(aspect => Math.abs(aspect.orb) <= maxOrb);
  }

  /**
   * Get house name from number
   */
  static getHouseName(houseNumber: number): string {
    const houseNames = [
      '', // 0 index
      'First House', 'Second House', 'Third House', 'Fourth House',
      'Fifth House', 'Sixth House', 'Seventh House', 'Eighth House',
      'Ninth House', 'Tenth House', 'Eleventh House', 'Twelfth House'
    ];
    return houseNames[houseNumber] || `House ${houseNumber}`;
  }

  /**
   * Get house theme/meaning
   */
  static getHouseTheme(houseNumber: number): string {
    const houseThemes = [
      '', // 0 index
      'Self & Identity', 'Money & Values', 'Communication', 'Home & Family',
      'Creativity & Romance', 'Health & Service', 'Relationships', 'Transformation',
      'Philosophy & Travel', 'Career & Status', 'Friends & Hopes', 'Spirituality & Subconscious'
    ];
    return houseThemes[houseNumber] || '';
  }

  /**
   * Convert timezone string to display format
   */
  static formatTimezone(tzStr: string): string {
    try {
      // Extract city from timezone string like "America/New_York"
      const parts = tzStr.split('/');
      if (parts.length > 1) {
        return parts[parts.length - 1].replace(/_/g, ' ');
      }
      return tzStr;
    } catch {
      return tzStr;
    }
  }

  /**
   * Get planet symbol/glyph
   */
  static getPlanetSymbol(planetName: string): string {
    const symbols: Record<string, string> = {
      'Sun': '☉',
      'Moon': '☽',
      'Mercury': '☿',
      'Venus': '♀',
      'Mars': '♂',
      'Jupiter': '♃',
      'Saturn': '♄',
      'Uranus': '♅',
      'Neptune': '♆',
      'Pluto': '♇',
      'Ascendant': 'AC',
      'Medium_Coeli': 'MC',
      'Descendant': 'DC',
      'Imum_Coeli': 'IC',
      'Mean_North_Lunar_Node': '☊',
      'Mean_South_Lunar_Node': '☋',
      'True_North_Lunar_Node': '☊',
      'True_South_Lunar_Node': '☋'
    };
    return symbols[planetName] || planetName.charAt(0);
  }

  /**
   * Get sign symbol/glyph
   */
  static getSignSymbol(signName: string): string {
    const symbols: Record<string, string> = {
      'Aries': '♈',
      'Taurus': '♉',
      'Gemini': '♊',
      'Cancer': '♋',
      'Leo': '♌',
      'Virgo': '♍',
      'Libra': '♎',
      'Scorpio': '♏',
      'Sagittarius': '♐',
      'Capricorn': '♑',
      'Aquarius': '♒',
      'Pisces': '♓'
    };
    return symbols[signName] || signName.charAt(0);
  }

  /**
   * Format birth time for display
   */
  static formatBirthTime(hour: number, minute: number): string {
    const h = hour.toString().padStart(2, '0');
    const m = minute.toString().padStart(2, '0');
    return `${h}:${m}`;
  }

  /**
   * Format birth date for display
   */
  static formatBirthDate(year: number, month: number, day: number): string {
    const m = month.toString().padStart(2, '0');
    const d = day.toString().padStart(2, '0');
    return `${year}-${m}-${d}`;
  }

  /**
   * Calculate age from birth date
   */
  static calculateAge(birthYear: number, birthMonth: number, birthDay: number): number {
    const today = new Date();
    const birthDate = new Date(birthYear, birthMonth - 1, birthDay);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  }
}

export default AstrologyUtils;