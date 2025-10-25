import { AdviceRequest, AdviceResponse, AdviceCategory, Dream, DreamInterpretation, CompatibilityAnalysis } from '@types/index';
import { v4 as uuidv4 } from 'uuid';

// Mock AI responses - in a real app, this would call an AI API
const mockAdviceResponses: Record<AdviceCategory, string[]> = {
  relationships: [
    'Based on your astrological profile, communication is key in your relationships right now. The current planetary alignments suggest focusing on emotional honesty and understanding your partner\'s perspective.',
    'Your Venus placement indicates a natural gift for harmony in relationships. Trust your intuition when it comes to matters of the heart, but don\'t ignore practical considerations.',
    'The lunar influence suggests this is a time for nurturing existing relationships rather than seeking new ones. Focus on deepening emotional bonds through shared experiences.',
  ],
  career: [
    'Your Mars placement in your birth chart suggests you have the energy and drive to pursue ambitious career goals. Now is an excellent time to take calculated risks.',
    'The current Saturn transit indicates that hard work and persistence will pay off in your professional life. Stay focused on long-term goals rather than quick wins.',
    'Your Mercury positioning suggests excellent communication skills that could be leveraged for career advancement. Consider roles that involve teaching, writing, or public speaking.',
  ],
  'personal-growth': [
    'Your birth chart indicates a strong potential for spiritual and personal development. Consider practices like meditation or journaling to connect with your inner wisdom.',
    'The current planetary alignments suggest this is an ideal time for self-reflection and personal transformation. Embrace change as a pathway to growth.',
    'Your lunar nodes point toward a journey of self-discovery. Trust the process and be patient with yourself as you evolve.',
  ],
  health: [
    'Your chart suggests paying attention to stress levels and incorporating more relaxation into your routine. Your body and mind are deeply connected.',
    'The planetary influences indicate that holistic approaches to health may be particularly beneficial for you right now.',
    'Consider how your emotional well-being affects your physical health. The stars suggest focusing on mental clarity and emotional balance.',
  ],
  finance: [
    'Your Venus and Jupiter aspects suggest favorable conditions for financial growth, but caution is advised in speculative investments.',
    'The current Mercury retrograde suggests reviewing existing financial plans rather than making major monetary decisions.',
    'Your chart indicates natural financial intuition. Trust your instincts but also seek practical advice for major financial decisions.',
  ],
  spirituality: [
    'Your Neptune placement suggests a deep spiritual nature. This is an excellent time to explore meditation, mysticism, or other spiritual practices.',
    'The current lunar phase supports spiritual awakening and connection to higher consciousness. Pay attention to synchronicities and signs.',
    'Your birth chart indicates a natural connection to universal wisdom. Trust your psychic intuition and inner guidance.',
  ],
  family: [
    'Your Cancer influences suggest family is particularly important to your emotional well-being. Nurture these relationships with care and understanding.',
    'The current family dynamics may require your diplomatic skills. Your chart suggests you have the ability to bring harmony to family situations.',
    'Consider how your childhood experiences have shaped your current relationships. This is a time for healing and understanding family patterns.',
  ],
  dreams: [
    'Your dream symbols suggest your subconscious is processing important life changes. Pay attention to recurring themes and emotional undertones.',
    'The imagery in your dreams reflects your Neptune placement - a deep connection to the collective unconscious and spiritual realm.',
    'Your dream patterns indicate unresolved emotions that need attention. Consider keeping a dream journal to track important messages.',
  ],
};

const mockDreamSymbols = [
  { symbol: 'flying', meaning: 'Freedom, liberation, overcoming obstacles' },
  { symbol: 'water', meaning: 'Emotions, subconscious, cleansing' },
  { symbol: 'animals', meaning: 'Instincts, natural wisdom, untamed aspects of self' },
  { symbol: 'house', meaning: 'Self, psyche, different aspects of personality' },
  { symbol: 'death', meaning: 'Transformation, endings leading to new beginnings' },
  { symbol: 'falling', meaning: 'Losing control, fear of failure, letting go' },
  { symbol: 'fire', meaning: 'Passion, transformation, destruction and rebirth' },
  { symbol: 'trees', meaning: 'Growth, connection to nature, life force' },
];

export class AIService {
  static async generateAdvice(request: AdviceRequest): Promise<AdviceResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 3000));

    const responses = mockAdviceResponses[request.category] || mockAdviceResponses.relationships;
    const content = responses[Math.floor(Math.random() * responses.length)];
    
    const astrologyInsights = this.generateAstrologyInsights(request.category);
    const actionSteps = this.generateActionSteps(request.category);
    const relatedTopics = this.generateRelatedTopics(request.category);

    return {
      id: uuidv4(),
      requestId: request.id,
      content,
      astrologyInsights,
      actionSteps,
      relatedTopics,
      confidence: 0.8 + Math.random() * 0.2,
      createdAt: new Date(),
    };
  }

  static async interpretDream(dream: Dream): Promise<DreamInterpretation> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 3000 + Math.random() * 2000));

    const symbols = this.extractDreamSymbols(dream.description);
    const mainThemes = this.generateDreamThemes(dream);
    const symbolMeanings = symbols.map(symbol => {
      const meaning = mockDreamSymbols.find(s => s.symbol === symbol);
      return meaning || { symbol, meaning: 'Personal significance requiring reflection' };
    });

    return {
      id: uuidv4(),
      dreamId: dream.id,
      mainThemes,
      symbolMeanings,
      emotionalSignificance: this.generateEmotionalSignificance(dream),
      lifeConnections: this.generateLifeConnections(dream),
      actionItems: this.generateDreamActionItems(dream),
      confidence: 0.75 + Math.random() * 0.25,
      createdAt: new Date(),
    };
  }

  static async analyzeCompatibility(user1Data: any, user2Data: any): Promise<CompatibilityAnalysis> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 4000 + Math.random() * 2000));

    const overallScore = 60 + Math.random() * 35; // 60-95 range
    
    return {
      id: uuidv4(),
      user1Id: user1Data.id,
      user2Id: user2Data.id,
      overallScore: Math.round(overallScore),
      categories: {
        romantic: Math.round(50 + Math.random() * 50),
        friendship: Math.round(60 + Math.random() * 40),
        business: Math.round(45 + Math.random() * 55),
        communication: Math.round(55 + Math.random() * 45),
      },
      strengths: this.generateCompatibilityStrengths(),
      challenges: this.generateCompatibilityChallenges(),
      advice: this.generateCompatibilityAdvice(overallScore),
      detailedAnalysis: this.generateDetailedCompatibilityAnalysis(),
      createdAt: new Date(),
    };
  }

  private static generateAstrologyInsights(category: AdviceCategory): string {
    const insights = {
      relationships: 'Your Venus in the 7th house suggests deep capacity for partnership. Current lunar transits favor emotional openness.',
      career: 'Mars in your 10th house indicates natural leadership abilities. Saturn\'s influence suggests patience will bring success.',
      'personal-growth': 'Your Pluto aspects indicate transformative potential. This is a powerful time for inner work and healing.',
      health: 'Your 6th house placements suggest mind-body connection is crucial. Pay attention to stress patterns.',
      finance: 'Jupiter\'s current position favors financial growth through partnerships and collaborative efforts.',
      spirituality: 'Your 12th house emphasis indicates strong intuitive abilities and connection to universal wisdom.',
      family: 'Your Cancer placements suggest family harmony comes through emotional understanding and nurturing.',
      dreams: 'Your Neptune aspects indicate prophetic dreams and strong connection to subconscious wisdom.',
    };
    
    return insights[category] || insights['personal-growth'];
  }

  private static generateActionSteps(category: AdviceCategory): string[] {
    const steps = {
      relationships: [
        'Practice active listening in conversations',
        'Express gratitude to loved ones daily',
        'Set healthy boundaries where needed',
        'Plan quality time together without distractions'
      ],
      career: [
        'Update your professional skills',
        'Network with industry professionals',
        'Set clear, measurable goals',
        'Seek feedback from mentors or supervisors'
      ],
      'personal-growth': [
        'Start a daily meditation practice',
        'Keep a journal for self-reflection',
        'Challenge limiting beliefs',
        'Seek new learning opportunities'
      ],
      health: [
        'Establish a consistent sleep schedule',
        'Incorporate movement into daily routine',
        'Practice stress management techniques',
        'Eat mindfully and stay hydrated'
      ],
      finance: [
        'Create a detailed budget',
        'Build an emergency fund',
        'Research investment opportunities',
        'Track expenses for awareness'
      ],
      spirituality: [
        'Spend time in nature regularly',
        'Practice mindfulness meditation',
        'Study spiritual texts or teachings',
        'Connect with like-minded community'
      ],
      family: [
        'Schedule regular family meetings',
        'Create new family traditions',
        'Practice forgiveness and understanding',
        'Show appreciation through actions'
      ],
      dreams: [
        'Keep a dream journal by your bed',
        'Note emotions upon waking',
        'Look for recurring symbols or themes',
        'Meditate on dream messages'
      ],
    };
    
    return steps[category] || steps['personal-growth'];
  }

  private static generateRelatedTopics(category: AdviceCategory): string[] {
    const topics = {
      relationships: ['Communication Styles', 'Love Languages', 'Conflict Resolution', 'Emotional Intelligence'],
      career: ['Goal Setting', 'Leadership Skills', 'Work-Life Balance', 'Professional Development'],
      'personal-growth': ['Mindfulness', 'Self-Compassion', 'Life Purpose', 'Emotional Healing'],
      health: ['Stress Management', 'Nutrition', 'Exercise', 'Mental Health'],
      finance: ['Budgeting', 'Investment Strategies', 'Debt Management', 'Financial Planning'],
      spirituality: ['Meditation', 'Energy Healing', 'Intuition Development', 'Sacred Practices'],
      family: ['Family Dynamics', 'Communication', 'Traditions', 'Generational Healing'],
      dreams: ['Dream Symbols', 'Lucid Dreaming', 'Sleep Health', 'Subconscious Mind'],
    };
    
    return topics[category] || topics['personal-growth'];
  }

  private static extractDreamSymbols(description: string): string[] {
    const symbols = mockDreamSymbols.map(s => s.symbol);
    return symbols.filter(symbol => 
      description.toLowerCase().includes(symbol.toLowerCase())
    ).slice(0, 3);
  }

  private static generateDreamThemes(dream: Dream): string[] {
    const themes = [
      'Personal Transformation',
      'Emotional Processing',
      'Subconscious Communication',
      'Life Transitions',
      'Inner Wisdom',
      'Relationship Dynamics',
      'Career Guidance',
      'Spiritual Messages'
    ];
    
    return themes.slice(0, 2 + Math.floor(Math.random() * 2));
  }

  private static generateEmotionalSignificance(dream: Dream): string {
    return 'This dream reflects your current emotional state and processing of recent life events. The emotions you experienced suggest areas where you may need healing or attention.';
  }

  private static generateLifeConnections(dream: Dream): string {
    return 'The symbols and themes in this dream connect to your current life situation, particularly around personal growth and relationships. Pay attention to how these dream elements mirror your waking experiences.';
  }

  private static generateDreamActionItems(dream: Dream): string[] {
    return [
      'Reflect on the emotions from this dream',
      'Consider how dream symbols relate to your current life',
      'Journal about any insights or connections',
      'Look for patterns if this dream theme recurs'
    ];
  }

  private static generateCompatibilityStrengths(): string[] {
    const strengths = [
      'Excellent communication potential',
      'Shared emotional depth',
      'Complementary life goals',
      'Strong intellectual connection',
      'Mutual respect and understanding',
      'Balanced energy exchange',
      'Similar values and beliefs',
      'Natural chemistry and attraction'
    ];
    
    return strengths.slice(0, 3 + Math.floor(Math.random() * 3));
  }

  private static generateCompatibilityChallenges(): string[] {
    const challenges = [
      'Different communication styles may require patience',
      'Occasional conflicts around decision-making approaches',
      'Need for space and independence may vary',
      'Different approaches to handling stress',
      'Varying social energy levels',
      'Different paces in emotional processing'
    ];
    
    return challenges.slice(0, 2 + Math.floor(Math.random() * 2));
  }

  private static generateCompatibilityAdvice(score: number): string {
    if (score >= 80) {
      return 'This is a highly compatible connection with great potential for growth together. Focus on nurturing your strengths while being patient with any differences.';
    } else if (score >= 60) {
      return 'You have good compatibility with room for growth. Open communication and mutual understanding will help you navigate any challenges together.';
    } else {
      return 'While there may be some challenges, every relationship can work with effort and understanding. Focus on appreciating your differences and finding common ground.';
    }
  }

  private static generateDetailedCompatibilityAnalysis(): string {
    return 'Your astrological charts show complementary elements that create a balanced dynamic. The planetary aspects suggest areas of natural harmony as well as opportunities for mutual growth. This connection has the potential to be both supportive and transformative for both individuals.';
  }
}